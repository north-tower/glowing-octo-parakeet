import type { CategoryId, Listing, ListingMode } from "@/lib/nakuru/types";

/** Raw row from `GET /api/listings` (mirrors reference Express `catalog.js`). */
export type ApiListing = {
  id: string;
  category: string;
  categoryLabel?: string;
  listingMode?: ListingMode;
  title: string;
  description?: string | null;
  emoji: string;
  imageUrl?: string | null;
  galleryUrls?: string[];
  attributes?: Record<string, string>;
  price: number;
  vendor: string;
  vendorId?: string;
  verified: boolean;
  vendorLogoUrl?: string | null;
  createdAt?: string | null;
  vendorCreatedAt?: string | null;
};

export function toProductCardItem(api: ApiListing): Listing {
  const mode: ListingMode =
    api.listingMode ??
    (api.category === "services"
      ? "services"
      : api.category === "property" || api.category === "cars"
        ? api.category
        : "shop");
  const subtitle =
    mode === "services" && api.description
      ? api.description
      : api.vendor;
  const gallery = (api.galleryUrls ?? []).filter(Boolean);
  const img = api.imageUrl || gallery[0] || undefined;
  return {
    id: api.id,
    c: api.category as CategoryId,
    listingMode: mode,
    categoryLabel: api.categoryLabel,
    e: api.emoji || "📦",
    img,
    imgs: gallery.length ? gallery : img ? [img] : undefined,
    t: api.title,
    s: subtitle,
    desc: api.description ?? undefined,
    p: api.price,
    v: api.verified ? 1 : 0,
    vn: api.vendor,
    attrs: api.attributes,
    createdAt: api.createdAt ?? null,
  };
}

export function apiMetaFromRow(
  row: ApiListing,
): Pick<
  ApiListing,
  | "vendor"
  | "vendorId"
  | "galleryUrls"
  | "attributes"
  | "vendorLogoUrl"
  | "createdAt"
  | "vendorCreatedAt"
  | "categoryLabel"
> {
  return {
    vendor: row.vendor,
    vendorId: row.vendorId,
    galleryUrls: row.galleryUrls,
    attributes: row.attributes,
    vendorLogoUrl: row.vendorLogoUrl,
    createdAt: row.createdAt,
    vendorCreatedAt: row.vendorCreatedAt,
    categoryLabel: row.categoryLabel,
  };
}

export function listingFromDemo(demo: Listing): ApiListing {
  const gallery = (demo.imgs ?? []).filter(Boolean);
  return {
    id: String(demo.id),
    category: demo.c,
    categoryLabel: demo.categoryLabel,
    listingMode: demo.listingMode,
    title: demo.t,
    description: demo.desc ?? demo.s,
    emoji: typeof demo.e === "string" ? demo.e : "📦",
    imageUrl: demo.img ?? gallery[0] ?? null,
    galleryUrls: gallery,
    attributes: demo.attrs ?? {},
    price: demo.p,
    vendor: demo.vn ?? demo.s,
    verified: demo.v === 1,
    vendorLogoUrl: null,
    createdAt: demo.createdAt ?? null,
  };
}