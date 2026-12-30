"use client";

import Image from "next/image";
import {
  CategoryIcon,
  type CategoryIconKey,
} from "@/lib/nakuru/category-icons";
import { imageForCategorySlug } from "@/lib/nakuru/category-root-images";
import type { TopCategoryTint } from "@/lib/nakuru/data/constants";

type BaseProps = {
  tint: TopCategoryTint;
  label: string;
  onActivate: () => void;
  /** Official root slug → `/categories/{slug}.webp` when no `imageSrc`. */
  categorySlug?: string;
};

type Props = BaseProps &
  (
    | { imageSrc: string; icon?: CategoryIconKey }
    | { imageSrc?: undefined; icon: CategoryIconKey }
  );

export function CategoryTile(props: Props) {
  const { tint, label, onActivate, imageSrc, icon, categorySlug } = props;
  const artSrc =
    imageSrc ?? (categorySlug ? imageForCategorySlug(categorySlug) : null);

  return (
    <div
      className={`ct ct--${tint}${artSrc ? " ct--image" : ""}`}
      role="button"
      tabIndex={0}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
    >
      <span
        className={`ct-icon${artSrc ? " ct-icon--img" : ""}`}
        aria-hidden
      >
        {artSrc ? (
          <Image
            src={artSrc}
            alt=""
            width={104}
            height={104}
            sizes="52px"
            className="ct-img"
            unoptimized
            draggable={false}
          />
        ) : (
          <CategoryIcon icon={icon!} size={24} />
        )}
      </span>
      <span className="ct-label">{label}</span>
    </div>
  );
}