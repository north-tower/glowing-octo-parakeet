import { describe, expect, it } from "vitest";
import { PUBLIC_CATALOG_CACHE } from "./http-cache";
import { listingByIdCacheControl } from "./listing-by-id-cache";

describe("listingByIdCacheControl", () => {
  it("uses the same s-maxage + SWR policy as the list APIs", () => {
    expect(listingByIdCacheControl()).toBe(PUBLIC_CATALOG_CACHE);
    expect(listingByIdCacheControl()).toMatch(/s-maxage=/);
    expect(listingByIdCacheControl()).toMatch(/stale-while-revalidate=/);
  });
});
