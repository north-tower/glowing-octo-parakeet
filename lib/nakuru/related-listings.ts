import type { ApiListing } from "@/lib/nakuru/listings-map";

export const RELATED_LISTING_LIMIT = 6;

export type RelatedListings = {
  fromSeller: ApiListing[];
  similar: ApiListing[];
};

export function shouldFetchRelated(
  seed: RelatedListings | null | undefined,
): boolean {
  return seed == null;
}

export function relatedListingsPath(opts: {
  vendorId?: string;
  category?: string;
  excludeId: string;
  limit?: number;
}): string {
  const params = new URLSearchParams();
  if (opts.vendorId) params.set("vendor", opts.vendorId);
  if (opts.category) params.set("category", opts.category);
  params.set("exclude", opts.excludeId);
  params.set("limit", String(opts.limit ?? RELATED_LISTING_LIMIT));
  return `/api/listings?${params.toString()}`;
}
