import { describe, expect, it } from "vitest";
import type { DirListing } from "./directory";
import { dirListingToCardProps } from "./directory-card";

const row: DirListing = {
  id: "d1",
  title: "Two bedroom house",
  price: 20000,
  categorySlug: "houses-apartments-for-rent",
  categoryLabel: "Houses for rent",
  mode: "property",
  location: "Milimani",
  areaSlug: null,
  image: null,
  vendor: "Lake Homes",
  vendorId: "v1",
  verified: true,
  rent: true,
};

describe("dirListingToCardProps", () => {
  it("maps directory data onto the shared card", () => {
    expect(dirListingToCardProps(row)).toMatchObject({
      href: "/app/p/d1",
      price: 20000,
      priceSuffix: "/ month",
      location: "Milimani",
      seller: "Lake Homes",
      sellerVerified: true,
    });
  });

  it("adds From for services", () => {
    const card = dirListingToCardProps({
      ...row,
      categorySlug: "plumbing",
      mode: "services",
      rent: false,
    });
    expect(card.pricePrefix).toBe("From");
    expect(card.priceSuffix).toBeNull();
  });

  it("keeps Ask for price and tolerates missing fields", () => {
    const card = dirListingToCardProps({
      ...row,
      price: 0,
      location: null,
      vendor: null,
      verified: false,
    });
    expect(card.priceText).toBe("Ask for price");
    expect(card.location).toBe("");
    expect(card.seller).toBe("");
    expect(card.sellerVerified).toBe(false);
  });
});
