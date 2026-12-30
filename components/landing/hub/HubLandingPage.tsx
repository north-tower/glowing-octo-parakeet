"use client";

import { LandingLangProvider } from "@/components/landing/LandingLangContext";
import { Bi } from "@/components/landing/Bi";
import { HubCategories } from "@/components/landing/hub/HubCategories";
import { HubCta } from "@/components/landing/hub/HubCta";
import { HubNeighbourhoods } from "@/components/landing/hub/HubNeighbourhoods";
import { HubExplore } from "@/components/landing/hub/HubExplore";
import { HubFooter } from "@/components/landing/hub/HubFooter";
import { HubHeader } from "@/components/landing/hub/HubHeader";
import { HubHero } from "@/components/landing/hub/HubHero";
import { HubTrust } from "@/components/landing/hub/HubTrust";
import {
  pickHubHeroListings,
  type HubLandingListing,
} from "@/lib/landing/hub-landing";

type Props = {
  listings: HubLandingListing[];
};

export function HubLandingPage({ listings }: Props) {
  const featured = pickHubHeroListings(listings);

  return (
    <LandingLangProvider>
      <div className="hub-home">
        <a className="hh-skip" href="#main-content">
          <Bi en="Skip to content" sw="Ruka hadi maudhui" />
        </a>
        <HubHeader />
        <main id="main-content">
          <HubHero featured={featured} />
          <HubCategories />
          <HubNeighbourhoods />
          <HubTrust />
          <HubExplore listings={listings} />
          <HubCta />
        </main>
        <HubFooter />
      </div>
    </LandingLangProvider>
  );
}
