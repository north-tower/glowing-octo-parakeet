import { KeyFacts } from "@/components/app/product/KeyFacts";
import { Description } from "@/components/app/product/Description";
import { ListingHeader } from "@/components/app/product/ListingHeader";
import { ProductHeroSlide } from "@/components/app/product/ProductHeroSlide";
import { ProductDetailView } from "@/components/app/ProductDetailView";
import { SellerCard } from "@/components/app/product/SellerCard";
import { listingIconKey } from "@/lib/nakuru/listing-icon";
import {
  listingCategoryLabel,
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
import { SimilarListings } from "@/components/app/product/SimilarListings";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { listingBreadcrumbCategory } from "@/lib/nakuru/listing-breadcrumb";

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
    <ProductDetailView
      productId={productId}
      initialListing={initialListing}
      hero={chrome?.hero}
      header={chrome?.header}
      seller={chrome?.seller}
      facts={chrome?.facts}
      description={chrome?.description}
      related={chrome?.related}
      crumbCategory={chrome?.crumbCategory}
    />
  );
}

function chromeFromListing(row: ApiListing, related?: RelatedListings) {
  const detail = toProductDetail(
    toProductCardItem(row),
    LANG,
    apiMetaFromRow(row),
  );
  const icon = listingIconKey(detail);
  const containHero = Boolean(
    detail.vendorLogoUrl &&
      detail.gallery[0] &&
      detail.gallery[0] === detail.vendorLogoUrl,
  );
  const verified = detail.v === 1;
  return {
    crumbCategory: listingBreadcrumbCategory(detail),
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
  if (!fromSellerRows.length && !similarRows.length) return null;
  const category = listingCategoryLabel(detail);
  return (
    <div className="pd-related-group">
      <SimilarListings
        title={{
          en: homeCopy("productMoreFromSeller", "en"),
          sw: homeCopy("productMoreFromSeller", "sw"),
        }}
        href={detail.vendorId ? `/v/${detail.vendorId}` : undefined}
        items={fromSellerRows.map(toProductCardItem)}
      />
      <SimilarListings
        title={{
          en: `${homeCopy("productSimilarIn", "en")} ${category}`,
          sw: `${homeCopy("productSimilarIn", "sw")} ${category}`,
        }}
        href={listingBreadcrumbCategory(detail).href}
        items={similarRows.map(toProductCardItem)}
      />
    </div>
  );
}
