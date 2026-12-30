import { describe, expect, it } from "vitest";
import { NAKURU_ESTATES } from "@/lib/nakuru/data/locations";
import {
  neighbourhoodListingHref,
  neighbourhoodMovingCards,
} from "./neighbourhood-cards";

describe("neighbourhood moving cards", () => {
  it("links each estate to filtered app listings", () => {
    expect(neighbourhoodListingHref("Section 58")).toBe(
      "/app?q=Section%2058",
    );
    const cards = neighbourhoodMovingCards();
    expect(cards).toHaveLength(NAKURU_ESTATES.length);
    expect(cards[0]).toMatchObject({
      name: NAKURU_ESTATES[0].name,
      href: neighbourhoodListingHref(NAKURU_ESTATES[0].name),
    });
  });
});
