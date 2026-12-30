import { BadgeCheck } from "lucide-react";
import { formatKES } from "@/lib/nakuru/format";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";
import { ListingCardMedia } from "@/components/app/listing/ListingCardMedia";
import { ListingCardSaveButton } from "@/components/app/listing/ListingCardSaveButton";
import { ListingCardTrackLink } from "@/components/app/listing/ListingCardTrackLink";
import type { ListingCardProps } from "@/components/app/listing/listing-card-types";

type Props = ListingCardProps & {
  lang: LandingLang;
  variant?: "rail" | "grid";
};

export function ListingCard({
  lang,
  variant = "grid",
  priorityImage,
  ...card
}: Props) {
  const seller = card.seller.trim();
  const verified = card.sellerVerified === true;

  return (
    <article className={`lc lc--${variant}`}>
      <ListingCardTrackLink href={card.href} id={card.id} className="lc-hit">
        <ListingCardMedia
          imageUrl={card.imageUrl}
          category={card.category}
          priority={priorityImage}
          variant={variant}
        />
        <div className="lc-body">
          <p className="lc-price">
            {card.priceText ? (
              <span>{card.priceText}</span>
            ) : (
              <>
                {card.pricePrefix ? (
                  <span className="lc-price-affix">{card.pricePrefix}</span>
                ) : null}{" "}
                <span>{formatKES(card.price)}</span>{" "}
                {card.priceSuffix ? (
                  <span className="lc-price-affix">{card.priceSuffix}</span>
                ) : null}
              </>
            )}
          </p>
          <h3 className="lc-title">{card.title}</h3>
          {card.location ? <p className="lc-area">{card.location}</p> : null}
          {seller || verified ? (
            <p className="lc-seller">
              {seller ? <span className="lc-seller-name">{seller}</span> : null}{" "}
              {verified ? (
                <span className="lc-verified">
                  <BadgeCheck size={14} aria-hidden />
                  {homeCopy("verifiedPill", lang)}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
      </ListingCardTrackLink>
      <ListingCardSaveButton
        listingId={card.id}
        title={card.title}
        lang={lang}
      />
    </article>
  );
}
