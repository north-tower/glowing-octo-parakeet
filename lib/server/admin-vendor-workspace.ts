import { audit } from "./audit";
import { db } from "./db";
import {
  createProduct,
  listVendorProductsByVendorId,
  type ProductCreateInput,
  type VendorProductRow,
} from "./products";
import {
  listVendorOrders,
  vendorEarnings,
  type VendorEarnings,
  type VendorOrderRow,
} from "./vendor-orders";
import {
  listRecommendations,
  type VendorRecommendationRow,
} from "./vendor-recommendations";
import {
  setVendorArea,
  setVendorBanner,
  setVendorWhatsApp,
} from "./vendors";

export class AdminWorkspaceError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

export type LiveVendorRow = {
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
};

function toIso(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

export async function requireLiveVendor(
  vendorId: string,
): Promise<LiveVendorRow> {
  const r = await db.q<{
    id: string;
    owner_id: string;
    name: string;
    categories: string[];
    status: string;
    verified: boolean;
    logo_url: string | null;
    banner_url: string | null;
    area: string | null;
    whatsapp: string | null;
    created_at: Date;
  }>(
    `select id, owner_id, name, categories, status, verified, logo_url,
            banner_url, area, whatsapp, created_at
     from vendors
     where id = $1
     limit 1`,
    [vendorId],
  );
  const row = r.rows[0];
  if (!row) {
    throw new AdminWorkspaceError(404, "not_found");
  }
  if (row.status !== "approved") {
    throw new AdminWorkspaceError(409, "shop_not_live");
  }
  return {
    id: row.id,
    ownerId: row.owner_id,
    name: row.name,
    categories: row.categories,
    status: row.status,
    verified: row.verified,
    logo_url: row.logo_url,
    banner_url: row.banner_url,
    area: row.area,
    whatsapp: row.whatsapp,
    created_at: toIso(row.created_at),
  };
}

export type AdminVendorWorkspace = {
  vendor: Omit<LiveVendorRow, "ownerId">;
  products: VendorProductRow[];
  recommendationCount: number;
};

export async function getAdminVendorWorkspace(
  vendorId: string,
  staffId: string,
  ip: string | null,
): Promise<AdminVendorWorkspace> {
  const live = await requireLiveVendor(vendorId);
  const products = await listVendorProductsByVendorId(vendorId);
  const notes = await listRecommendations(vendorId);
  await audit("admin_shop_view", staffId, ip, { vendor: vendorId });
  return {
    vendor: {
      id: live.id,
      name: live.name,
      categories: live.categories,
      status: live.status,
      verified: live.verified,
      logo_url: live.logo_url,
      banner_url: live.banner_url,
      area: live.area,
      whatsapp: live.whatsapp,
      created_at: live.created_at,
    },
    products,
    recommendationCount: notes.length,
  };
}

export type AdminVendorPatchInput = {
  name?: string;
  area?: string;
  bannerImageDataUrl?: string;
  whatsapp?: string | null;
};

export async function patchAdminVendor(
  vendorId: string,
  staffId: string,
  data: AdminVendorPatchInput,
  ip: string | null,
): Promise<LiveVendorRow> {
  const live = await requireLiveVendor(vendorId);

  if (data.name !== undefined) {
    await db.q(`update vendors set name = $2 where id = $1`, [
      vendorId,
      data.name,
    ]);
  }
  if (data.area !== undefined) {
    await setVendorArea(live.ownerId, data.area, ip);
  }
  if (data.whatsapp !== undefined) {
    const wa =
      data.whatsapp === "" || data.whatsapp === null ? null : data.whatsapp;
    await setVendorWhatsApp(live.ownerId, wa, ip);
  }
  if (data.bannerImageDataUrl !== undefined) {
    await setVendorBanner(live.ownerId, data.bannerImageDataUrl, ip);
  }

  await audit("admin_vendor_update", staffId, ip, { vendor: vendorId });
  return requireLiveVendor(vendorId);
}

export async function listAdminVendorOrders(
  vendorId: string,
): Promise<VendorOrderRow[]> {
  const live = await requireLiveVendor(vendorId);
  return listVendorOrders(live.ownerId);
}

export async function getAdminVendorEarnings(
  vendorId: string,
): Promise<VendorEarnings> {
  const live = await requireLiveVendor(vendorId);
  return vendorEarnings(live.ownerId);
}

export async function createAdminListing(
  vendorId: string,
  staffId: string,
  data: ProductCreateInput,
  ip: string | null,
): Promise<{ id: string }> {
  const live = await requireLiveVendor(vendorId);
  const created = await createProduct(
    live.ownerId,
    { ...data, vendorId },
    ip,
  );
  await audit("admin_listing_create", staffId, ip, {
    vendor: vendorId,
    product: created.id,
  });
  return created;
}

export async function listAdminRecommendations(
  vendorId: string,
): Promise<VendorRecommendationRow[]> {
  await requireLiveVendor(vendorId);
  return listRecommendations(vendorId);
}
