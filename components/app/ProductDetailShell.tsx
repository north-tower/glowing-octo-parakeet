import { KeyFacts } from "@/components/app/product/KeyFacts";
import { Description } from "@/components/app/product/Description";
import { ListingHeader } from "@/components/app/product/ListingHeader";
import { ProductHeroSlide } from "@/components/app/product/ProductHeroSlide";
import { ProductDetailView } from "@/components/app/ProductDetailView";
import { SellerCard } from "@/components/app/product/SellerCard";
import { listingIconKey } from "@/lib/nakuru/listing-icon";
import {
  categoryTint,
  listingKeyFacts,
  toProductDetail,
} from "@/lib/nakuru/listing-detail";
import {
  apiMetaFromRow,
  toProductCardItem,
  type ApiListing,
} from "@/lib/nakuru/listings-map";
import {
  pickSimilarListings,
  type RelatedListings,
} from "@/lib/nakuru/related-listings";
import {
  SimilarListings,
  similarCategoryTitle,
} from "@/components/app/product/SimilarListings";
import { homeCopy } from "@/lib/nakuru/home-i18n";

type Props = {
  productId: string;
  initialListing?: ApiListing | null;
  related?: RelatedListings;
};

const LANG = "en" as const;

export function ProductDetailShell({
  productId,
  initialListing,
  related,
}: Props) {
  const chrome = initialListing
    ? chromeFromListing(initialListing, related)
    : null;

  return (
    <div className="app-shell app-shell--detail">
      <main id="v" className="pd-main">
        <ProductDetailView
          productId={productId}
          initialListing={initialListing}
          hero={chrome?.hero}
          header={chrome?.header}
          seller={chrome?.seller}
          facts={chrome?.facts}
          description={chrome?.description}
          related={chrome?.related}
        />
      </main>
    </div>
  );
}

function chromeFromListing(row: ApiListing, related?: RelatedListings) {
  const detail = toProductDetail(
    toProductCardItem(row),
    LANG,
    apiMetaFromRow(row),
  );
  const icon = listingIconKey(detail);
  const tint = categoryTint(detail.c);
  const containHero = Boolean(
    detail.vendorLogoUrl &&
      detail.gallery[0] &&
      detail.gallery[0] === detail.vendorLogoUrl,
  );
  const verified = detail.v === 1;
  return {
    hero: (
      <ProductHeroSlide
        title={detail.t}
        src={detail.gallery[0] ?? null}
        containHero={containHero}
        icon={icon}
      />
    ),
    header: (
      <ListingHeader
        detail={detail}
        tint={tint}
        lang={LANG}
        sellerHref="#pd-seller"
      />
    ),
    seller: (
      <div id="pd-seller">
        <SellerCard
          lang={LANG}
          vendorName={detail.vendorName}
          vendorId={detail.vendorId}
          vendorLogoUrl={detail.vendorLogoUrl}
          verified={verified}
          memberSince={detail.vendorCreatedAt}
        />
      </div>
    ),
    facts: <KeyFacts lang={LANG} facts={listingKeyFacts(detail, LANG)} />,
    description: <Description lang={LANG} raw={detail.desc} />,
    related: relatedRails(detail, related),
  };
}

function relatedRails(
  detail: ReturnType<typeof toProductDetail>,
  related?: RelatedListings,
) {
  const fromSellerRows = related?.fromSeller ?? [];
  const similarRows = pickSimilarListings(
    { id: String(detail.id), category: detail.c },
    related?.similar ?? [],
    fromSellerRows,
  );
  return (
    <>
      <SimilarListings
        lang={LANG}
        title={homeCopy("productMoreFromSeller", LANG)}
        items={fromSellerRows.map(toProductCardItem)}
      />
      <SimilarListings
        lang={LANG}
        title={similarCategoryTitle(detail, LANG)}
        items={similarRows.map(toProductCardItem)}
      />
    </>
  );
}
