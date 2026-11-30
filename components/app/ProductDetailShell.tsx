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

type Props = {
  productId: string;
  initialListing?: ApiListing | null;
};

const LANG = "en" as const;

export function ProductDetailShell({ productId, initialListing }: Props) {
  const chrome = initialListing
    ? chromeFromListing(initialListing)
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
        />
      </main>
    </div>
  );
}

function chromeFromListing(row: ApiListing) {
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
  };
}
