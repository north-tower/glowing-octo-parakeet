import { preconnect, preload } from "react-dom";
import {
  listingHeroPreloadHref,
  listingImageOrigin,
} from "@/lib/nakuru/listing-hero-hints";

type Props = {
  src: string | null | undefined;
};

/** Early hints so LCP is not blocked on discovering the hero in the body. */
export function ListingHeroHints({ src }: Props) {
  const origin = listingImageOrigin(src);
  if (origin) {
    preconnect(origin, { crossOrigin: "anonymous" });
  }
  const href = listingHeroPreloadHref(src);
  if (href) {
    preload(href, { as: "image", fetchPriority: "high" });
  }
  return null;
}
