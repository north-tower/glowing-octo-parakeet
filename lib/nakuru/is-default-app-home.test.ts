import { describe, expect, it } from "vitest";
import { isDefaultAppHome } from "@/lib/nakuru/is-default-app-home";

describe("isDefaultAppHome", () => {
  it("is true with empty params", () => {
    expect(isDefaultAppHome({})).toBe(true);
  });

  it("is false when browsing a category or searching", () => {
    expect(isDefaultAppHome({ cat: "shop" })).toBe(false);
    expect(isDefaultAppHome({ q: "sofa" })).toBe(false);
    expect(isDefaultAppHome({ tab: "cat" })).toBe(false);
  });
});
