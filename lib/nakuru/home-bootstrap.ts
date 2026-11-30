import type { HomeHeroPromotion } from "@/lib/nakuru/home-promotions";
import type { ApiListing } from "@/lib/nakuru/listings-map";
import type { ListingMode } from "@/lib/nakuru/types";

export type CategoryPublicApiRow = {
  slug: string;
  label: string;
  kind: "official" | "community";
  listingMode: ListingMode;
  openForApply: boolean;
  sortOrder: number;
  parentSlug?: string | null;
  depth?: number;
  hasChildren?: boolean;
};

export type HomeBootstrap = {
  listings: ApiListing[];
  categories: CategoryPublicApiRow[];
  promotions: HomeHeroPromotion[];
};
