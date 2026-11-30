import { describe, expect, it } from "vitest";
import { shouldFetchListingById } from "./hydrate-listing";

describe("shouldFetchListingById", () => {
  it("skips the by-id fetch when the server already passed the row", () => {
    expect(
      shouldFetchListingById({
        id: "p1",
        category: "shop",
        title: "Jacket",
        emoji: "shirt",
        price: 100,
        vendor: "Shop",
        verified: true,
      }),
    ).toBe(false);
  });

  it("fetches when there is no server payload", () => {
    expect(shouldFetchListingById(undefined)).toBe(true);
    expect(shouldFetchListingById(null)).toBe(true);
  });
});
