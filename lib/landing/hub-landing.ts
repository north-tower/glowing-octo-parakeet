import { OFFICIAL_CATEGORY_SEED } from "@/lib/nakuru/data/official-category-seed";
import { formatListingPriceParts } from "@/lib/nakuru/format-listing-price";
import type { LandingLang } from "@/lib/nakuru/i18n";
import { listingToCardProps } from "@/lib/nakuru/listing-card-props";
import type { ListingCardProps } from "@/lib/nakuru/listing-card-types";
import { isPlaceholderImage } from "@/lib/nakuru/listing-image";
import { toProductCardItem, type ApiListing } from "@/lib/nakuru/listings-map";

export type HubBucket =
  | "property"
  | "vehicles"
  | "shopping"
  | "services"
  | "jobs"
  | "events"
  | "stays"
  | "food";

export type HubLandingListing = {
  id: string;
  href: string;
  title: string;
  priceLabel: string;
  location: string;
  seller: string;
  categoryLabel: string;
  bucket: HubBucket;
  imageUrl: string | null;
  createdAt: string | null;
  card: ListingCardProps;
  /** Swahili price affixes; the rest of `card` is language-neutral. */
  cardPriceSw: Pick<ListingCardProps, "pricePrefix" | "priceSuffix">;
};

export function hubListingCardProps(
  listing: HubLandingListing,
  lang: LandingLang,
): ListingCardProps {
  return lang === "sw"
    ? { ...listing.card, ...listing.cardPriceSw }
    : listing.card;
}

const BY_SLUG = new Map(
  OFFICIAL_CATEGORY_SEED.map((row) => [row.slug, row] as const),
);

const SERVICE_ROOTS = new Set([
  "services",
  "repair-and-construction",
  "taxi",
  "rider",
]);

export function rootCategorySlug(slug: string): string {
  let current = BY_SLUG.get(slug);
  if (!current) return slug;
  while (current.parentSlug) {
    const parent = BY_SLUG.get(current.parentSlug);
    if (!parent) break;
    current = parent;
  }
  return current.slug;
}

export function hubBucketForCategory(slug: string): HubBucket {
  const root = rootCategorySlug(slug);
  if (root === "real-estate") return "property";
  if (root === "vehicles") return "vehicles";
  if (root === "stays") return "stays";
  if (root === "jobs" || root === "seeking-work-cvs") return "jobs";
  if (root === "agriculture-and-foodstuff") return "food";
  if (root === "hobbies-art-sport") return "events";
  if (SERVICE_ROOTS.has(root)) return "services";
  return "shopping";
}

export function toHubLandingListing(row: ApiListing): HubLandingListing {
  const item = toProductCardItem(row);
  const price = formatListingPriceParts(item, "en");
  const priceSw = formatListingPriceParts(item, "sw");
  const imageUrl = row.imageUrl || row.galleryUrls?.[0] || null;
  const card = {
    ...listingToCardProps(item, "en"),
    imageUrl: imageUrl ?? undefined,
  };
  return {
    id: String(row.id),
    href: card.href,
    title: row.title,
    priceLabel: price.label,
    location: card.location,
    seller: row.vendor,
    categoryLabel: row.categoryLabel?.trim() || item.categoryLabel || "Listing",
    bucket: hubBucketForCategory(row.category),
    imageUrl,
    createdAt: row.createdAt ?? null,
    card,
    cardPriceSw: { pricePrefix: priceSw.prefix, priceSuffix: priceSw.suffix },
  };
}

export const HUB_FILTERS: { id: "all" | HubBucket; en: string; sw: string }[] = [
  { id: "all", en: "All finds", sw: "Yote" },
  { id: "property", en: "Property", sw: "Mali" },
  { id: "vehicles", en: "Vehicles", sw: "Magari" },
  { id: "shopping", en: "Shopping", sw: "Ununuzi" },
  { id: "services", en: "Services", sw: "Huduma" },
  { id: "jobs", en: "Jobs", sw: "Kazi" },
  { id: "events", en: "Events", sw: "Matukio" },
  { id: "stays", en: "Stays", sw: "Malazi" },
  { id: "food", en: "Food", sw: "Chakula" },
];

const HUB_BUCKET_ORDER: HubBucket[] = [
  "property",
  "vehicles",
  "services",
  "shopping",
  "food",
  "stays",
  "jobs",
  "events",
];

const JUNK_TITLE = /^(lcd|test|asdf|mikiv\d+)$/i;

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function hasLandingPhoto(imageUrl: string | null | undefined): boolean {
  const src = imageUrl?.trim();
  return Boolean(src) && !isPlaceholderImage(src);
}

export function isLandingReadyListing(row: HubLandingListing): boolean {
  const title = row.title.trim();
  if (!hasLandingPhoto(row.imageUrl)) return false;
  if (title.length < 8) return false;
  if (JUNK_TITLE.test(title)) return false;
  if (normalizeKey(title) === normalizeKey(row.seller)) return false;
  return true;
}

function diversifyByBucket(rows: HubLandingListing[]): HubLandingListing[] {
  const groups = new Map<HubBucket, HubLandingListing[]>();
  for (const bucket of HUB_BUCKET_ORDER) groups.set(bucket, []);
  for (const row of rows) {
    groups.get(row.bucket)?.push(row);
  }
  const mixed: HubLandingListing[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const bucket of HUB_BUCKET_ORDER) {
      const next = groups.get(bucket)?.shift();
      if (!next) continue;
      mixed.push(next);
      added = true;
    }
  }
  return mixed;
}

/** Homepage grid: photo listings with a usable title, no near-duplicates. */
export function curateHubLandingListings(
  rows: HubLandingListing[],
  limit = 12,
): HubLandingListing[] {
  const seen = new Set<string>();
  const ready: HubLandingListing[] = [];
  for (const row of rows) {
    if (!isLandingReadyListing(row)) continue;
    const key = `${normalizeKey(row.seller)}::${normalizeKey(row.title)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    ready.push(row);
  }
  return diversifyByBucket(ready).slice(0, limit);
}

const HERO_BUCKET_ORDER: HubBucket[] = [
  "vehicles",
  "services",
  "property",
  "food",
  "shopping",
  "stays",
  "jobs",
  "events",
];

export function pickHubHeroListings(
  rows: HubLandingListing[],
  count = 3,
): HubLandingListing[] {
  const picked: HubLandingListing[] = [];
  const used = new Set<string>();
  for (const bucket of HERO_BUCKET_ORDER) {
    const row = rows.find(
      (item) => item.bucket === bucket && item.imageUrl && !used.has(item.id),
    );
    if (!row) continue;
    picked.push(row);
    used.add(row.id);
    if (picked.length === count) return picked;
  }
  for (const row of rows) {
    if (!row.imageUrl || used.has(row.id)) continue;
    picked.push(row);
    used.add(row.id);
    if (picked.length === count) break;
  }
  return picked;
}

export function hubCardBadge(listing: HubLandingListing): {
  en: string;
  sw: string;
} {
  const label = listing.categoryLabel.trim();
  if (listing.bucket === "property") {
    if (/rent/i.test(label)) return { en: "Rent", sw: "Pango" };
    if (/sale|plot|land/i.test(label)) return { en: "Sale", sw: "Uuzaji" };
  }
  if (label.length <= 14) {
    const filter = HUB_FILTERS.find((item) => item.en === label);
    return { en: label, sw: filter?.sw ?? label };
  }
  const bucket = HUB_FILTERS.find((item) => item.id === listing.bucket);
  return {
    en: bucket?.en ?? label,
    sw: bucket?.sw ?? label,
  };
}
