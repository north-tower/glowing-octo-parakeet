import { describe, expect, it } from "vitest";
import { NAKURU_ESTATES } from "@/lib/nakuru/data/locations";
import { NAKURU_AREA_KEYS, ZONES } from "@/lib/nakuru/data/zones";
import {
  feeForLocation,
  isDeliverable,
  locationLeaves,
  normalizeLocation,
  searchLocations,
  seoSlugFor,
  townOf,
} from "@/lib/nakuru/locations";

const REQUIRED_ESTATES = [
  "Town/CBD",
  "Lanet",
  "Pipeline",
  "Barnabas",
  "Free Area",
  "Naka",
  "Section 58",
  "Milimani",
  "Kiamunyi",
  "London",
  "Hilton",
  "Shabab",
  "Kaptembwa",
  "Ngata",
  "Bahati",
  "Maili Sita",
  "Maili Kumi",
  "Whitehouse",
  "Menengai",
  "Freehold",
  "Pangani",
  "Bondeni",
  "Flamingo",
  "Kivumbini",
  "Racecourse",
  "Kwa Rhonda",
  "Barut",
  "Mwariki",
  "Kiratina",
  "Olive Inn",
  "Teachers",
  "Kabachia",
];

describe("location catalog", () => {
  it("includes every required estate and satellite town", () => {
    const names = new Set(NAKURU_ESTATES.map((e) => e.name));
    for (const n of REQUIRED_ESTATES) expect(names.has(n)).toBe(true);
    const leaves = locationLeaves();
    expect(leaves).toContain("Molo");
    expect(leaves).toContain("Naivasha");
    expect(leaves).toContain("Gilgil");
    expect(leaves).toContain("Outside Nakuru (e.g. Eldoret)");
  });

  it("keeps vendor area keys in-region (no Outside)", () => {
    expect(NAKURU_AREA_KEYS).not.toContain("Outside Nakuru (e.g. Eldoret)");
    expect(NAKURU_AREA_KEYS).toContain("Molo");
    expect(NAKURU_AREA_KEYS).toContain("Milimani");
  });

  it("builds ZONES fees for every leaf", () => {
    for (const leaf of locationLeaves()) {
      expect(ZONES[leaf]).toBe(feeForLocation(leaf));
    }
  });
});

describe("feeForLocation", () => {
  it("uses town default and estate overrides", () => {
    expect(feeForLocation("Town/CBD")).toBe(100);
    expect(feeForLocation("Pipeline")).toBe(100);
    expect(feeForLocation("Milimani")).toBe(150);
    expect(feeForLocation("Section 58")).toBe(150);
    expect(feeForLocation("Lanet")).toBe(200);
    expect(feeForLocation("Free Area")).toBe(200);
    expect(feeForLocation("Molo")).toBe(0);
    expect(feeForLocation("Naivasha")).toBe(0);
    expect(isDeliverable("Milimani")).toBe(true);
    expect(isDeliverable("Gilgil")).toBe(false);
  });
});

describe("normalizeLocation", () => {
  it("maps aliases and listing-style strings", () => {
    expect(normalizeLocation("cbd")).toBe("Town/CBD");
    expect(normalizeLocation("Nakuru Town")).toBe("Town/CBD");
    expect(normalizeLocation("sec 58")).toBe("Section 58");
    expect(normalizeLocation("Section 58, Nakuru")).toBe("Section 58");
    expect(normalizeLocation("freearea")).toBe("Free Area");
    expect(normalizeLocation("rhonda")).toBe("Kwa Rhonda");
    expect(normalizeLocation("mile 6")).toBe("Maili Sita");
    expect(normalizeLocation("maili 10")).toBe("Maili Kumi");
    expect(normalizeLocation("Kiamunyi")).toBe("Kiamunyi");
  });

  it("does not over-match", () => {
    expect(normalizeLocation("Planet Mall")).toBeNull();
    expect(normalizeLocation("")).toBeNull();
  });
});

describe("searchLocations", () => {
  it("filters by substring on name and aliases", () => {
    const hits = searchLocations("kia").map((h) => h.name);
    expect(hits).toContain("Kiamunyi");
    expect(hits.some((n) => n === "Milimani")).toBe(false);
    expect(searchLocations("sec 58").map((h) => h.name)).toContain("Section 58");
  });
});

describe("seoSlugFor / townOf", () => {
  it("preserves known slugs", () => {
    expect(seoSlugFor("Town/CBD")).toBe("town-cbd");
    expect(seoSlugFor("Section 58")).toBe("section-58");
    expect(seoSlugFor("Kwa Rhonda")).toBe("kwa-rhonda");
    expect(townOf("Milimani")?.id).toBe("nakuru");
    expect(townOf("Molo")?.id).toBe("molo");
  });
});
