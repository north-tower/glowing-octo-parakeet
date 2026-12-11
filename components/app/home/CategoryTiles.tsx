"use client";

import { useMemo } from "react";
import { HomeCategoryGrid } from "@/components/app/home/HomeCategoryGrid";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { officialCategoryRoots } from "@/lib/nakuru/official-category-roots";
import { useCategories } from "@/lib/nakuru/use-categories";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  onCategory: (slug: string) => void;
  onSeeAll: () => void;
  onPostAd: () => void;
};

export function CategoryTiles({ lang, onCategory, onSeeAll, onPostAd }: Props) {
  const { rows } = useCategories();
  const roots = useMemo(() => officialCategoryRoots(rows), [rows]);

  return (
    <section
      className="cat-tiles cat-tiles--jiji"
      aria-label={homeCopy("browseCategories", lang)}
    >
      <HomeCategoryGrid
        lang={lang}
        roots={roots}
        onCategory={onCategory}
        onSeeAll={onSeeAll}
        onPostAd={onPostAd}
      />
    </section>
  );
}