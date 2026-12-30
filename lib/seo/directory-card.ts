import { homeCopy } from "@/lib/nakuru/home-i18n";
import { listingToCardProps } from "@/lib/nakuru/listing-card-props";
import type { ListingCardProps } from "@/lib/nakuru/listing-card-types";
import { areaBySlug } from "./areas";
import type { DirListing } from "./directory";

/** Directory data only carries a rent flag, so no other tenure is inferred. */
export function dirListingToCardProps(l: DirListing): ListingCardProps {
  const card = listingToCardProps(
    {
      id: l.id,
      c: l.categorySlug,
      listingMode: l.mode,
      categoryLabel: l.categoryLabel,
      e: "",
      img: l.image ?? undefined,
      t: l.title,
      s: "",
      p: l.price,
      v: l.verified ? 1 : 0,
      vn: l.vendor ?? "",
    },
    "en",
  );
  const area = l.areaSlug ? areaBySlug(l.areaSlug)?.name : undefined;

  return {
    ...card,
    location: area ?? l.location?.trim() ?? "",
    priceSuffix: l.rent ? homeCopy("productPricePerMonth", "en") : null,
    priceText: l.price <= 0 ? "Ask for price" : undefined,
  };
}
