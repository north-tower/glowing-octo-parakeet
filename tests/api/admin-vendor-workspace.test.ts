import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { GET as getWorkspace } from "@/app/api/admin/vendors/[id]/workspace/route";
import { PATCH as patchProduct } from "@/app/api/admin/vendors/[id]/products/[productId]/route";
import {
  GET as getNotes,
  POST as postNote,
} from "@/app/api/admin/vendors/[id]/recommendations/route";
import { GET as getMineNotes } from "@/app/api/vendors/mine/recommendations/route";
import { GET as getVendorProducts } from "@/app/api/vendor/products/route";
import { accessToken } from "@/lib/server/tokens";

const hasDbEnv =
  !!process.env.DATABASE_URL &&
  !!process.env.JWT_ACCESS_SECRET &&
  !!process.env.OTP_HMAC_SECRET &&
  !!process.env.TOTP_ENC_KEY;

type IdCtx = { params: Promise<{ id: string }> };
type ProductCtx = { params: Promise<{ id: string; productId: string }> };

function idCtx(id: string): IdCtx {
  return { params: Promise.resolve({ id }) };
}

function productCtx(id: string, productId: string): ProductCtx {
  return { params: Promise.resolve({ id, productId }) };
}

function bearer(token: string | null, url: string, init: RequestInit = {}): Request {
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return new Request(url, { ...init, headers });
}

async function readJson(res: Response): Promise<{ status: number; body: unknown }> {
  return { status: res.status, body: await res.json() };
}

describe("admin vendor workspace APIs", () => {
  let dbReachable = false;
  let adminId = "";
  let supportId = "";
  let ownerId = "";
  let otherId = "";
  let vendorId = "";
  let pendingVendorId = "";
  let productId = "";
  let adminAccess = "";
  let supportAccess = "";
  let ownerAccess = "";
  let otherAccess = "";
  const tag = `vitest-admin-ws-${Date.now()}`;

  beforeAll(async () => {
    if (!hasDbEnv) return;
    try {
      const { db } = await import("@/lib/server/db");
      await db.q("select 1");
      await db.q(`
        create table if not exists vendor_recommendations (
          id uuid primary key default gen_random_uuid(),
          vendor_id uuid not null references vendors(id) on delete cascade,
          author_id uuid not null references users(id),
          product_id uuid references products(id) on delete set null,
          body text not null,
          created_at timestamptz not null default now(),
          constraint vendor_recommendations_body_len check (char_length(body) between 1 and 4000)
        )
      `);
      dbReachable = true;
    } catch {
      dbReachable = false;
    }
    if (!dbReachable) return;

    const { db } = await import("@/lib/server/db");
    adminId = (
      await db.q<{ id: string }>(
        `insert into users(email, role) values($1, 'admin') returning id`,
        [`${tag}-admin@example.com`],
      )
    ).rows[0].id;
    supportId = (
      await db.q<{ id: string }>(
        `insert into users(email, role) values($1, 'support') returning id`,
        [`${tag}-support@example.com`],
      )
    ).rows[0].id;
    ownerId = (
      await db.q<{ id: string }>(
        `insert into users(email, role) values($1, 'customer') returning id`,
        [`${tag}-owner@example.com`],
      )
    ).rows[0].id;
    otherId = (
      await db.q<{ id: string }>(
        `insert into users(email, role) values($1, 'customer') returning id`,
        [`${tag}-other@example.com`],
      )
    ).rows[0].id;

    vendorId = (
      await db.q<{ id: string }>(
        `insert into vendors(owner_id, name, status, categories)
         values($1, $2, 'approved', '{shop}')
         returning id`,
        [ownerId, `${tag} Shop`],
      )
    ).rows[0].id;
    pendingVendorId = (
      await db.q<{ id: string }>(
        `insert into vendors(owner_id, name, status, categories)
         values($1, $2, 'pending', '{shop}')
         returning id`,
        [ownerId, `${tag} Pending`],
      )
    ).rows[0].id;
    productId = (
      await db.q<{ id: string }>(
        `insert into products(vendor_id, category, title, price_kes, active)
         values($1, 'shop', $2, 500, true)
         returning id`,
        [vendorId, `${tag} Item`],
      )
    ).rows[0].id;

    adminAccess = accessToken({ id: adminId, role: "admin" });
    supportAccess = accessToken({ id: supportId, role: "support" });
    ownerAccess = accessToken({ id: ownerId, role: "customer" });
    otherAccess = accessToken({ id: otherId, role: "customer" });
  });

  afterAll(async () => {
    if (!dbReachable) return;
    const { db } = await import("@/lib/server/db");
    if (vendorId) {
      await db.q("delete from vendor_recommendations where vendor_id = $1", [
        vendorId,
      ]);
    }
    if (productId) {
      await db.q("delete from products where id = $1", [productId]);
    }
    await db.q("delete from vendors where id = any($1::uuid[])", [
      [vendorId, pendingVendorId].filter(Boolean),
    ]);
    await db.q("delete from users where id = any($1::uuid[])", [
      [adminId, supportId, ownerId, otherId].filter(Boolean),
    ]);
  });

  it.skipIf(!hasDbEnv)("GET workspace without auth returns 401", async ({ skip }) => {
    if (!dbReachable) skip();
    const res = await readJson(
      await getWorkspace(
        bearer(null, `http://127.0.0.1/api/admin/vendors/${vendorId}/workspace`),
        idCtx(vendorId),
      ),
    );
    expect(res).toEqual({ status: 401, body: { error: "unauthorized" } });
  });

  it.skipIf(!hasDbEnv)("GET workspace as support returns 403", async ({ skip }) => {
    if (!dbReachable) skip();
    const res = await readJson(
      await getWorkspace(
        bearer(
          supportAccess,
          `http://127.0.0.1/api/admin/vendors/${vendorId}/workspace`,
        ),
        idCtx(vendorId),
      ),
    );
    expect(res).toEqual({ status: 403, body: { error: "forbidden" } });
  });

  it.skipIf(!hasDbEnv)("GET workspace for pending shop returns 409", async ({ skip }) => {
    if (!dbReachable) skip();
    const res = await readJson(
      await getWorkspace(
        bearer(
          adminAccess,
          `http://127.0.0.1/api/admin/vendors/${pendingVendorId}/workspace`,
        ),
        idCtx(pendingVendorId),
      ),
    );
    expect(res).toEqual({ status: 409, body: { error: "shop_not_live" } });
  });

  it.skipIf(!hasDbEnv)("admin GET workspace returns shop and audits view", async ({ skip }) => {
    if (!dbReachable) skip();
    const res = await readJson(
      await getWorkspace(
        bearer(
          adminAccess,
          `http://127.0.0.1/api/admin/vendors/${vendorId}/workspace`,
        ),
        idCtx(vendorId),
      ),
    );
    expect(res.status).toBe(200);
    const body = res.body as {
      vendor: { id: string };
      products: { id: string }[];
    };
    expect(body.vendor.id).toBe(vendorId);
    expect(body.products.some((p) => p.id === productId)).toBe(true);

    const { db } = await import("@/lib/server/db");
    const audit = await db.q<{ n: number }>(
      `select count(*)::int n from audit_log
       where user_id = $1 and event = 'admin_shop_view'
         and meta->>'vendor' = $2`,
      [adminId, vendorId],
    );
    expect(audit.rows[0].n).toBeGreaterThan(0);
  });

  it.skipIf(!hasDbEnv)("admin can hide a listing; support cannot", async ({ skip }) => {
    if (!dbReachable) skip();
    const denied = await readJson(
      await patchProduct(
        bearer(
          supportAccess,
          `http://127.0.0.1/api/admin/vendors/${vendorId}/products/${productId}`,
          { method: "PATCH", body: JSON.stringify({ active: false }) },
        ),
        productCtx(vendorId, productId),
      ),
    );
    expect(denied).toEqual({ status: 403, body: { error: "forbidden" } });

    const ok = await readJson(
      await patchProduct(
        bearer(
          adminAccess,
          `http://127.0.0.1/api/admin/vendors/${vendorId}/products/${productId}`,
          { method: "PATCH", body: JSON.stringify({ active: false }) },
        ),
        productCtx(vendorId, productId),
      ),
    );
    expect(ok).toEqual({ status: 200, body: { ok: true } });

    const { db } = await import("@/lib/server/db");
    const row = await db.q<{ active: boolean }>(
      `select active from products where id = $1`,
      [productId],
    );
    expect(row.rows[0].active).toBe(false);
  });

  it.skipIf(!hasDbEnv)("admin recommendation is visible to the vendor owner", async ({ skip }) => {
    if (!dbReachable) skip();
    const created = await readJson(
      await postNote(
        bearer(
          adminAccess,
          `http://127.0.0.1/api/admin/vendors/${vendorId}/recommendations`,
          {
            method: "POST",
            body: JSON.stringify({ body: "Add clearer photos" }),
          },
        ),
        idCtx(vendorId),
      ),
    );
    expect(created.status).toBe(201);
    const note = created.body as { body: string; authorLabel: string };
    expect(note.body).toBe("Add clearer photos");
    expect(note.authorLabel).toBe("Hub team");

    const mine = await readJson(
      await getMineNotes(
        bearer(ownerAccess, "http://127.0.0.1/api/vendors/mine/recommendations"),
      ),
    );
    expect(mine.status).toBe(200);
    const rows = mine.body as { body: string; authorLabel: string }[];
    expect(rows.some((r) => r.body === "Add clearer photos")).toBe(true);

    const other = await readJson(
      await getMineNotes(
        bearer(otherAccess, "http://127.0.0.1/api/vendors/mine/recommendations"),
      ),
    );
    expect(other).toEqual({
      status: 403,
      body: { error: "no_approved_vendor" },
    });

    const listed = await readJson(
      await getNotes(
        bearer(
          adminAccess,
          `http://127.0.0.1/api/admin/vendors/${vendorId}/recommendations`,
        ),
        idCtx(vendorId),
      ),
    );
    expect(listed.status).toBe(200);
  });

  it.skipIf(!hasDbEnv)("staff token cannot use seller product list", async ({ skip }) => {
    if (!dbReachable) skip();
    const res = await readJson(
      await getVendorProducts(
        bearer(adminAccess, "http://127.0.0.1/api/vendor/products"),
      ),
    );
    expect(res).toEqual({ status: 401, body: { error: "unauthorized" } });
  });
});
