import { describe, expect, it } from "vitest";
import { listingIconKey } from "./listing-icon";
import type { Listing } from "@/lib/nakuru/types";

const base: Listing = {
  id: "p1",
  c: "shop",
  e: "grid",
  t: "Jacket",
  s: "Shop",
  p: 100,
  v: 0,
};

describe("listingIconKey", () => {
  it("uses a category icon when the emoji is a known key", () => {
    expect(listingIconKey({ ...base, e: "shirt" })).toBe("shirt");
  });

  it("falls back to the listing category", () => {
    expect(listingIconKey({ ...base, c: "cars", e: "not-an-icon" })).toBe(
      "car",
    );
  });
});
