# Location catalog (towns + estates) — design spec

**Status:** Draft, awaiting review  
**Date:** 2026-11-30  
**Repo:** `C:\Users\mhki\hub`

---

## 1. Summary

NakuruHub today treats **delivery zones** as a flat map of six names in `lib/nakuru/data/zones.ts` (`Town/CBD`, `Milimani`, `Section 58`, `Lanet`, `Free Area`, `Outside Nakuru`). That same list is dumped into the header zone sheet, home filter select, vendor apply/shop area, cart checkout zone, Zod enums, GPS nearest-zone, SEO area pages, and assistant knowledge.

We need ~31 Nakuru estates plus **Molo**, **Naivasha**, and **Gilgil**. A single 35+ option list on every surface is unusable.

This spec introduces a **two-level catalog** (town → optional estate), one shared **searchable picker**, and **fee inherited from town** unless an estate overrides it. Stored values stay the same shape as today: a **canonical display name** string (`Milimani`, `Section 58`, `Molo`) so existing `vendors.area`, order `zone`, and client `state.area` do not need a data migration.

---

## 2. Goals and success criteria

### Goals

1. One catalog for every location UI and API enum.
2. Long Nakuru estate list is **searchable**, never a wall of chips or a raw 35-option `<select>`.
3. Nearby towns (Molo, Naivasha, Gilgil) are first-class **towns**, not fake Nakuru estates.
4. GPS still snaps to the nearest **Nakuru estate**.
5. Existing stored names (`Town/CBD`, `Milimani`, …) keep working.

### Success criteria

| Criterion | Measure |
|-----------|---------|
| Single source | Towns, estates, aliases, default fees, and centroids live in one module under `lib/nakuru/data/` |
| Picker | Header, cart, vendor apply, vendor shop, and home filter zone control all use one `LocationPicker` |
| Length | No surface renders all estates as chips; filter/header show town first, then search |
| Validation | Zod `area` / order `zone` accept every catalog name plus current aliases |
| GPS | `detectNakuruZoneFromDevice` returns a Nakuru estate; towns outside the box are not auto-assigned |
| SEO | Area pages generated from the catalog (or a thin presentation overlay), not a second hardcoded `SEO_AREAS` list |
| Tests | Catalog completeness: every user-listed estate + towns present; picker filters by query; `areaForLocation` still matches old strings |

### Non-goals

- Drawing estate polygons or a map picker.
- Per-estate copywriting for all SEO blurbs in this pass (short shared template is enough).
- Inventing 31 distinct delivery prices.
- Sub-estates for Molo / Naivasha / Gilgil.
- Free-text custom locations (typos would fragment the catalog).
- Migrating historical listing `attrs.location` strings that are already messy (`Nakuru CBD`, `Gilanis`) beyond alias matching.

---

## 3. Decisions (locked)

| Topic | Decision |
|-------|----------|
| Hierarchy | **Town** (Nakuru, Molo, Naivasha, Gilgil, Outside) → **estate** only under Nakuru |
| Stored value | Canonical **display name** of the leaf: estate if Nakuru, else town name. Examples: `Milimani`, `Molo`, `Outside Nakuru (e.g. Eldoret)` |
| Default | Unchanged: `Town/CBD` (Nakuru estate) |
| Picker UX | 1) pick town 2) if Nakuru, type-to-filter estate list + “Use my location” |
| Buyer zone (`state.area`) | Leaf name for **delivery + “deliver to” pill**. It does **not** hide listings. Sort “nearest” still boosts listings whose location string contains that name |
| Outside vs satellite | Only the existing Outside label hides the in-Nakuru catalog (`isOutsideArea`). Molo / Naivasha / Gilgil still browse the catalog; in-app delivery fee is 0 |
| Delivery fee | Town default; estate may override. Nakuru default **100**. Keep current overrides: Milimani 150, Section 58 150, Lanet 200, Free Area 200. Molo / Naivasha / Gilgil / Outside: **0** (no in-app delivery, same as today’s outside) |
| GPS | Centroids for Nakuru estates only; expand `NAKURU_BOX` to cover the listed estates (Bahati, Ngata, Maili Sita/Kumi, Barut, etc.). If outside box → error `outside_nakuru`; user picks town/estate manually |
| Search | Case-insensitive substring on name + aliases (`sec 58` → Section 58, `cbd` → Town/CBD) |
| Listing location | Still `attrs.location`; prefer catalog name; `applyShopAreaToListingAttrs` fills from shop area when empty. Display as `{estate}, Nakuru` when town is Nakuru |
| API | `vendorNew.area`, `vendorMinePatch.area`, `orderNew.zone` validate against **all leaf names** (estates + towns that have no estates) |
| SEO slug | Derived from name (`section-58`, `kwa-rhonda`). One page per Nakuru estate + one per satellite town. Existing slugs (`town-cbd`, `milimani`, …) must not change |

---

## 4. Catalog (must all be represented)

### Towns

| id | Name | Has estates | Default fee |
|----|------|-------------|-------------|
| `nakuru` | Nakuru | yes | 100 |
| `molo` | Molo | no | 0 |
| `naivasha` | Naivasha | no | 0 |
| `gilgil` | Gilgil | no | 0 |
| `outside` | Outside Nakuru (e.g. Eldoret) | no | 0 |

Keep the existing outside **label** so stored cart/order zones do not break.

### Nakuru estates (canonical names)

Keep **Town/CBD** even though it was not in the verbal list — it is the current default and CBD is a real area.

1. Town/CBD  
2. Lanet  
3. Pipeline  
4. Barnabas  
5. Free Area  
6. Naka  
7. Section 58  
8. Milimani  
9. Kiamunyi  
10. London  
11. Hilton  
12. Shabab  
13. Kaptembwa  
14. Ngata  
15. Bahati  
16. Maili Sita  
17. Maili Kumi  
18. Whitehouse  
19. Menengai  
20. Freehold  
21. Pangani  
22. Bondeni  
23. Flamingo  
24. Kivumbini  
25. Racecourse  
26. Kwa Rhonda  
27. Barut  
28. Mwariki  
29. Kiratina  
30. Olive Inn  
31. Teachers  
32. Kabachia  

### Aliases (matching + search)

| Alias patterns | Canonical |
|----------------|-----------|
| town, cbd, nakuru cbd, nakuru town | Town/CBD |
| section58, sec 58, sec58 | Section 58 |
| freearea | Free Area |
| kwa rhonda, rhonda | Kwa Rhonda |
| maili 6, mile 6 | Maili Sita |
| maili 10, mile 10 | Maili Kumi |

Add more aliases only when we see real listing strings. Matching is case-insensitive and ignores extra punctuation.

---

## 5. Data shape

Replace the fee-only `ZONES` record with a structured catalog. Keep a **compatibility export** `ZONES: Record<string, number>` built from leaf name → resolved fee so cart, orders, reducer, and assistant keep working with one-line updates.

```ts
type LocationTown = {
  id: "nakuru" | "molo" | "naivasha" | "gilgil" | "outside";
  name: string;           // stored when the town has no estates
  fee: number;
};

type LocationEstate = {
  name: string;           // stored value
  townId: "nakuru";
  fee?: number;           // override
  aliases?: string[];
  centroid?: { lat: number; lng: number };
};

export const LOCATION_TOWNS: LocationTown[];
export const NAKURU_ESTATES: LocationEstate[];
```

Helpers (single module, e.g. `lib/nakuru/locations.ts`):

- `locationLeaves()` — names allowed in APIs  
- `feeForLocation(name)`  
- `townOf(name)`  
- `normalizeLocation(raw)` — alias → canonical or `null`  
- `searchLocations(query, { townId? })`  
- `isDeliverable(name)` — fee > 0  
- `seoSlugFor(name)`  

`NAKURU_AREA_KEYS` becomes the leaf list **excluding** the outside label (same as today: vendor area is in-region). Vendor shop area **may** be Molo / Naivasha / Gilgil (leaf towns). Vendor area **may not** be the outside label (`nakuruOnly` on the picker stays).

---

## 6. UI

### Shared `LocationPicker`

Used by `ZoneSheet`, vendor apply, vendor shop workspace, cart zone, home filter zone field.

- Variant `sheet` | `popover` (existing ZoneSheet behaviour).  
- Optional `nakuruOnly`: hide Molo / Naivasha / Gilgil / Outside (vendor shop in Nakuru-only flows — **change:** vendor **can** pick satellite towns; `nakuruOnly` means “no Outside”, not “Nakuru estates only”).  
  - Locked: `nakuruOnly` = hide Outside only. Satellite towns are valid shop areas.  
- Search input appears when the visible list is longer than ~8 items (always for Nakuru estates).  
- Group headings: town name, then estates.  
- Selected row shows a check, same as today.  
- “Use my location” only when `onUseLocation` is passed; result is an estate name.

### Surfaces

| Surface | Behaviour |
|---------|-----------|
| Header zone pill | Shows leaf name (`Kiamunyi` or `Molo`) — this is “deliver to”, not a browse facet |
| Zone sheet | Towns first, then searchable Nakuru estates |
| Home FilterBar / FilterSheet | Same picker instead of a 32-option `<select>`. Zone here still sets `state.area` (delivery), same as the header |
| Cart | Same picker; fee 0 keeps current no in-app delivery behaviour |
| Vendor apply / shop | Same picker, Outside hidden |
| Listing form | Shop area badge only. **This pass does not add a listing-level location field** |

### Empty / error

- Search with no hits: “No matching area. Try another spelling.”  
- GPS denied / outside box: existing copy; user picks manually.

---

## 7. GPS and bounding box

- Keep nearest-centroid matching.  
- Add approximate centroids for every Nakuru estate (good enough for “which estate”, not surveying). Estates without a centroid are excluded from GPS (still pickable). Implementation must add centroids for at least the current five plus the denser in-town set (Bondeni, Flamingo, Section 58, Milimani, Naka, Shabab, London, Hilton, Freehold, Pangani, Kivumbini, Teachers, Kabachia, Pipeline). Outlying (Bahati, Ngata, Maili Sita, Maili Kumi, Barut, Kaptembwa, Kiamunyi, Lanet) should also have centroids so GPS in those places does not snap to CBD.  
- Widen `NAKURU_BOX` so Bahati / Ngata / Maili Kumi / Barut are inside; keep Molo / Naivasha / Gilgil **outside** the box so GPS does not mis-label them as Nakuru estates.

---

## 8. SEO

- Generate `SEO_AREAS` from the catalog (estate + satellite towns).  
- Preserve existing slugs and regexes for Town/CBD, Milimani, Section 58, Lanet, Free Area.  
- New areas: slug from kebab-case name; `matches` from name + aliases.  
- Blurb: one sentence template (`{name} is a neighbourhood in Nakuru listed on NakuruHub.`) until editorial copy exists. Satellite towns get `{name} is a town near Nakuru listed on NakuruHub.`

---

## 9. Compatibility

- Client `state.area` remains a string. Unknown legacy values still render; fee lookup falls back to 0.  
- Orders: `zone` must be a current leaf; old six names remain leaves.  
- Demo/seed listings with `location: "Milimani, Nakuru"` continue to match via `normalizeLocation` / `areaForLocation`.  
- Assistant zone list is derived from the catalog, not a hardcoded sentence.

---

## 10. Testing

- Catalog contains every name in section 4.  
- `normalizeLocation` covers aliases in the table.  
- `feeForLocation` matches the override table and town defaults.  
- `searchLocations("kia")` returns Kiamunyi.  
- `nearestNakuruZone` still returns a known estate inside the box.  
- Zod accepts new leaves; rejects empty / unknown.  
- SEO: `areaForLocation("Section 58, Nakuru")` → `section-58`.  
- `ZONES` compatibility map includes every leaf.

---

## 11. Out of scope follow-ups

- Staff UI to add estates without a deploy.  
- Delivery pricing editor.  
- Estate lists for Molo / Naivasha / Gilgil.  
- Map pin on listing create.
