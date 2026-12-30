import { ListingCard } from "@/components/app/listing/ListingCard";
import { ListingGrid as SharedListingGrid } from "@/components/app/listing/ListingGrid";
import type { DirListing } from "@/lib/seo/directory";
import { dirListingToCardProps } from "@/lib/seo/directory-card";

export function ListingGrid({ listings }: { listings: DirListing[] }) {
  return (
    <SharedListingGrid as="ul">
      {listings.map((l, i) => (
        <li key={l.id}>
          <ListingCard
            {...dirListingToCardProps(l)}
            lang="en"
            priorityImage={i < 4}
          />
        </li>
      ))}
    </SharedListingGrid>
  );
}