import { describe, expect, it } from "vitest";
import { parsePublicListingsSearchParams } from "./public-listings-query";

describe("parsePublicListingsSearchParams", () => {
  it("reads vendor, category, exclude, and a small related limit", () => {
    const url = new URL(
      "http://x/api/listings?vendor=11111111-1111-4111-8111-111111111111&category=shop&exclude=22222222-2222-4222-8222-222222222222&limit=6",
    );
    expect(parsePublicListingsSearchParams(url)).toEqual({
      category: "shop",
      vendorId: "11111111-1111-4111-8111-111111111111",
      excludeId: "22222222-2222-4222-8222-222222222222",
      limit: 6,
      invalidVendor: false,
    });
  });

  it("treats a non-uuid vendor as invalid so the API does not dump the catalog", () => {
    const url = new URL("http://x/api/listings?vendor=not-a-uuid&limit=6");
    expect(parsePublicListingsSearchParams(url).invalidVendor).toBe(true);
    expect(parsePublicListingsSearchParams(url).vendorId).toBeNull();
  });

  it("ignores a non-uuid exclude id", () => {
    const url = new URL("http://x/api/listings?exclude=nope");
    expect(parsePublicListingsSearchParams(url).excludeId).toBeNull();
  });
});
