import {
  LOCATION_TOWNS,
  NAKURU_ESTATES,
  OUTSIDE_LOCATION_NAME,
  type LocationTown,
  type LocationTownId,
} from "@/lib/nakuru/data/locations";

export type LocationHit = {
  name: string;
  kind: "estate" | "town";
  townId: LocationTownId;
};

function fold(s: string): string {
  return s
    .toLowerCase()
    .replace(/[/(),.]/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function townById(id: LocationTownId): LocationTown {
  const t = LOCATION_TOWNS.find((x) => x.id === id);
  if (!t) throw new Error(`unknown town ${id}`);
  return t;
}

export function locationLeaves(): string[] {
  return [
    ...NAKURU_ESTATES.map((e) => e.name),
    ...LOCATION_TOWNS.filter((t) => t.id !== "nakuru").map((t) => t.name),
  ];
}

export function feeForLocation(name: string): number {
  const estate = NAKURU_ESTATES.find((e) => e.name === name);
  if (estate) return estate.fee ?? townById("nakuru").fee;
  const town = LOCATION_TOWNS.find((t) => t.name === name);
  return town?.fee ?? 0;
}

export function isDeliverable(name: string): boolean {
  return feeForLocation(name) > 0;
}

export function townOf(name: string): LocationTown | undefined {
  const estate = NAKURU_ESTATES.find((e) => e.name === name);
  if (estate) return townById(estate.townId);
  return LOCATION_TOWNS.find((t) => t.name === name);
}

export function seoSlugFor(name: string): string {
  return fold(name).replace(/\s+/g, "-");
}

function aliasFolds(name: string, aliases?: string[]): string[] {
  return [fold(name), ...(aliases ?? []).map(fold)];
}

function matchScore(rawFold: string, candidates: string[]): number {
  for (const c of candidates) {
    if (!c) continue;
    if (rawFold === c) return 3;
    if (rawFold.startsWith(`${c} `) || rawFold.endsWith(` ${c}`)) return 2;
    if (` ${rawFold} `.includes(` ${c} `)) return 1;
  }
  return 0;
}

type LocationMatch = { name: string; score: number; len: number };

function betterMatch(current: LocationMatch | null, next: LocationMatch): LocationMatch {
  if (!current) return next;
  if (next.score > current.score) return next;
  if (next.score === current.score && next.len > current.len) return next;
  return current;
}

export function normalizeLocation(raw: string | null | undefined): string | null {
  if (!raw?.trim()) return null;
  const rawFold = fold(raw);
  let best: LocationMatch | null = null;

  const scored = (name: string, aliases: string[] | undefined): LocationMatch | null => {
    const score = matchScore(rawFold, aliasFolds(name, aliases));
    if (!score) return null;
    return { name, score, len: fold(name).length };
  };

  for (const e of NAKURU_ESTATES) {
    const hit = scored(e.name, e.aliases);
    if (hit) best = betterMatch(best, hit);
  }
  for (const t of LOCATION_TOWNS) {
    if (t.id === "nakuru") continue;
    const hit = scored(t.name, undefined);
    if (hit) best = betterMatch(best, hit);
  }

  return best?.name ?? null;
}

export function searchLocations(
  query: string,
  opts?: { townId?: LocationTownId; hideOutside?: boolean },
): LocationHit[] {
  const q = fold(query);
  const hits: LocationHit[] = [];

  for (const e of NAKURU_ESTATES) {
    if (opts?.townId && e.townId !== opts.townId) continue;
    const keys = aliasFolds(e.name, e.aliases);
    if (!q || keys.some((k) => k.includes(q))) {
      hits.push({ name: e.name, kind: "estate", townId: e.townId });
    }
  }

  for (const t of LOCATION_TOWNS) {
    if (t.id === "nakuru") continue;
    if (opts?.hideOutside && t.id === "outside") continue;
    if (opts?.townId && t.id !== opts.townId) continue;
    const keys = aliasFolds(t.name, undefined);
    if (!q || keys.some((k) => k.includes(q))) {
      hits.push({ name: t.name, kind: "town", townId: t.id });
    }
  }

  return hits;
}

export function zonesFeeMap(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const name of locationLeaves()) out[name] = feeForLocation(name);
  return out;
}

export function vendorAreaKeys(): [string, ...string[]] {
  const keys = locationLeaves().filter((n) => n !== OUTSIDE_LOCATION_NAME);
  if (!keys.length) throw new Error("no vendor areas");
  return keys as [string, ...string[]];
}

export { OUTSIDE_LOCATION_NAME };
