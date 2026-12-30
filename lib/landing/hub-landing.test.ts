import { describe, expect, it } from "vitest";
import {
  curateHubLandingListings,
  hubBucketForCategory,
  pickHubHeroListings,
  hubCardBadge,
  hubListingCardProps,
  isLandingReadyListing,
  rootCategorySlug,
  toHubLandingListing,
  type HubLandingListing,
} from "./hub-landing";

describe("hub landing category mapping", () => {
  it("walks leaf slugs up to the official root", () => {
    expect(rootCategorySlug("houses-apartments-for-rent")).toBe("real-estate");
    expect(rootCategorySlug("cars")).toBe("vehicles");
    expect(rootCategorySlug("meals-and-drinks")).toBe(
      "agriculture-and-foodstuff",
    );
  });

  it("maps roots onto the landing filter buckets", () => {
    expect(hubBucketForCategory("real-estate")).toBe("property");
    expect(hubBucketForCategory("vehicles")).toBe("vehicles");
    expect(hubBucketForCategory("fashion-and-beauty")).toBe("shopping");
    expect(hubBucketForCategory("repair-and-construction")).toBe("services");
    expect(hubBucketForCategory("jobs")).toBe("jobs");
    expect(hubBucketForCategory("hobbies-art-sport")).toBe("events");
    expect(hubBucketForCategory("stays")).toBe("stays");
    expect(hubBucketForCategory("agriculture-and-foodstuff")).toBe("food");
  });

  it("formats a shop listing for the landing grid", () => {
    const card = toHubLandingListing({
      id: "11111111-1111-1111-1111-111111111111",
      category: "furniture",
      categoryLabel: "Furniture",
      listingMode: "shop",
      title: "Oak coffee table",
      emoji: "sofa",
      imageUrl: "/demo/sofa-1x1.svg",
      galleryUrls: [],
      attributes: { location: "Milimani" },
      price: 12500,
      vendor: "Lakeview Home",
      verified: true,
    });
    expect(card.bucket).toBe("shopping");
    expect(card.priceLabel).toBe("KES 12,500");
    expect(card.location).toBe("Milimani");
    expect(card.href).toContain("/app/p/");
    expect(card.card.sellerVerified).toBe(true);
  });

  it("carries card data through and localises the price prefix", () => {
    const row = toHubLandingListing({
      id: "2",
      category: "services",
      listingMode: "services",
      title: "Kitchen sink repair",
      emoji: "wrench",
      imageUrl: "/photos/sink.jpg",
      price: 1500,
      vendor: "Fix It",
      verified: false,
    });
    expect(row.location).toBe("");
    expect(hubListingCardProps(row, "en").pricePrefix).toBe("From");
    expect(hubListingCardProps(row, "sw").pricePrefix).toBe("Kuanzia");
    expect(row.card.sellerVerified).toBe(false);
  });
});

function listing(
  partial: Partial<HubLandingListing> & Pick<HubLandingListing, "id" | "title">,
): HubLandingListing {
  return {
    href: `/app/p/${partial.id}`,
    priceLabel: "KES 1,000",
    location: "Nakuru",
    seller: "Local seller",
    categoryLabel: "Cars",
    bucket: "vehicles",
    imageUrl: "/photos/car.jpg",
    createdAt: null,
    card: {
      id: partial.id,
      href: `/app/p/${partial.id}`,
      title: partial.title,
      price: 1000,
      currency: "KES",
      category: { tint: "amber", icon: "car" },
      seller: "Local seller",
      sellerVerified: false,
      location: "Nakuru",
    },
    cardPriceSw: {},
    ...partial,
  };
}

describe("hub landing curation", () => {
  it("keeps photo listings with a usable title", () => {
    expect(
      isLandingReadyListing(
        listing({ id: "1", title: "Toyota Axio 2015" }),
      ),
    ).toBe(true);
  });

  it("drops photoless, placeholder, duplicate, and vendor-named posts", () => {
    const rows = curateHubLandingListings([
      listing({ id: "1", title: "All posters design", seller: "All posters design" }),
      listing({ id: "2", title: "LCD" }),
      listing({
        id: "3",
        title: "Oak coffee table",
        imageUrl: "/demo/sofa-1x1.svg",
        bucket: "shopping",
        categoryLabel: "Furniture",
      }),
      listing({ id: "4", title: "Toyota Axio 2015", seller: "Nakuru Motors" }),
      listing({ id: "5", title: "Toyota Axio 2015", seller: "Nakuru Motors" }),
      listing({
        id: "6",
        title: "House AZ",
        bucket: "property",
        categoryLabel: "Houses & Apartments for Sale",
        imageUrl: "/photos/house.jpg",
      }),
    ]);
    expect(rows.map((row) => row.id)).toEqual(["6", "4"]);
  });

  it("uses short card badges for long category names", () => {
    expect(
      hubCardBadge(
        listing({
          id: "1",
          title: "Bedsitter in Milimani",
          bucket: "property",
          categoryLabel: "Houses & Apartments for Rent",
        }),
      ),
    ).toEqual({ en: "Rent", sw: "Pango" });
    expect(
      hubCardBadge(
        listing({
          id: "2",
          title: "Phone screen repair",
          bucket: "shopping",
          categoryLabel: "Phone & Tablet Accessories",
        }),
      ),
    ).toEqual({ en: "Shopping", sw: "Ununuzi" });
  });

  it("leads the hero with vehicles, services, and property photos", () => {
    const picked = pickHubHeroListings([
      listing({
        id: "house",
        title: "House AZ",
        bucket: "property",
        imageUrl: "/photos/house.jpg",
      }),
      listing({
        id: "car",
        title: "Toyota Axio 2015",
        bucket: "vehicles",
        imageUrl: "/photos/car.jpg",
      }),
      listing({
        id: "plumb",
        title: "Leaks and fittings",
        bucket: "services",
        imageUrl: "/photos/plumb.jpg",
      }),
    ]);
    expect(picked.map((row) => row.id)).toEqual(["car", "plumb", "house"]);
  });
});
