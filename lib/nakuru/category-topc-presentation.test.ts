import { describe, expect, it } from "vitest";
import { CAT_POPULAR, FEAT } from "@/lib/nakuru/data/constants";
import { presentationForTopcIndex } from "@/lib/nakuru/category-topc-presentation";

describe("presentationForTopcIndex", () => {
  it("uses 3D root art for home and popular shortcuts", () => {
    for (const index of [...FEAT, ...CAT_POPULAR]) {
      expect(presentationForTopcIndex(index).image, `index ${index}`).toMatch(
        /^\/categories\//,
      );
    }
  });

  it("uses electricians art for the popular electricians shortcut", () => {
    expect(presentationForTopcIndex(13).image).toBe(
      "/categories/topc-electricians.webp",
    );
  });

  it("falls back to lucide when no root mapping exists", () => {
    const p = presentationForTopcIndex(4);
    expect(p.image).toBeNull();
    expect(p.icon).toBeTruthy();
  });
});