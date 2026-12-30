import type { Metadata } from "next";
import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductDetailShellLoading } from "@/components/app/loading/LoadingUi";
import { ProductDetailShell } from "@/components/app/ProductDetailShell";
import { getPublicListingById } from "@/lib/server/catalog";
import { itemById } from "@/lib/nakuru/data/items";
import { demoRelatedListings } from "@/lib/nakuru/demo-related";
import { isLiveCatalogEnabled } from "@/lib/nakuru/catalog-live";
import {
  listingFromDemo,
  type ApiListing,
} from "@/lib/nakuru/listings-map";
import { loadRelatedListings } from "@/lib/server/load-related-listings";
import type { RelatedListings } from "@/lib/nakuru/related-listings";
import {
  absoluteUrl,
  jsonLdString,
  ORGANIZATION_ID,
  SITE_NAME,
} from "@/lib/seo/site";
import { cleanDescription } from "@/lib/nakuru/clean-description";
import { ListingHeroHints } from "@/components/app/product/ListingHeroHints";

type PageProps = { params: Promise<{ id: string }> };

function listingImages(row: ApiListing): string[] {
  return [row.imageUrl, ...(row.galleryUrls ?? [])].filter(
    (u): u is string => !!u,
  );
}

function listingArea(row: ApiListing): string | undefined {
  return row.attributes?.location;
}

const emptyRelated = (): RelatedListings => ({ fromSeller: [], similar: [] });

const loadRelated = cache(
  async (listing: ApiListing | null): Promise<RelatedListings> => {
    if (!listing) return emptyRelated();
    if (!isLiveCatalogEnabled()) return demoRelatedListings(listing);
    try {
      return await loadRelatedListings(listing);
    } catch {
      return emptyRelated();
    }
  },
);

const loadListing = cache(async (id: string): Promise<ApiListing | null> => {
  if (!isLiveCatalogEnabled()) {
    const demo = itemById(id);
    return demo ? listingFromDemo(demo) : null;
  }
  try {
    return (await getPublicListingById(id)) ?? null;
  } catch {
    return null;
  }
});

function place(area: string | undefined): string {
  const a = area?.trim();
  if (!a) return "Nakuru";
  return /nakuru/i.test(a) ? a : `${a}, Nakuru`;
}

function seoTitle(l: ApiListing): string {
  const price = l.price > 0 ? ` – KSh ${l.price.toLocaleString("en-KE")}` : "";
  return `${l.title}${price} in ${place(listingArea(l))}`;
}

function seoDescription(l: ApiListing): string {
  const desc = l.description?.trim() || `${l.title} on NakuruHub`;
  const cleaned = cleanDescription(desc);
  const body = cleaned.paragraphs[0] || cleaned.bullets.join(", ") || l.title;
  const label = l.categoryLabel || l.category;
  const text = `${body} ${label} in ${place(listingArea(l))}, Kenya on NakuruHub.`;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

function listingJsonLd(id: string, l: ApiListing) {
  const url = absoluteUrl(`/app/p/${encodeURIComponent(id)}`);
  const seller = l.vendor
    ? {
        "@type": "Organization",
        name: l.vendor,
        ...(l.vendorId ? { url: absoluteUrl(`/v/${l.vendorId}`) } : {}),
      }
    : { "@id": ORGANIZATION_ID };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#listing`,
        name: l.title,
        description: l.description?.trim() || `${l.title} on NakuruHub`,
        url,
        category: l.categoryLabel || l.category,
        ...(listingImages(l).length
          ? { image: listingImages(l).map(absoluteUrl) }
          : {}),
        ...(l.price > 0
          ? {
              offers: {
                "@type": "Offer",
                url,
                price: l.price,
                priceCurrency: "KES",
                availability: "https://schema.org/InStock",
                ...(l.listingMode === "shop"
                  ? { itemCondition: "https://schema.org/NewCondition" }
                  : {}),
                seller,
                areaServed: {
                  "@type": "Place",
                  name: `${place(listingArea(l))}, Kenya`,
                },
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Nakuru", item: absoluteUrl("/nakuru") },
          {
            "@type": "ListItem",
            position: 3,
            name: l.categoryLabel || l.category,
            item: absoluteUrl(`/nakuru/${l.category}`),
          },
          { "@type": "ListItem", position: 4, name: l.title, item: url },
        ],
      },
    ],
  };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const listing = await loadListing(id);
  if (!listing) {
    return { title: "Listing not found", robots: { index: false, follow: true } };
  }

  const path = `/app/p/${encodeURIComponent(id)}`;
  const title = seoTitle(listing);
  const description = seoDescription(listing);
  const images = listingImages(listing).slice(0, 1).map(absoluteUrl);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_KE",
      ...(images.length ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images.length ? { images } : {}),
    },
  };
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProductDetailShellLoading />}>
      <ProductDetailLoaded params={params} />
    </Suspense>
  );
}

async function ProductDetailLoaded({ params }: PageProps) {
  const { id } = await params;
  const listing = await loadListing(id);
  if (isLiveCatalogEnabled() && !listing) notFound();
  const related = await loadRelated(listing);
  return (
    <>
      {listing && (
        <>
          <ListingHeroHints src={listingImages(listing)[0]} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLdString(listingJsonLd(id, listing)),
            }}
          />
        </>
      )}
      <ProductDetailShell
        productId={id}
        initialListing={listing}
        related={related}
      />
    </>
  );
}
