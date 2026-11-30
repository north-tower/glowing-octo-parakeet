import { describe, expect, it } from "vitest";
import {
  listingHeroPreloadHref,
  listingImageOrigin,
} from "./listing-hero-hints";

describe("listingImageOrigin", () => {
  it("returns the host for remote listing photos", () => {
    expect(
      listingImageOrigin(
        "https://images.unsplash.com/photo-x?auto=format&w=900",
      ),
    ).toBe("https://images.unsplash.com");
    expect(
      listingImageOrigin(
        "https://xyz.supabase.co/storage/v1/object/public/photos/a.jpg",
      ),
    ).toBe("https://xyz.supabase.co");
  });

  it("skips same-origin paths, svgs, and data urls", () => {
    expect(listingImageOrigin("/demo/jacket-1x1.svg")).toBeNull();
    expect(listingImageOrigin("data:image/png;base64,abc")).toBeNull();
    expect(listingImageOrigin(null)).toBeNull();
  });
});

describe("listingHeroPreloadHref", () => {
  it("preloads the optimized next/image URL for remote photos", () => {
    const src = "https://images.unsplash.com/photo-x.jpg";
    expect(listingHeroPreloadHref(src)).toBe(
      `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`,
    );
  });

  it("does not preload placeholders", () => {
    expect(listingHeroPreloadHref("/demo/jacket-1x1.svg")).toBeNull();
    expect(listingHeroPreloadHref(undefined)).toBeNull();
  });
});
