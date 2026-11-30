import {
  LOCATION_TOWNS,
  NAKURU_ESTATES,
} from "@/lib/nakuru/data/locations";
import { normalizeLocation, seoSlugFor } from "@/lib/nakuru/locations";

export type SeoArea = {
  slug: string;
  name: string;
  /** Short, factual intro shown on the area page. */
  blurb: string;
  matches: RegExp;
};

const EDITORIAL: Record<string, { blurb: string; matches: RegExp }> = {
  "town-cbd": {
    blurb:
      "Nakuru's central business district — shops, offices, and services within walking distance of the main matatu stages.",
    matches: /\b(town|cbd)\b/i,
  },
  milimani: {
    blurb:
      "Milimani is a quiet, leafy residential area close to Nakuru town, popular for family homes and rentals.",
    matches: /\bmilimani\b/i,
  },
  "section-58": {
    blurb:
      "Section 58 is an established residential estate just outside Nakuru town, with homes, rentals, and local businesses.",
    matches: /\bsection\s*58\b/i,
  },
  lanet: {
    blurb:
      "Lanet sits along the Nakuru–Nairobi highway and is one of Nakuru's fastest-growing areas for homes, plots, and services.",
    matches: /\blanet\b/i,
  },
  "free-area": {
    blurb:
      "Free Area is a busy residential and trading area east of Nakuru town along the Nakuru–Nairobi road.",
    matches: /\bfree\s*area\b/i,
  },
};

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*");
}

function matchesFor(name: string, aliases?: string[]): RegExp {
  const parts = [name, ...(aliases ?? [])].map(escapeRe);
  return new RegExp(`\\b(?:${parts.join("|")})\\b`, "i");
}

function neighbourhoodBlurb(name: string): string {
  return `${name} is a neighbourhood in Nakuru listed on NakuruHub.`;
}

function townBlurb(name: string): string {
  return `${name} is a town near Nakuru listed on NakuruHub.`;
}

function areaFrom(
  name: string,
  blurb: string,
  aliases?: string[],
): SeoArea {
  const slug = seoSlugFor(name);
  const editorial = EDITORIAL[slug];
  return {
    slug,
    name,
    blurb: editorial?.blurb ?? blurb,
    matches: editorial?.matches ?? matchesFor(name, aliases),
  };
}

export const SEO_AREAS: SeoArea[] = [
  ...NAKURU_ESTATES.map((e) =>
    areaFrom(e.name, neighbourhoodBlurb(e.name), e.aliases),
  ),
  ...LOCATION_TOWNS.filter((t) => t.id !== "nakuru" && t.id !== "outside").map(
    (t) => areaFrom(t.name, townBlurb(t.name)),
  ),
];

export function areaBySlug(slug: string): SeoArea | undefined {
  return SEO_AREAS.find((a) => a.slug === slug);
}

export function areaForLocation(
  location: string | null | undefined,
): SeoArea | undefined {
  if (!location) return undefined;
  const canonical = normalizeLocation(location);
  if (!canonical) return undefined;
  const slug = seoSlugFor(canonical);
  if (slug.startsWith("outside")) return undefined;
  return areaBySlug(slug);
}
