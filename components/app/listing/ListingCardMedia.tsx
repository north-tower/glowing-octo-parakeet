"use client";

import Image from "next/image";
import { useState } from "react";
import {
  isOptimizablePhotoUrl,
  isPlaceholderImage,
  productImageSizes,
} from "@/lib/nakuru/listing-image";
import type { ListingCardCategory } from "@/components/app/listing/listing-card-types";
import { placeholderForIconKey } from "@/lib/nakuru/category-placeholder";

type Props = {
  imageUrl?: string;
  category: ListingCardCategory;
  priority?: boolean;
  variant: "rail" | "grid";
};

export function ListingCardMedia({
  imageUrl,
  category,
  priority,
  variant,
}: Props) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const src = imageUrl?.trim();
  const showPhoto = Boolean(src && !isPlaceholderImage(src) && src !== failedUrl);
  const Icon = placeholderForIconKey(category.icon).icon;

  return (
    <div className="lc-media">
      {showPhoto && src ? (
        <Image
          className="lc-photo"
          src={src}
          alt=""
          fill
          sizes={productImageSizes(variant)}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          unoptimized={!isOptimizablePhotoUrl(src)}
          onError={() => setFailedUrl(src)}
        />
      ) : (
        <div className="lc-ph" aria-hidden>
          <Icon className="lc-ph-icon" strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}
