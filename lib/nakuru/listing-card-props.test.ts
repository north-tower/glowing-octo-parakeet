import { describe, expect, it } from "vitest";
import { listingToCardProps } from "./listing-card-props";
import { productImageSizes } from "./listing-image";
import type { Listing } from "./types";

const item: Listing = {
  id: "abc",
  c: "shop",
  e: "shirt",
  t: "Denim jacket",
  s: "Mama",
  vn: "Mama Fashions",
  p: 2500,
  v: 0,
};

describe("listingToCardProps", () => {
  it("maps the core card fields", () => {
    const card = listingToCardProps(
      { ...item, img: "/a.jpg", attrs: { location: "Milimani" } },
      "en",
    );
    expect(card).toMatchObject({
      href: "/app/p/abc",
      title: "Denim jacket",
      price: 2500,
      imageUrl: "/a.jpg",
      location: "Milimani",
      seller: "Mama Fashions",
    });
  });

  it("leaves area and image empty when the data has none", () => {
    const card = listingToCardProps(item, "en");
    expect(card.location).toBe("");
    expect(card.imageUrl).toBeUndefined();
  });

  it("marks verified only from the seller flag", () => {
    expect(listingToCardProps({ ...item, v: 1 }, "en").sellerVerified).toBe(true);
    expect(
      listingToCardProps({ ...item, attrs: { badge: "Verified" } }, "en")
        .sellerVerified,
    ).toBe(false);
  });

  it("keeps From pricing for services only", () => {
    expect(listingToCardProps(item, "en").pricePrefix).toBeNull();
    expect(
      listingToCardProps({ ...item, c: "services" }, "en").pricePrefix,
    ).toBe("From");
  });

  it("sizes images for the shared column scale", () => {
    const sizes = productImageSizes("grid");
    expect(productImageSizes("rail")).toBe(sizes);
    expect(sizes).toContain("(min-width: 1024px) calc(25vw");
    expect(sizes).toContain("(min-width: 768px) calc(33.33vw");
    expect(sizes).toContain("(min-width: 340px) calc(50vw");
    expect(sizes.endsWith("calc(100vw - 32px)")).toBe(true);
  });
});
