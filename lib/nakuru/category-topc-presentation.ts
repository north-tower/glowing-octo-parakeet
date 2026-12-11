import { popularLucideForTopcIndex } from "@/components/app/category/browse/popular-lucide";
import {
  presentationForSlug,
  type CategoryPresentation,
} from "@/lib/nakuru/category-presentation";

/** Root directory slugs with Grab3D art for featured `TOPC` shortcuts. */
const ROOT_SLUG_BY_TOPC_INDEX: Partial<Record<number, string>> = {
  0: "mobile-phones-tablets",
  1: "electronics",
  2: "home-garden",
  3: "fashion-and-beauty",
  5: "agriculture-and-foodstuff",
  7: "real-estate",
  9: "real-estate",
  10: "vehicles",
  13: "services",
  14: "health-and-beauty",
  16: "stays",
};

export function presentationForTopcIndex(index: number): CategoryPresentation {
  const rootSlug = ROOT_SLUG_BY_TOPC_INDEX[index];
  if (rootSlug) return presentationForSlug(rootSlug);
  const lucide = popularLucideForTopcIndex(index);
  return { icon: lucide.icon, tint: lucide.tint, image: null };
}