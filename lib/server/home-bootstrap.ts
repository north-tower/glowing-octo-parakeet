import { cacheLife } from "next/cache";
import type { HomeBootstrap } from "@/lib/nakuru/home-bootstrap";
import { listPublicListings } from "@/lib/server/catalog";
import { HOME_LISTING_LIMIT } from "@/lib/server/listing-limit";
import { listVisibleCategories } from "@/lib/server/categories";
import {
  heroPromotionToJson,
  listLiveHeroPromotions,
} from "@/lib/server/home-placements";

const EMPTY: HomeBootstrap = {
  listings: [],
  categories: [],
  promotions: [],
};

export async function getHomeBootstrap(): Promise<HomeBootstrap> {
  "use cache";
  cacheLife("minutes");

  try {
    const [listings, categories, promotions] = await Promise.all([
      listPublicListings(null, { limit: HOME_LISTING_LIMIT }),
      listVisibleCategories(),
      listLiveHeroPromotions(),
    ]);
    return {
      listings,
      categories,
      promotions: promotions.map(heroPromotionToJson),
    };
  } catch (err) {
    console.error("[getHomeBootstrap]", err);
    return EMPTY;
  }
}
