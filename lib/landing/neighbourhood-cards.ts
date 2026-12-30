import { NAKURU_ESTATES } from "@/lib/nakuru/data/locations";

export type NeighbourhoodCard = {
  quote: string;
  name: string;
  title: string;
  href: string;
};

export function neighbourhoodListingHref(name: string) {
  return `/app?q=${encodeURIComponent(name)}`;
}

export function neighbourhoodMovingCards(): NeighbourhoodCard[] {
  return NAKURU_ESTATES.map((estate) => ({
    name: estate.name,
    quote: estate.name,
    title: "Nakuru",
    href: neighbourhoodListingHref(estate.name),
  }));
}
