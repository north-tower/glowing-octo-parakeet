export const PUBLIC_LISTING_LIMIT = 200;
export const HOME_LISTING_LIMIT = 48;

export function clampListingLimit(
  raw: number | undefined,
  fallback = PUBLIC_LISTING_LIMIT,
): number {
  if (raw == null || !Number.isFinite(raw)) return fallback;
  return Math.min(PUBLIC_LISTING_LIMIT, Math.max(1, Math.trunc(raw)));
}
