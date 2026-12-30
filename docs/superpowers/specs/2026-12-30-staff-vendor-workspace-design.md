# Staff vendor workspace — design spec

**Status:** Approved (design review)  
**Date:** 2026-12-30  
**Repo:** `C:\Users\mhki\hub`  
**Related:** [Staff operations portal](./2026-11-24-staff-operations-portal-design.md), [Vendor shop workspace](./2026-11-22-vendor-shop-workspace-design.md), [User vs vendor auth](./2026-11-22-user-vendor-auth-design.md)

---

## 1. Summary

Admins need to see a shop **the way the seller does** so they can recommend listing improvements and enforce community standards (hide or fix misleading listings). They must **not** impersonate the vendor and must **not** take money actions (order status, payouts).

This spec adds an **admin-only shop workspace** inside Operations. Staff keep the admin JWT. New `/api/admin/vendors/[id]/*` APIs load and mutate listings for that shop. The same seller workspace UI (profile, add listing, stock) is reused with a viewing banner. **Orders** and **Earnings** are read-only. Admins leave **in-app recommendation notes** (vendor sees them in Selling) and can open the shop **WhatsApp** link. Support cannot open or write this surface.

This **replaces** the operations-portal non-goal “staff impersonation or account editing” with a narrower, audited **staff overlay** — not login-as-user.

---

## 2. Locked decisions

| Topic | Decision |
|---|---|
| Access | `admin` only. `support` has no button and APIs return 403 |
| Identity | Staff token unchanged. No vendor JWT, no `actingAs` claim |
| UI | Reuse seller workspace components inside `/staff/vendors/[id]` |
| Listing writes | Admin may create/update/hide listings for that shop (title, description, photos, price, stock, `active`) |
| Money | Orders + earnings visible, **read-only**. No status change, no payouts |
| Owner account | No edit of owner email, password, OTP, or `users` row |
| Recommendations | In-app notes on the shop + existing WhatsApp URL from shop profile |
| WhatsApp | `wa.me` from stored number; Hub does not send WhatsApp |
| Audit | Log workspace open, listing create/update/hide, recommendation create |
| Vendor visibility | Notes labeled **Hub team**. Listing changes appear in Stock as current data. No per-field staff history in v1 |
| Messages / comments | Out of scope (existing staff comment delete and no staff DMs stay as today) |

---

## 3. Goals and success criteria

### Goals

1. Admin can open an approved shop and see profile, listings, stock, orders (read), earnings (read) as the seller would.
2. Admin can hide or correct listings to enforce community standards.
3. Admin can leave recommendations the vendor sees in Selling, and can tap WhatsApp.
4. Support cannot use this feature. Money APIs reject staff writes.

### Success criteria

| Criterion | Measure |
|---|---|
| Entry | Approved shop on `/staff/vendors` has **Open workspace** for admin only |
| Route | `/staff/vendors/[id]` shows banner **Admin viewing {name}** and seller-like tabs |
| Support | No Open workspace; `GET/PATCH` admin shop APIs return 403 |
| Listings | Admin PATCH listing fields including `active`; seller APIs still reject staff tokens |
| Money | Admin GET orders/earnings for that vendor 200; POST/PATCH order status 403 |
| Notes | Admin POST note; vendor `GET` notes on shop returns it |
| Audit | Events below appear in `audit_log` with `staff` user id + `vendorId` |
| Exit | Exit returns to `/staff/vendors` |

---

## 4. Architecture

```
/staff/vendors  --Open workspace-->  /staff/vendors/[id]
                                         |
                                         v
                              StaffVendorWorkspace
                              (banner + reused seller panels)
                                         |
                    staff bearer --> /api/admin/vendors/[id]/...
                                         |
                    vendor OTP JWT --> /api/vendor/* (unchanged)
                    vendor OTP JWT --> GET /api/vendors/mine/recommendations
```

- **No impersonation.** Seller `/api/vendor/*` stays `requireRole(customer|vendor)` keyed by `vendors.owner_id`.
- **Staff client** uses `nakuruhub-staff-access` and admin fetch helpers already used in Operations.
- Workspace components take a **data adapter** (or explicit `apiBase` + `readOnlyMoney`) so they do not call `/api/vendor/*` when mounted under staff.

---

## 5. Routes and UI

### 5.1 Staff

| Surface | Behavior |
|---|---|
| `/staff/vendors` | Admin: **Open workspace** on approved shops. Support: unchanged queue (approve/reject/verify). Pending/rejected shops: no workspace (nothing to operate as live seller). |
| `/staff/vendors/[id]` | Admin shell. 404 if shop missing. 403 if support (layout or page gate + API). Sticky banner + Exit. |
| Tabs | **Add listing**, **Stock**, **Orders** (read-only), **Earnings** (read-only), **Recommendations** |
| Profile strip | Name, area, logo, banner as vendor sees them. Admin may update shop profile fields the vendor can (area, WhatsApp, banner, name) so photos/standards on the shop itself can be fixed. **Not** owner email. |
| WhatsApp | Same control as vendor profile: open `wa.me/{number}` in a new tab if number present; otherwise disabled copy “No WhatsApp on file”. |

### 5.2 Vendor (Selling)

- New **Recommendations** block on `VendorShopWorkspace` (above or beside tabs): list of Hub notes, newest first, read-only for vendor.
- No admin chrome. Vendor cannot delete Hub notes in v1.

---

## 6. APIs

All admin shop routes: staff bearer, **`admin` only**.

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/admin/vendors/[id]/workspace` | Shop row + listing list + unread note count. Audit `admin_shop_view` once per request is too noisy; audit **once when the page mounts** via this GET is acceptable (ops volume is low). |
| PATCH | `/api/admin/vendors/[id]` | Shop profile fields vendor can already PATCH (`name`, `area`, `whatsapp`, banner). Not `owner_id`, not `status` (status stays existing approve/reject). |
| GET | `/api/admin/vendors/[id]/products` | Listings for shop |
| POST | `/api/admin/vendors/[id]/products` | Create listing owned by this vendor |
| PATCH | `/api/admin/vendors/[id]/products/[productId]` | Update listing; 404 if product not in this shop |
| GET | `/api/admin/vendors/[id]/orders` | Same payload as vendor orders, read-only |
| GET | `/api/admin/vendors/[id]/earnings` | Same payload as vendor earnings, read-only |
| GET | `/api/admin/vendors/[id]/recommendations` | Notes for shop |
| POST | `/api/admin/vendors/[id]/recommendations` | Create note `{ body: string, productId?: string }` |

Vendor:

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/vendors/mine/recommendations` | Notes for the caller’s shop; 401/404 if no shop |

**Explicitly no** admin POST/PATCH on vendor order status or payments.

Listing update/create reuse `lib/server/products.ts` helpers with **`actorId` = staff user** for audit, **`vendorId` = shop** for ownership. Product `vendor_id` does not change to staff.

Hard delete of listings stays the existing admin listings delete (blocked if on an order). Workspace uses **`active: false`** to hide for standards.

---

## 7. Data

New table `vendor_recommendations`:

| Column | Type |
|---|---|
| `id` | uuid PK |
| `vendor_id` | uuid FK vendors, not null |
| `author_id` | uuid FK users (admin), not null |
| `product_id` | uuid FK products, null |
| `body` | text, not empty, max 4000 chars |
| `created_at` | timestamptz default now() |

Index `(vendor_id, created_at desc)`.

No `read` flag in v1 (vendor always sees full list).

---

## 8. Audit events

| Event | When | Meta |
|---|---|---|
| `admin_shop_view` | GET workspace | `{ vendor }` |
| `admin_vendor_update` | PATCH shop profile | `{ vendor }` |
| `admin_listing_create` | POST product | `{ vendor, product }` |
| `admin_listing_update` | PATCH product | `{ vendor, product, active? }` |
| `vendor_recommendation` | POST note | `{ vendor, product? }` |

`user_id` on `audit_log` is the **admin**. Do not attribute writes to the vendor owner.

---

## 9. Error handling

| Case | Response |
|---|---|
| No staff token | 401 |
| `support` or `customer` | 403 |
| Unknown vendor id | 404 |
| Product not in that shop | 404 |
| Empty recommendation body | 400 |
| Image upload fail | Same vendor toast; no silent partial listing |
| Shop pending/rejected | 409 with `{ error: "shop_not_live" }` on workspace GET; queue has no Open workspace |

---

## 10. Testing

API tests (extend admin portal style):

- Support 403 on all new admin shop routes.
- Admin GET workspace 200 for approved shop; 409 pending; 404 unknown.
- Admin PATCH listing `active: false` 200; vendor products list omits or shows inactive per existing vendor stock rules.
- Admin PATCH order status if such route were called — no route exists; vendor order status POST still 401/403 for staff.
- Recommendation POST + vendor GET mine.
- Audit rows for view, listing update, recommendation.

UI (manual / browser):

- Admin open → banner → edit listing → note → WhatsApp → Exit.
- Vendor Selling shows note and updated stock.
- Support: no Open workspace.

---

## 11. Non-goals

- Impersonation / login as vendor or shopper.
- Support access.
- Staff sending listing messages or reading buyer DMs.
- Per-field edit history on the listing page.
- Email/push when a note is left (vendor sees it next Selling visit).
- Changing payout details or marking orders paid.
- Mobile-native staff app.

---

## 12. Implementation notes

- Gate Open workspace with existing `GET /api/admin/me` role (`admin`).
- Prefer thin wrappers around `lib/server/products.ts`, `vendor-orders.ts`, earnings, `vendors.ts` rather than duplicating SQL.
- Staff workspace must not use marketplace `apiFetch` that attaches the shopper token.
- Keep `/staff` `noindex`.
