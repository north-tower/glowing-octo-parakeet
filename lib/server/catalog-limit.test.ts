import { describe, expect, it } from "vitest";
import {
  clampListingLimit,
  PUBLIC_LISTING_LIMIT,
} from "@/lib/server/listing-limit";

describe("clampListingLimit", () => {
  it("defaults to the public cap", () => {
    expect(clampListingLimit(undefined)).toBe(PUBLIC_LISTING_LIMIT);
  });

  it("clamps above the cap and below 1", () => {
    expect(clampListingLimit(500)).toBe(PUBLIC_LISTING_LIMIT);
    expect(clampListingLimit(0)).toBe(1);
    expect(clampListingLimit(12.9)).toBe(12);
  });
});
