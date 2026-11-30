# Location Catalog Implementation Plan

> **For agentic workers:** Implement in this session (inline). Spec: `docs/superpowers/specs/2026-11-30-location-catalog-design.md`

**Goal:** Two-level location catalog (towns + Nakuru estates) with a searchable picker on every zone surface.

**Architecture:** Structured catalog in `lib/nakuru/data/locations.ts`; helpers in `lib/nakuru/locations.ts`; `zones.ts` re-exports `ZONES` / `NAKURU_AREA_KEYS` / `DEFAULT_AREA`. UI list extracted for ZoneSheet + home filters. SEO areas generated from the catalog.

**Tech Stack:** TypeScript, Vitest, React, existing ZoneSheet CSS.

## Global Constraints

- Stored values stay canonical display names (no DB migration)
- `nakuruOnly` hides Outside only
- Delivery fees inherit town default unless estate override
- Buyer zone is deliver-to, not a listing hide filter
