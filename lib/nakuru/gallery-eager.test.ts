import { describe, expect, it } from "vitest";
import { shouldMountGalleryImage } from "./gallery-eager";

describe("shouldMountGalleryImage", () => {
  it("always mounts the first slide", () => {
    expect(shouldMountGalleryImage(0, 0)).toBe(true);
    expect(shouldMountGalleryImage(0, 3)).toBe(true);
  });

  it("mounts the active slide and its neighbor, not the rest", () => {
    expect(shouldMountGalleryImage(2, 2)).toBe(true);
    expect(shouldMountGalleryImage(3, 2)).toBe(true);
    expect(shouldMountGalleryImage(4, 2)).toBe(false);
  });
});
