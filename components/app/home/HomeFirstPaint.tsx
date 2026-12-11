import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { BrandLogoMark } from "@/components/app/BrandLogoMark";
import { BrowseStyleTileLink } from "@/components/app/category/browse/BrowseStyleTile";
import { ListingCard } from "@/components/app/listing/ListingCard";
import { IconMapPin, IconSearch } from "@/components/app/icons/LineIcons";
import { presentationForSlug } from "@/lib/nakuru/category-presentation";
import { BRAND_NAME } from "@/lib/nakuru/brand";
import { DEFAULT_AREA } from "@/lib/nakuru/data/zones";
import type { HomeBootstrap } from "@/lib/nakuru/home-bootstrap";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { homeFiltersHref } from "@/lib/nakuru/home-filters";
import { heroSlides } from "@/components/app/home/hero/heroSlides";
import { isOptimizablePhotoUrl } from "@/lib/nakuru/listing-image";
import { listingToCardProps } from "@/lib/nakuru/listing-card-props";
import { toProductCardItem } from "@/lib/nakuru/listings-map";

const LANG = "en" as const;

function FirstHero({ data }: { data: HomeBootstrap }) {
  const promo = data.promotions[0];
  if (promo) {
    const photoSrc = promo.imageUrl?.trim() ?? "";
    const hasPhoto = Boolean(photoSrc);
    const href = `/app/p/${promo.productId}`;
    return (
      <div className="hero-carousel">
        <div className="hero-carousel-track">
          <div
            className="hero-slide sl--hero-vendor hero-slide--waves"
            role="group"
            aria-roledescription="slide"
            aria-label="1 of 1"
          >
            {hasPhoto ? (
              <>
                <Image
                  className="hero-slide-photo"
                  src={photoSrc}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 100vw, (min-width: 1536px) 960px, 72vw"
                  priority
                  unoptimized={!isOptimizablePhotoUrl(photoSrc)}
                />
                <div className="hero-slide-photo-scrim" aria-hidden />
                <div className="hero-slide-scrim" aria-hidden />
              </>
            ) : (
              <div className="hero-slide-pattern" aria-hidden />
            )}
            <div className="hero-slide-inner">
              <div className="hero-slide-copy">
                <p className="hero-slide-kicker">
                  {homeCopy("heroVendorFeatured", LANG)}
                  {promo.verified ? (
                    <>
                      <BadgeCheck size={14} aria-hidden />
                      {homeCopy("heroVendorVerified", LANG)}
                    </>
                  ) : null}
                </p>
                <h2 className="hero-slide-title">{promo.title}</h2>
                <p className="hero-slide-sub">{promo.subtitle}</p>
                <Link href={href} className="hero-slide-cta">
                  <span className="hero-slide-cta-label">
                    {homeCopy("heroVendorCta", LANG)}
                  </span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const slide = heroSlides[0]!;
  const Icon = slide.icon;
  return (
    <div className="hero-carousel">
      <div className="hero-carousel-track">
        <div
          className={`hero-slide ${slide.gradient} hero-slide--${slide.pattern}`}
          role="group"
          aria-roledescription="slide"
          aria-label="1 of 1"
        >
          <div className="hero-slide-pattern" aria-hidden />
          <div className="hero-slide-scrim" aria-hidden />
          <div className="hero-slide-inner">
            <div className="hero-slide-copy">
              <h2 className="hero-slide-title">
                {homeCopy(slide.titleKey, LANG)}
              </h2>
              <p className="hero-slide-sub">
                {homeCopy(slide.subtitleKey, LANG)}
              </p>
              <Link href={slide.cta.href} className="hero-slide-cta">
                <span className="hero-slide-cta-label">
                  {homeCopy(slide.cta.labelKey, LANG)}
                </span>
                <ArrowRight className="size-4 shrink-0" aria-hidden />
              </Link>
            </div>
            <div className="hero-slide-mark" aria-hidden>
              <Icon className="hero-slide-icon" strokeWidth={1.6} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeFirstPaint({ data }: { data: HomeBootstrap }) {
  const listings = data.listings.map(toProductCardItem);
  const fresh = listings.slice(0, 10);
  const freshTitle = homeCopy("freshInZone", LANG).replace(
    "{zone}",
    DEFAULT_AREA,
  );
  const roots = data.categories
    .filter((r) => (r.depth ?? 0) === 0 && r.kind === "official")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 10);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#v">
        {homeCopy("skipToContent", LANG)}
      </a>
      <header id="hd" className="t-home">
        <div className="app-hd-band">
          <div className="app-container app-hd-bar">
            <div className="app-hd-mobile-block">
              <div className="row sp hd-top">
                <span className="logo">
                  <BrandLogoMark size={36} priority />
                  <span className="logo-stack">
                    <span className="logo-text">{BRAND_NAME}</span>
                  </span>
                </span>
                <span className="zone-pill">
                  <IconMapPin size={18} />
                  <span className="zone-pill-text">
                    <span className="zone-pill-prefix">
                      {homeCopy("deliverTo", LANG)}
                    </span>
                    <span className="zone-pill-name">{DEFAULT_AREA}</span>
                  </span>
                </span>
              </div>
              <form className="search" action="/app" method="get">
                <span className="search-ico" aria-hidden>
                  <IconSearch size={22} />
                </span>
                <input
                  id="q-ssr"
                  type="search"
                  name="q"
                  placeholder={homeCopy("searchPlaceholder", LANG)}
                  autoComplete="off"
                />
                <button type="submit" className="sr-only">
                  {homeCopy("searchSubmit", LANG)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>
      <main id="v">
        <h1 className="sr-only">{homeCopy("homePageTitle", LANG)}</h1>
        <div className="home-flow">
          <div className="home-hero-section">
            <FirstHero data={data} />
          </div>
          {roots.length ? (
            <section className="cat-tiles">
              <div className="home-section-hd">
                <div className="home-section-hd-copy">
                  <h2 className="home-section-title home-section-title--listing">
                    {homeCopy("browseCategories", LANG)}
                  </h2>
                </div>
                <Link
                  href="/app?tab=cat"
                  className="home-see-all inline-flex items-center gap-1"
                >
                  {homeCopy("seeAll", LANG)}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
              <div className="cat-tiles-scroll" role="list">
                {roots.map((row) => {
                  const visual = presentationForSlug(row.slug);
                  return (
                    <div key={row.slug} className="cat-tiles-item" role="listitem">
                      <BrowseStyleTileLink
                        href={homeFiltersHref({ cat: row.slug })}
                        tint={visual.tint}
                        image={visual.image}
                        label={row.label}
                        presentationSlug={row.slug}
                        variant="compact"
                      />
                    </div>
                  );
                })}
                <div className="cat-tiles-item" role="listitem">
                  <BrowseStyleTileLink
                    href="/app?tab=cat"
                    tint="stone"
                    label={homeCopy("allCategoriesTile", LANG)}
                  />
                </div>
              </div>
            </section>
          ) : null}
          {fresh.length ? (
            <div className="home-block">
              <div className="home-section-hd">
                <div className="home-section-hd-copy">
                  <h2 className="home-section-title home-section-title--listing">
                    {freshTitle}
                  </h2>
                </div>
              </div>
              <div
                className="listing-row-root lc-rail-wrap"
                role="region"
                aria-label={freshTitle}
              >
                <div className="lc-rail">
                  {fresh.map((item, i) => (
                    <div key={String(item.id)} className="lc-rail-slot">
                      <ListingCard
                        {...listingToCardProps(item, LANG, DEFAULT_AREA)}
                        lang={LANG}
                        variant="rail"
                        priorityImage={i < 1}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
