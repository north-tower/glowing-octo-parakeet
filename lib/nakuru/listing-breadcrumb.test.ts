import { describe, expect, it } from "vitest";
import { listingBreadcrumbCategory } from "./listing-breadcrumb";

describe("listingBreadcrumbCategory", () => {
  it("maps a property subcategory to the home page's Property category", () => {
    expect(
      listingBreadcrumbCategory({
        c: "houses-apartments-for-rent",
        categoryLabel: "Houses & Apartments for Rent",
      }),
    ).toEqual({
      en: "Property",
      sw: "Mali",
      href: "/app?tab=cat&side=real-estate",
    });
  });

  it("uses the listing's own top-level category", () => {
    expect(listingBreadcrumbCategory({ c: "cars" }).en).toBe("Vehicles");
    expect(listingBreadcrumbCategory({ c: "mobile-phones" })).toEqual({
      en: "Mobile Phones & Tablets",
      sw: "Mobile Phones & Tablets",
      href: "/app?tab=cat&side=mobile-phones-tablets",
    });
    expect(listingBreadcrumbCategory({ c: "services" }).sw).toBe("Huduma");
  });

  it("resolves the legacy property slug", () => {
    expect(listingBreadcrumbCategory({ c: "property" }).href).toBe(
      "/app?tab=cat&side=real-estate",
    );
  });

  it("falls back to the listing category outside the official tree", () => {
    expect(
      listingBreadcrumbCategory({
        c: "phone-and-laptop-repair",
        categoryLabel: "Phone and laptop repair",
      }),
    ).toEqual({
      en: "Phone and laptop repair",
      sw: "Phone and laptop repair",
      href: "/app?tab=cat&cat=phone-and-laptop-repair",
    });
    expect(listingBreadcrumbCategory({ c: "shop" }).en).toBe("Shopping");
  });

  it("links to all categories when the listing has none", () => {
    expect(listingBreadcrumbCategory({ c: "" })).toEqual({
      en: "Marketplace",
      sw: "Soko",
      href: "/app?tab=cat",
    });
  });
});
