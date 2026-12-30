"use client";

import { ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Bi } from "@/components/landing/Bi";
import { useLandingLang } from "@/components/landing/LandingLangContext";
import { ListingCard } from "@/components/app/listing/ListingCard";
import { ListingGrid } from "@/components/app/listing/ListingGrid";
import { HubScrollReveal } from "@/components/landing/hub/HubScrollReveal";
import {
  HUB_FILTERS,
  hubListingCardProps,
  type HubBucket,
  type HubLandingListing,
} from "@/lib/landing/hub-landing";
import {
  readSavedListingIds,
  SAVED_LISTINGS_EVENT,
} from "@/lib/nakuru/saved-listings";

type Props = {
  listings: HubLandingListing[];
};

type SortKey = "recommended" | "newest";

export function HubExplore({ listings }: Props) {
  const { lang } = useLandingLang();
  const [filter, setFilter] = useState<"all" | HubBucket>("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("recommended");
  const savedKey = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(SAVED_LISTINGS_EVENT, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(SAVED_LISTINGS_EVENT, onStoreChange);
      };
    },
    () => readSavedListingIds().join(","),
    () => "",
  );

  const visible = useMemo(() => {
    let rows = listings;
    if (filter !== "all") {
      rows = rows.filter((row) => row.bucket === filter);
    }
    if (savedOnly) {
      const saved = new Set(savedKey ? savedKey.split(",") : []);
      rows = rows.filter((row) => saved.has(row.id));
    }
    if (sort === "newest") {
      rows = [...rows].sort((a, b) => {
        const aTime = a.createdAt ? Date.parse(a.createdAt) : 0;
        const bTime = b.createdAt ? Date.parse(b.createdAt) : 0;
        return bTime - aTime;
      });
    }
    return rows.slice(0, 12);
  }, [filter, listings, savedKey, savedOnly, sort]);

  return (
    <section className="hh-explore" id="explore" aria-labelledby="hh-explore-title">
      <div className="hh-wrap">
        <div className="hh-section-head">
          <div>
            <p className="hh-kicker">
              <Bi en="Something for you" sw="Kitu kwa ajili yako" />
            </p>
            <h2 id="hh-explore-title">
              <Bi en="Explore what's out there" sw="Gundua kilichopo" />
            </h2>
            <p className="hh-section-lead">
              <Bi
                en="Fresh finds, great opportunities, right around the corner."
                sw="Vitu vipya, fursa nzuri, karibu nawe."
              />
            </p>
          </div>
          <div className="hh-explore-tools">
            <button
              type="button"
              className={savedOnly ? "hh-tool is-on" : "hh-tool"}
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((value) => !value)}
            >
              <Heart size={15} strokeWidth={1.75} aria-hidden />
              <Bi en="Saved" sw="Vilivyohifadhiwa" />
            </button>
            <label className="hh-sort">
              <span className="visually-hidden">
                <Bi en="Sort listings" sw="Panga matangazo" />
              </span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
        </div>
        <div className="hh-filters" role="tablist" aria-label="Listing categories">
          {HUB_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={filter === item.id ? "hh-filter is-on" : "hh-filter"}
              onClick={() => setFilter(item.id)}
            >
              <Bi en={item.en} sw={item.sw} />
            </button>
          ))}
        </div>
        {visible.length ? (
          <ListingGrid as="ul" className="hh-explore-grid">
            {visible.map((listing, index) => (
              <li key={listing.id}>
                <HubScrollReveal>
                  <ListingCard
                    {...hubListingCardProps(listing, lang)}
                    lang={lang}
                    priorityImage={index < 4}
                  />
                </HubScrollReveal>
              </li>
            ))}
          </ListingGrid>
        ) : (
          <div className="hh-empty">
            <p>
              <Bi
                en="No listings match this view yet."
                sw="Hakuna matangazo yanayolingana bado."
              />
            </p>
            <Link className="hh-btn hh-btn-dark" href="/app?start=vendor">
              <Bi en="Post a listing" sw="Weka tangazo" />
            </Link>
          </div>
        )}
        <div className="hh-explore-foot">
          <p>
            <Bi
              en={`Showing ${visible.length} of ${listings.length} listings`}
              sw={`Inaonyesha ${visible.length} kati ya ${listings.length}`}
            />
          </p>
          <Link className="hh-text-cta" href="/app">
            <Bi en="Explore all listings" sw="Gundua matangazo yote" />
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
