import { ListingCard } from "@/components/app/listing/ListingCard";
import { ListingRow, ListingRowItem } from "@/components/app/listing/ListingRow";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { listingToCardProps } from "@/lib/nakuru/listing-card-props";
import { listingCategoryLabel } from "@/lib/nakuru/listing-detail";
import type { Listing } from "@/lib/nakuru/types";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  title: string;
  items: Listing[];
  zoneLabel?: string;
};

export function SimilarListings({ lang, title, items, zoneLabel }: Props) {
  if (!items.length) return null;
  return (
    <section className="pd-related" aria-label={title}>
      <div className="home-section-hd">
        <h2 className="home-section-title">{title}</h2>
      </div>
      <ListingRow ariaLabel={title}>
        {items.map((item) => (
          <ListingRowItem key={String(item.id)}>
            <ListingCard
              {...listingToCardProps(item, lang, zoneLabel)}
              lang={lang}
              variant="rail"
            />
          </ListingRowItem>
        ))}
      </ListingRow>
    </section>
  );
}

export function similarCategoryTitle(item: Listing, lang: LandingLang): string {
  return `${homeCopy("productSimilarIn", lang)} ${listingCategoryLabel(item)}`;
}
