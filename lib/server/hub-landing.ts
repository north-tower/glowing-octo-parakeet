import { cacheLife } from "next/cache";
import {
  curateHubLandingListings,
  toHubLandingListing,
  type HubLandingListing,
} from "@/lib/landing/hub-landing";
import { listPublicListings } from "@/lib/server/catalog";
import { HOME_LISTING_LIMIT } from "@/lib/server/listing-limit";

export async function getHubLandingListings(): Promise<HubLandingListing[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const rows = await listPublicListings(null, { limit: HOME_LISTING_LIMIT });
    return curateHubLandingListings(
      rows.map((row) =>
        toHubLandingListing({
          id: row.id,
          category: row.category,
          categoryLabel: row.categoryLabel,
          listingMode: row.listingMode,
          title: row.title,
          description: row.description,
          emoji: row.emoji,
          imageUrl: row.imageUrl,
          galleryUrls: row.galleryUrls,
          attributes: row.attributes,
          price: row.price,
          vendor: row.vendor,
          vendorId: row.vendorId,
          verified: row.verified,
          vendorLogoUrl: row.vendorLogoUrl,
          createdAt: row.createdAt,
          vendorCreatedAt: row.vendorCreatedAt,
        }),
      ),
    );
  } catch (err) {
    console.error("[getHubLandingListings]", err);
    return [];
  }
}
