const RELATED_LIMIT = 6;

export function relatedListingsPath(opts: {
  vendorId?: string;
  category?: string;
  excludeId: string;
  limit?: number;
}): string {
  const params = new URLSearchParams();
  if (opts.vendorId) params.set("vendor", opts.vendorId);
  if (opts.category) params.set("category", opts.category);
  params.set("exclude", opts.excludeId);
  params.set("limit", String(opts.limit ?? RELATED_LIMIT));
  return `/api/listings?${params.toString()}`;
}
