import type { CategoryTint } from "@/components/app/category/browse/categories";
import type { CategoryIconKey } from "@/lib/nakuru/category-icons";

export type ListingCardCategory = {
  tint: CategoryTint;
  icon: CategoryIconKey;
};

export type ListingCardProps = {
  id: number | string;
  href: string;
  title: string;
  price: number;
  currency: string;
  /** e.g. "From" for services */
  pricePrefix?: string | null;
  priceSuffix?: string | null;
  /** Replaces the formatted amount, e.g. "Ask for price". */
  priceText?: string;
  imageUrl?: string;
  category: ListingCardCategory;
  seller: string;
  sellerVerified: boolean;
  /** Empty when the listing has no stored area. */
  location: string;
  priorityImage?: boolean;
};
