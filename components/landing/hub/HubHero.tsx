"use client";

import { ArrowRight, MapPin, Search } from "lucide-react";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Bi } from "@/components/landing/Bi";
import { useLandingLang } from "@/components/landing/LandingLangContext";
import type { HubLandingListing } from "@/lib/landing/hub-landing";
import { isOptimizablePhotoUrl } from "@/lib/nakuru/listing-image";
import { NAKURU_ESTATES } from "@/lib/nakuru/data/locations";

type Props = {
  featured: HubLandingListing[];
};

export function HubHero({ featured }: Props) {
  const router = useRouter();
  const { t } = useLandingLang();
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("all");
  const photos = featured
    .filter((row): row is HubLandingListing & { imageUrl: string } =>
      Boolean(row.imageUrl),
    )
    .slice(0, 3);

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    const query = [q.trim(), location !== "all" ? location : ""]
      .filter(Boolean)
      .join(" ");
    if (query) params.set("q", query);
    const qs = params.toString();
    router.push(qs ? `/app?${qs}` : "/app");
  };

  return (
    <section className="hh-hero" aria-labelledby="hh-hero-title">
      {photos.length ? (
        <div
          className="hh-hero-mosaic"
          data-count={photos.length}
          aria-hidden={photos.length > 1}
        >
          {photos.map((listing, index) => (
            <div
              key={listing.id}
              className={
                index === 0 ? "hh-hero-mosaic-main" : "hh-hero-mosaic-side"
              }
            >
              <Image
                className="hh-hero-photo"
                src={listing.imageUrl}
                alt={index === 0 ? listing.title : ""}
                fill
                preload={index === 0}
                sizes={
                  index === 0
                    ? "(max-width: 720px) 100vw, 60vw"
                    : "(max-width: 720px) 1vw, 40vw"
                }
                unoptimized={!isOptimizablePhotoUrl(listing.imageUrl)}
              />
            </div>
          ))}
        </div>
      ) : (
        <Image
          className="hh-hero-photo"
          src="/images/hero-featured-home.png"
          alt=""
          fill
          preload
          sizes="100vw"
        />
      )}
      <div className="hh-hero-scrim" />
      <div className="hh-wrap hh-hero-inner">
        <h1 id="hh-hero-title">
          <Bi en="Find what you need" sw="Pata unachohitaji" />{" "}
          <span className="hh-hero-accent">
            <Bi en="in Nakuru." sw="Nakuru." />
          </span>
        </h1>
        <p className="hh-hero-lead">
          <Bi
            en="Homes, cars, goods, and local services from sellers nearby."
            sw="Nyumba, magari, bidhaa na huduma kutoka kwa wauzaji wa karibu."
          />
        </p>
        <form
          id="hero-search"
          className="hh-search"
          role="search"
          onSubmit={onSearch}
        >
          <label className="hh-search-field">
            <Search size={18} strokeWidth={1.75} aria-hidden />
            <span className="visually-hidden">
              <Bi en="What are you looking for?" sw="Unatafuta nini?" />
            </span>
            <input
              name="q"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder={t("What are you looking for?", "Unatafuta nini?")}
              autoComplete="off"
            />
          </label>
          <label className="hh-search-loc">
            <MapPin size={16} strokeWidth={1.75} aria-hidden />
            <span className="visually-hidden">
              <Bi en="Location" sw="Mahali" />
            </span>
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              <option value="all">{t("All locations", "Maeneo yote")}</option>
              {NAKURU_ESTATES.map((estate) => (
                <option key={estate.name} value={estate.name}>
                  {estate.name}
                </option>
              ))}
            </select>
          </label>
          <button className="hh-btn hh-btn-gold" type="submit">
            <Bi en="Search" sw="Tafuta" />
            <ArrowRight size={16} strokeWidth={2} aria-hidden />
          </button>
        </form>
      </div>
    </section>
  );
}
