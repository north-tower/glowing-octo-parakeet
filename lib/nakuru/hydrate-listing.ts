import type { ApiListing } from "@/lib/nakuru/listings-map";

export function shouldFetchListingById(
  initial: ApiListing | null | undefined,
): boolean {
  return !initial;
}
