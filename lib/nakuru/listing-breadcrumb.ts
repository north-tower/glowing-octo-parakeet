import { HUB_FILTERS, rootCategorySlug } from "@/lib/landing/hub-landing";
import { appCategoryHref } from "@/lib/nakuru/app-nav-href";
import { resolveCategoryAlias } from "@/lib/nakuru/data/category-directory";
import { OFFICIAL_CATEGORY_SEED } from "@/lib/nakuru/data/official-category-seed";
import { humanizeCategoryName } from "@/lib/nakuru/humanize-category";
import type { Listing } from "@/lib/nakuru/types";

export type BreadcrumbCategory = { en: string; sw: string; href: string };

const BY_SLUG = new Map(
  OFFICIAL_CATEGORY_SEED.map((row) => [row.slug, row] as const),
);

/** Roots the home page names one-to-one, so the breadcrumb matches its wording. */
const HOME_NAMES: Record<string, string> = {
  "real-estate": "property",
  vehicles: "vehicles",
  services: "services",
  jobs: "jobs",
  stays: "stays",
};

/** Middle crumb: the listing's top-level category. */
export function listingBreadcrumbCategory(
  listing: Pick<Listing, "c" | "categoryLabel">,
): BreadcrumbCategory {
  const slug = String(listing.c ?? "").trim();
  if (!slug || slug === "all") {
    return { en: "Marketplace", sw: "Soko", href: appCategoryHref() };
  }

  // `shop` is only an alias for a catch-all root; keep its own label.
  const resolved = slug === "property" ? resolveCategoryAlias(slug) : slug;
  const root = BY_SLUG.get(rootCategorySlug(resolved));

  if (!root || !root.visible || root.parentSlug) {
    const label = humanizeCategoryName(slug, listing.categoryLabel);
    return { en: label, sw: label, href: appCategoryHref({ cat: slug }) };
  }

  const href = appCategoryHref({ side: root.slug });
  const home = HUB_FILTERS.find((item) => item.id === HOME_NAMES[root.slug]);
  if (home) return { en: home.en, sw: home.sw, href };
  return { en: root.label, sw: root.label, href };
}
