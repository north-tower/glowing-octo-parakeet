"use client";

import type { ReactNode } from "react";
import type { HomeBootstrap } from "@/lib/nakuru/home-bootstrap";
import { seedCategoriesCache } from "@/lib/nakuru/use-categories";
import { seedListingsCache } from "@/lib/nakuru/use-catalog-listings";
import { seedPromotionsCache } from "@/lib/nakuru/use-home-promotions";

export function HomeBootstrapProvider({
  data,
  children,
}: {
  data: HomeBootstrap;
  children: ReactNode;
}) {
  if (data.listings.length) seedListingsCache("all", data.listings);
  if (data.categories.length) seedCategoriesCache(data.categories);
  if (
    data.listings.length ||
    data.categories.length ||
    data.promotions.length
  ) {
    seedPromotionsCache(data.promotions);
  }

  return children;
}
