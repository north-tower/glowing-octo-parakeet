"use client";

import { LayoutGrid } from "lucide-react";
import { BrowseStyleTileButton } from "@/components/app/category/browse/BrowseStyleTile";
import { PostAdCategoryTileButton } from "@/components/app/category/browse/PostAdCategoryTile";
import { presentationForSlug } from "@/lib/nakuru/category-presentation";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { HomeCategoryGridRow } from "@/lib/nakuru/official-category-roots";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  roots: HomeCategoryGridRow[];
  onCategory: (slug: string) => void;
  onSeeAll: () => void;
  onPostAd: () => void;
};

/** Jiji-style 4-column category grid: Post ad + full root catalog + More. */
export function HomeCategoryGrid({
  lang,
  roots,
  onCategory,
  onSeeAll,
  onPostAd,
}: Props) {
  return (
    <div className="cat-tiles-scroll cat-tiles-scroll--jiji" role="list">
      <div className="cat-tiles-item" role="listitem">
        <PostAdCategoryTileButton
          label={homeCopy("postAdTile", lang)}
          onActivate={onPostAd}
        />
      </div>
      {roots.map((row, index) => {
        const visual = presentationForSlug(row.slug);
        return (
          <div key={row.slug} className="cat-tiles-item" role="listitem">
            <BrowseStyleTileButton
              tint={visual.tint}
              image={visual.image}
              label={row.label}
              presentationSlug={row.slug}
              variant="compact"
              imagePriority={index < 7}
              onActivate={() => onCategory(row.slug)}
            />
          </div>
        );
      })}
      <div className="cat-tiles-item" role="listitem">
        <BrowseStyleTileButton
          tint="stone"
          label={homeCopy("allCategoriesTile", lang)}
          variant="compact"
          onActivate={onSeeAll}
        >
          <LayoutGrid size={22} strokeWidth={1.75} />
        </BrowseStyleTileButton>
      </div>
    </div>
  );
}