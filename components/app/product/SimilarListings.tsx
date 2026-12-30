"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { ListingCard } from "@/components/app/listing/ListingCard";
import { ListingGrid } from "@/components/app/listing/ListingGrid";
import { useLandingLang } from "@/components/landing/LandingLangContext";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { listingToCardProps } from "@/lib/nakuru/listing-card-props";
import type { Listing } from "@/lib/nakuru/types";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  title: Record<LandingLang, string>;
  href?: string;
  items: Listing[];
};

export function SimilarListings({ title, href, items }: Props) {
  const { lang } = useLandingLang();
  const titleId = useId();
  if (!items.length) return null;
  return (
    <section className="pd-related" aria-labelledby={titleId}>
      <div className="hh-wrap">
        <div className="hh-section-head">
          <h2 id={titleId}>{title[lang]}</h2>
          {href ? (
            <Link className="hh-text-cta" href={href}>
              {homeCopy("seeAll", lang)}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          ) : null}
        </div>
        <ListingGrid as="ul">
          {items.map((item) => (
            <li key={String(item.id)}>
              <ListingCard {...listingToCardProps(item, lang)} lang={lang} />
            </li>
          ))}
        </ListingGrid>
      </div>
    </section>
  );
}
