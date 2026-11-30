import { isOptimizablePhotoUrl } from "@/lib/nakuru/listing-image";

const HERO_PRELOAD_WIDTH = 1080;
const HERO_PRELOAD_QUALITY = 75;

export function listingImageOrigin(
  src: string | null | undefined,
): string | null {
  if (!src || src.startsWith("data:") || src.endsWith(".svg")) return null;
  if (src.startsWith("/")) return null;
  try {
    const url = new URL(src);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function listingHeroPreloadHref(
  src: string | null | undefined,
): string | null {
  if (!src || !isOptimizablePhotoUrl(src)) return null;
  if (src.startsWith("/")) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${HERO_PRELOAD_WIDTH}&q=${HERO_PRELOAD_QUALITY}`;
}
