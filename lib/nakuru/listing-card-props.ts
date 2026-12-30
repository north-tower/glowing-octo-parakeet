import { classifiedLocation } from "@/lib/nakuru/listing-card-display";
import { listingPlaceholder } from "@/lib/nakuru/category-placeholder";
import { formatListingPriceParts } from "@/lib/nakuru/format-listing-price";
import { resolveListingImageSrc } from "@/lib/nakuru/listing-image";
import type { LandingLang } from "@/lib/nakuru/i18n";
import type { Listing } from "@/lib/nakuru/types";
import type { ListingCardProps } from "@/lib/nakuru/listing-card-types";

function vendorName(item: Listing): string {
  return item.vn ?? item.s.split("·")[0]?.trim() ?? item.s;
}

export function listingToCardProps(
  item: Listing,
  lang: LandingLang,
): ListingCardProps {
  const visual = listingPlaceholder(item);
  const price = formatListingPriceParts(item, lang);

  return {
    id: item.id,
    href: `/app/p/${encodeURIComponent(String(item.id))}`,
    title: item.t,
    price: item.p,
    currency: price.currency,
    pricePrefix: price.prefix,
    priceSuffix: price.suffix,
    imageUrl: resolveListingImageSrc(item) ?? undefined,
    category: { tint: visual.tint, icon: visual.key },
    seller: vendorName(item),
    sellerVerified: item.v === 1,
    location: classifiedLocation(item) ?? "",
  };
}
