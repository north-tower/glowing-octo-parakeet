import { clampListingLimit, PUBLIC_LISTING_LIMIT } from "./listing-limit";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function parseUuid(raw: string | null): string | null {
  if (!raw) return null;
  return UUID_RE.test(raw) ? raw : null;
}

export type PublicListingsQuery = {
  category: string | null;
  vendorId: string | null;
  excludeId: string | null;
  limit: number;
  invalidVendor: boolean;
};

export function parsePublicListingsSearchParams(url: URL): PublicListingsQuery {
  const vendorRaw = url.searchParams.get("vendor");
  const excludeRaw = url.searchParams.get("exclude");
  const category = url.searchParams.get("category");
  const limitRaw = url.searchParams.get("limit");
  const vendorId = parseUuid(vendorRaw);
  return {
    category: category && category !== "" ? category : null,
    vendorId,
    excludeId: parseUuid(excludeRaw),
    limit: clampListingLimit(
      limitRaw == null || limitRaw === "" ? undefined : Number(limitRaw),
      PUBLIC_LISTING_LIMIT,
    ),
    invalidVendor: Boolean(vendorRaw) && !vendorId,
  };
}
