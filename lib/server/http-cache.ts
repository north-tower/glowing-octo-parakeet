/** Browser keeps a short copy; CDN/proxy may reuse longer with SWR. */
export const PUBLIC_CATALOG_CACHE =
  "public, max-age=15, s-maxage=60, stale-while-revalidate=300";
