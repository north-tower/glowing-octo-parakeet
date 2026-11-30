import { describe, expect, it } from "vitest";
import { shouldFetchVendorRelated } from "./vendor-related";

describe("shouldFetchVendorRelated", () => {
  it("skips the vendor query when there is no vendor id", () => {
    expect(shouldFetchVendorRelated(undefined)).toBe(false);
    expect(shouldFetchVendorRelated("")).toBe(false);
  });

  it("fetches when the listing has a vendor", () => {
    expect(shouldFetchVendorRelated("v1")).toBe(true);
  });
});
