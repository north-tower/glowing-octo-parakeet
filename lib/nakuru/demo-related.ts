import { ITEMS } from "@/lib/nakuru/data/items";
import {
  similarByCategory,
  similarByVendor,
  toProductDetail,
} from "@/lib/nakuru/listing-detail";
import {
  apiMetaFromRow,
  listingFromDemo,
  toProductCardItem,
  type ApiListing,
} from "@/lib/nakuru/listings-map";
import type { RelatedListings } from "@/lib/nakuru/related-listings";

export function demoRelatedListings(listing: ApiListing): RelatedListings {
  const detail = toProductDetail(
    toProductCardItem(listing),
    "en",
    apiMetaFromRow(listing),
  );
  return {
    fromSeller: similarByVendor(ITEMS, detail).map(listingFromDemo),
    similar: similarByCategory(ITEMS, detail).map(listingFromDemo),
  };
}
