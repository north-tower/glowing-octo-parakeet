import { LayoutGrid } from "lucide-react";
import { BrowseStyleTileLink } from "@/components/app/category/browse/BrowseStyleTile";
import { PostAdCategoryTileLink } from "@/components/app/category/browse/PostAdCategoryTile";
import { presentationForSlug } from "@/lib/nakuru/category-presentation";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { homeFiltersHref } from "@/lib/nakuru/home-filters";
import type { HomeCategoryGridRow } from "@/lib/nakuru/official-category-roots";
import type { LandingLang } from "@/lib/nakuru/i18n";

const POST_AD_HREF = "/app?start=vendor";

type Props = {
  lang: LandingLang;
  roots: HomeCategoryGridRow[];
};

/** SSR twin of `HomeCategoryGrid` for first paint. */
export function HomeCategoryGridLinks({ lang, roots }: Props) {
  return (
    <div className="cat-tiles-scroll cat-tiles-scroll--jiji" role="list">
      <div className="cat-tiles-item" role="listitem">
        <PostAdCategoryTileLink
          href={POST_AD_HREF}
          label={homeCopy("postAdTile", lang)}
        />
      </div>
      {roots.map((row, index) => {
        const visual = presentationForSlug(row.slug);
        return (
          <div key={row.slug} className="cat-tiles-item" role="listitem">
            <BrowseStyleTileLink
              href={homeFiltersHref({ cat: row.slug })}
              tint={visual.tint}
              image={visual.image}
              label={row.label}
              presentationSlug={row.slug}
              variant="compact"
              imagePriority={index < 7}
            />
          </div>
        );
      })}
      <div className="cat-tiles-item" role="listitem">
        <BrowseStyleTileLink
          href="/app?tab=cat"
          tint="stone"
          label={homeCopy("allCategoriesTile", lang)}
          variant="compact"
        >
          <LayoutGrid size={22} strokeWidth={1.75} />
        </BrowseStyleTileLink>
      </div>
    </div>
  );
}