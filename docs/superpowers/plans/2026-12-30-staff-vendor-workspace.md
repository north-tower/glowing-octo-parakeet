# Staff Vendor Workspace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let admins open an approved shop’s seller workspace (listings writable, orders/earnings read-only), leave Hub recommendations, and open WhatsApp — without impersonation or support access.

**Architecture:** Admin JWT only. New `/api/admin/vendors/[id]/*` routes wrap existing product/order/earnings helpers keyed by `vendor_id`. Staff UI at `/staff/vendors/[id]` reuses seller panels via injectable fetch. Vendor Selling reads `GET /api/vendors/mine/recommendations`. No `actingAs` token.

**Tech Stack:** Next.js App Router, Postgres (`020_vendor_recommendations.sql`), existing `bearerUser` / `requireRole`, `staffFetch`, Vitest + Request handlers.

**Spec:** `docs/superpowers/specs/2026-12-30-staff-vendor-workspace-design.md`

## Global Constraints

- `admin` only on all new staff shop APIs; `support` → 403; no token → 401
- Seller `/api/vendor/*` unchanged; staff tokens still rejected there
- Listing create/update uses existing `productNew` / `productUpd` fields
- Shop profile patch uses `vendorMinePatch` fields plus optional `name` (2–60 chars)
- Orders and earnings: GET only — no admin order-status route
- Recommendation body trimmed, 1–4000 chars; optional `productId` UUID in that shop
- Audit `user_id` is the admin; meta includes `vendor`
- Pending/rejected shops: workspace GET 409 `{ error: "shop_not_live" }`
- Do not edit owner email/password or send WhatsApp through Hub

## File map

| File | Responsibility |
|------|----------------|
| `supabase/migrations/020_vendor_recommendations.sql` | Table + indexes |
| `lib/server/admin-vendor-workspace.ts` | Load shop, products, orders, earnings, profile patch, require live shop |
| `lib/server/vendor-recommendations.ts` | List/create notes |
| `lib/server/products.ts` | `listVendorProductsByVendorId`, `updateProductForVendor` (vendor_id not owner_id) |
| `app/api/admin/vendors/[id]/workspace/route.ts` | GET workspace + `admin_shop_view` |
| `app/api/admin/vendors/[id]/route.ts` | PATCH profile |
| `app/api/admin/vendors/[id]/products/route.ts` | GET list, POST create |
| `app/api/admin/vendors/[id]/products/[productId]/route.ts` | PATCH listing |
| `app/api/admin/vendors/[id]/orders/route.ts` | GET |
| `app/api/admin/vendors/[id]/earnings/route.ts` | GET |
| `app/api/admin/vendors/[id]/recommendations/route.ts` | GET/POST |
| `app/api/vendors/mine/recommendations/route.ts` | Vendor GET |
| `tests/api/admin-vendor-workspace.test.ts` | Auth, 409, listing, notes, audit |
| `components/staff/StaffVendorWorkspace.tsx` | Banner, tabs, WhatsApp |
| `app/staff/vendors/[id]/page.tsx` | Route |
| `components/staff/StaffVendorQueue.tsx` | Open workspace link |
| Seller panels | Optional `fetchFn` + URLs + `readOnly` on orders |

---

### Task 1: Migration + server modules

**Files:**
- Create: `supabase/migrations/020_vendor_recommendations.sql`
- Create: `lib/server/vendor-recommendations.ts`
- Create: `lib/server/admin-vendor-workspace.ts`
- Modify: `lib/server/products.ts` (add list/update by vendor id)
- Modify: `lib/server/schemas.ts` (recommendation + admin vendor patch)
- Modify: `docs/db/README-supabase.md` (row for 020)

**Interfaces:**
- Produces: `AdminWorkspaceError { status: number; code: string }`
- Produces: `requireLiveVendor(vendorId: string): Promise<{ id: string; ownerId: string; name: string; status: string; ...shop fields }>`
- Throws 404 `not_found`, 409 `shop_not_live`
- Produces: `getAdminVendorWorkspace(vendorId: string, staffId: string, ip: string | null)`
- Produces: `listRecommendations(vendorId)`, `createRecommendation({ vendorId, authorId, body, productId, ip })`
- Produces: `listVendorProductsByVendorId(vendorId: string): Promise<VendorProductRow[]>`
- Produces: `updateProductForVendor(vendorId, productId, data, actorId, ip)`
- Consumes: `createProduct(ownerId, data, ip)`, `listVendorOrders(ownerId)`, `vendorEarnings(ownerId)`, vendor profile setters

- [ ] **Step 1: Write `020_vendor_recommendations.sql`**

```sql
create table if not exists vendor_recommendations (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references vendors(id) on delete cascade,
  author_id uuid not null references users(id),
  product_id uuid references products(id) on delete set null,
  body text not null,
  created_at timestamptz not null default now(),
  constraint vendor_recommendations_body_len check (char_length(body) between 1 and 4000)
);

create index if not exists vendor_recommendations_vendor_created_idx
  on vendor_recommendations (vendor_id, created_at desc);
```

- [ ] **Step 2: Add schemas**

In `lib/server/schemas.ts`:

```ts
export const vendorRecommendationNew = z
  .object({
    body: z.string().trim().min(1).max(4000),
    productId: uuid.optional(),
  })
  .strict();

export const adminVendorPatch = vendorMinePatch
  .innerType()
  .extend({
    name: z.string().trim().min(2).max(60).optional(),
  })
  .strict()
  .refine(
    (d) =>
      d.area !== undefined ||
      d.bannerImageDataUrl !== undefined ||
      d.whatsapp !== undefined ||
      d.name !== undefined,
    { message: "bad_request" },
  );
```

If `innerType()` is awkward with this Zod version, duplicate the three vendorMinePatch fields plus `name` in a new `z.object`. Do not break `vendorMinePatch`.

- [ ] **Step 3: `listVendorProductsByVendorId` and `updateProductForVendor` in `products.ts`**

Copy `listVendorProducts` SQL but `where p.vendor_id = $1`.

Copy `updateProduct` but join `v.id = $vendorId` instead of `v.owner_id = $ownerId`. Audit event `admin_listing_update` with `actorId` and meta `{ vendor: vendorId, product: productId, active: data.active }`. Category checks: load vendor row by id (`approved` + categories) instead of `approvedVendorForOwner(ownerId)`.

- [ ] **Step 4: `lib/server/vendor-recommendations.ts`**

```ts
export type VendorRecommendationRow = {
  id: string;
  body: string;
  productId: string | null;
  createdAt: string;
  authorLabel: "Hub team";
};

export async function listRecommendations(vendorId: string): Promise<VendorRecommendationRow[]>
export async function createRecommendation(input: {
  vendorId: string;
  authorId: string;
  body: string;
  productId?: string;
  ip: string | null;
}): Promise<VendorRecommendationRow>
```

If `productId` set, verify `products.vendor_id = vendorId` else `ProductError`/`AdminWorkspaceError` 404. Insert, `audit("vendor_recommendation", authorId, ip, { vendor: vendorId, product: productId ?? null })`. Map `created_at` to ISO string. Always `authorLabel: "Hub team"`.

- [ ] **Step 5: `lib/server/admin-vendor-workspace.ts`**

```ts
export class AdminWorkspaceError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string) { ... }
}

export async function requireLiveVendor(vendorId: string): Promise<{
  id: string;
  ownerId: string;
  name: string;
  categories: string[];
  status: string;
  verified: boolean;
  logo_url: string | null;
  banner_url: string | null;
  area: string | null;
  whatsapp: string | null;
  created_at: string;
}>
```

Select vendor by id. Missing → 404 `not_found`. `status !== 'approved'` → 409 `shop_not_live`.

`getAdminVendorWorkspace(vendorId, staffId, ip)`: `requireLiveVendor`, `listVendorProductsByVendorId`, `listRecommendations` length as `recommendationCount`, `audit("admin_shop_view", staffId, ip, { vendor: vendorId })`, return `{ vendor, products, recommendationCount }`.

`patchAdminVendor(vendorId, staffId, data, ip)`: live shop; apply name with `update vendors set name`; for area/whatsapp/banner call existing setters with **ownerId** then extra `audit("admin_vendor_update", staffId, ip, { vendor: vendorId })`.

`listAdminVendorOrders` / `getAdminVendorEarnings`: live shop then `listVendorOrders(ownerId)` / `vendorEarnings(ownerId)`.

`createAdminListing(vendorId, staffId, data, ip)`: live shop, `createProduct(ownerId, { ...data, vendorId }, ip)`, then `audit("admin_listing_create", staffId, ip, { vendor, product })`. Accept dual `product_add` + `admin_listing_create` or skip owner audit only if you add an option on `createProduct`; dual events are OK.

- [ ] **Step 6: Apply migration** to the database Vitest uses (`psql` / SQL editor). Document 020 in `docs/db/README-supabase.md`.

- [ ] **Step 7: Commit** (when the user wants git): `feat: add vendor recommendations table and admin workspace helpers`

---

### Task 2: API routes + tests (TDD)

**Files:**
- Test: `tests/api/admin-vendor-workspace.test.ts`
- Create: routes listed in the file map
- Create: `app/api/vendors/mine/recommendations/route.ts`

**Interfaces:**
- Consumes: Task 1 functions
- Route contexts: `{ params: Promise<{ id: string }> }` and `{ params: Promise<{ id: string; productId: string }> }`

Shared admin gate in each handler:

```ts
const user = bearerUser(req);
if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
if (!requireRole(user, "admin")) {
  return NextResponse.json({ error: "forbidden" }, { status: 403 });
}
const { id } = await ctx.params;
if (!uuid.safeParse(id).success) {
  return NextResponse.json({ error: "bad_request" }, { status: 400 });
}
```

Catch `AdminWorkspaceError` / `ProductError` / `VendorError` → `{ error: code }` + status.

- [ ] **Step 1: Write failing tests** in `tests/api/admin-vendor-workspace.test.ts`

Follow `tests/api/listing-comments.test.ts`: skip logic if `!hasDbEnv` / `!dbReachable`. Seed `admin`, `support`, `customer` owner, approved vendor with `area`, leaf category the vendor may use, one product, one `pending` vendor.

Call handlers with `ctx(id)` (do not use `createTestServer` for dynamic segments).

Cases:

1. GET workspace no `Authorization` → 401 `{ error: "unauthorized" }`
2. GET workspace support token → 403 `{ error: "forbidden" }`
3. GET workspace admin + pending vendor → 409 `{ error: "shop_not_live" }`
4. GET workspace admin + approved → 200; body has `vendor.id`, `products` array; `audit_log` has `admin_shop_view` for that staff + vendor
5. PATCH product `{ active: false }` as admin → 200; row `active` false
6. PATCH product as support → 403
7. POST recommendation `{ body: "Add clearer photos" }` → 201; GET mine as **owner** customer token → array containing that body and `authorLabel: "Hub team"`
8. GET mine as another customer without shop → 403 or 404 (`no_approved_vendor`)
9. Staff token on `GET /api/vendor/products` still 401 (import existing GET)

Cleanup: delete recommendations, products, vendors, users by tag email like other tests.

- [ ] **Step 2: Run tests — expect FAIL** (missing routes)

```
pnpm test tests/api/admin-vendor-workspace.test.ts
```

- [ ] **Step 3: Implement routes**

`GET workspace` → `getAdminVendorWorkspace`.

`PATCH /api/admin/vendors/[id]` → parse `adminVendorPatch`; `patchAdminVendor`. **Do not** collide with `POST .../[id]/[action]` — different methods/paths.

`GET/POST products` → list / `productNew` + `createAdminListing`.

`PATCH products/[productId]` → `productUpd` + `updateProductForVendor`.

`GET orders` → `{ orders: await listAdminVendorOrders(...) }` (same shape as vendor orders GET).

`GET earnings` → `vendorEarnings` payload.

`GET/POST recommendations` → list/create.

`GET /api/vendors/mine/recommendations`: `requireRole(customer, vendor)`; resolve approved vendor for `user.id`; else 403 `no_approved_vendor`; return `listRecommendations`.

- [ ] **Step 4: Run tests — expect PASS**

```
pnpm test tests/api/admin-vendor-workspace.test.ts
```

- [ ] **Step 5: Commit:** `feat: admin vendor workspace APIs and tests`

---

### Task 3: Staff UI

**Files:**
- Create: `app/staff/vendors/[id]/page.tsx`
- Create: `components/staff/StaffVendorWorkspace.tsx`
- Create: `components/staff/StaffRecommendationsPanel.tsx`
- Modify: `components/staff/StaffVendorQueue.tsx`
- Modify: `components/app/vendor/VendorProductForm.tsx`
- Modify: `components/app/vendor/VendorStockPanel.tsx`
- Modify: `components/app/vendor/VendorOrdersPanel.tsx`
- Modify: `components/app/vendor/VendorEarningsPanel.tsx`
- Modify: `lib/nakuru/staff-api.ts` (types if needed)

**Interfaces:**
- Consumes: `staffFetch`, workspace JSON
- `VendorProductForm` gains optional `fetchFn` default `apiFetch`, `createPath` default `"/api/products"`
- `VendorStockPanel` optional `fetchFn`, `listPath` default `"/api/vendor/products"`, `updatePath: (id) => `/api/products/${id}/update``
- `VendorOrdersPanel` optional `fetchFn`, `listPath` default `"/api/vendor/orders"`, `readOnly?: boolean` — when true, hide Accept/Ready/Cancel
- `VendorEarningsPanel` optional `fetchFn`, `path` default `"/api/vendor/earnings"`

- [ ] **Step 1: Inject fetch/path props** on the four vendor panels. Default behavior unchanged (marketplace `apiFetch`).

- [ ] **Step 2: `StaffVendorWorkspace`**

Client component. `useParams().id`. `staffFetch` GET workspace. On 403 show “Admin only.” On 409 show shop not live. On 404 not found.

Sticky bar: **Admin viewing {vendor.name}** + Link **Exit** → `/staff/vendors`.

Profile: name, area, WhatsApp. If `vendor.whatsapp`, `<a href={wa.me}` target `_blank` rel `noopener noreferrer`. Else muted “No WhatsApp on file”. PATCH profile via `staffFetch` `/api/admin/vendors/${id}` using existing area/WhatsApp/banner patterns from `VendorShopWorkspace` (copy the small forms, staffFetch).

Tabs: Add listing | Stock | Orders | Earnings | Recommendations.

- Add listing: `VendorProductForm` with `fetchFn={staffFetch}`, `createPath={`/api/admin/vendors/${id}/products`}`, same vendorId/categories/area.
- Stock: `VendorStockPanel` with admin list/update paths.
- Orders: `readOnly`.
- Earnings: staff earnings path.
- Recommendations: textarea + submit POST; list GET.

Banner CSS: reuse `staff-ops-*` / existing card/btn classes. No new palette.

- [ ] **Step 3: Page + queue**

`app/staff/vendors/[id]/page.tsx`: render `StaffVendorWorkspace` (layout already `StaffAuthShell`).

On approved cards in `VendorQueueCard`, if parent passes `canOpenWorkspace` (`me.role === "admin"` from `useStaffSession` in the queue):

```tsx
<Link href={`/staff/vendors/${v.id}`} className="btn s o">
  Open workspace
</Link>
```

Support: do not render the link.

- [ ] **Step 4: Manual check** — admin open, banner, hide listing, note, WhatsApp, Exit; support no link.

- [ ] **Step 5: Commit:** `feat: admin shop workspace in Operations`

---

### Task 4: Vendor Selling recommendations

**Files:**
- Create: `components/app/vendor/VendorRecommendationsList.tsx`
- Modify: `components/app/vendor/VendorShopWorkspace.tsx`
- Modify: `lib/nakuru/api.ts` only if needed (`apiFetch` already)

**Interfaces:**
- Consumes: `GET /api/vendors/mine/recommendations` → `VendorRecommendationRow[]`

- [ ] **Step 1: `VendorRecommendationsList`** — `apiFetch` the list; empty: “No recommendations from Hub yet.”; else newest first, **Hub team**, body, relative or `en-KE` datetime, optional product id as muted text.

- [ ] **Step 2: Mount in `VendorShopWorkspace`** above tabs (always visible, not only a tab).

- [ ] **Step 3: Manual** — vendor Selling shows the note from Task 3.

- [ ] **Step 4: Commit:** `feat: show Hub recommendations in seller workspace`

---

## Self-review

| Spec item | Task |
|-----------|------|
| Admin-only entry `/staff/vendors/[id]` | 3 |
| Staff token, no impersonation | 2 (vendor products still 401) |
| Listing create/update/hide | 1–3 |
| Orders/earnings read-only | 2–3 |
| Recommendations + WhatsApp | 2–4 |
| Audit events | 1–2 |
| Support 403 | 2–3 |
| Pending 409 | 1–2 |
| No DMs / no payouts | no routes added |

No TBD. Names: `requireLiveVendor`, `VendorRecommendationRow`, `adminVendorPatch`, `vendorRecommendationNew` used consistently.
