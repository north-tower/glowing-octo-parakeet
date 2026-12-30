import { listPublicListings, type PublicListingRow } from "@/lib/server/catalog";
import {
  RELATED_LISTING_LIMIT,
  pickSimilarListings,
  type RelatedListings,
} from "@/lib/nakuru/related-listings";
import { shouldFetchVendorRelated } from "@/lib/nakuru/vendor-related";
import type { ApiListing } from "@/lib/nakuru/listings-map";

export async function loadRelatedListings(
  listing: ApiListing,
): Promise<RelatedListings> {
  const excludeId = listing.id;
  const vendorId = listing.vendorId ?? null;
  const [fromSeller, similar] = await Promise.all([
    shouldFetchVendorRelated(vendorId)
      ? listPublicListings(null, {
          vendorId,
          excludeId,
          limit: RELATED_LISTING_LIMIT,
        })
      : Promise.resolve([] as PublicListingRow[]),
    listPublicListings(listing.category, {
      excludeId,
      limit: RELATED_LISTING_LIMIT * 2,
    }),
  ]);
  return {
    fromSeller,
    similar: pickSimilarListings(listing, similar, fromSeller),
  };
}
