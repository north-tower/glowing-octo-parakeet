import { describe, expect, it } from "vitest";
import {
  pickSimilarListings,
  relatedListingsPath,
  shouldFetchRelated,
  type RelatedListings,
} from "./related-listings";
import type { ApiListing } from "@/lib/nakuru/listings-map";

function row(
  id: string,
  category: string,
): ApiListing {
  return { id, category } as ApiListing;
}

describe("relatedListingsPath", () => {
  it("builds a vendor query with exclude and limit 6", () => {
    expect(
      relatedListingsPath({
        vendorId: "v1",
        excludeId: "p1",
      }),
    ).toBe("/api/listings?vendor=v1&exclude=p1&limit=6");
  });

  it("builds a category query without pulling the full catalog", () => {
    expect(
      relatedListingsPath({
        category: "shop",
        excludeId: "p1",
      }),
    ).toBe("/api/listings?category=shop&exclude=p1&limit=6");
  });
});

describe("shouldFetchRelated", () => {
  it("skips client fetches when the server already passed related rows", () => {
    expect(shouldFetchRelated({ fromSeller: [], similar: [] })).toBe(false);
    expect(
      shouldFetchRelated({
        fromSeller: [{ id: "a" } as RelatedListings["fromSeller"][number]],
        similar: [],
      }),
    ).toBe(false);
  });

  it("fetches only when there is no server payload", () => {
    expect(shouldFetchRelated(undefined)).toBe(true);
  });
});

describe("pickSimilarListings", () => {
  it("keeps the same category, drops the current listing and duplicate ids", () => {
    const current = row("p1", "houses-for-rent");
    const similar = [
      row("p1", "houses-for-rent"),
      row("p2", "land-for-sale"),
      row("p3", "houses-for-rent"),
      row("p3", "houses-for-rent"),
      row("p4", "houses-for-rent"),
    ];
    expect(
      pickSimilarListings(current, similar, [row("p4", "houses-for-rent")]).map(
        (x) => x.id,
      ),
    ).toEqual(["p3"]);
  });
});
