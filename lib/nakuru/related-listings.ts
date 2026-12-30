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

/** Same leaf category, never the current listing, never a repeated id. */
export function pickSimilarListings(
  current: Pick<ApiListing, "id" | "category">,
  similar: ApiListing[],
  fromSeller: ApiListing[] = [],
  limit = RELATED_LISTING_LIMIT,
): ApiListing[] {
  const skip = new Set<string>([
    String(current.id),
    ...fromSeller.map((row) => String(row.id)),
  ]);
  const out: ApiListing[] = [];
  for (const row of similar) {
    const id = String(row.id);
    if (skip.has(id)) continue;
    if (row.category !== current.category) continue;
    skip.add(id);
    out.push(row);
    if (out.length >= limit) break;
  }
  return out;
}
