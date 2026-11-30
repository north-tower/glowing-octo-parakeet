import { NAKURU_ESTATES } from "@/lib/nakuru/data/locations";
import { vendorAreaKeys, zonesFeeMap } from "@/lib/nakuru/locations";

export const ZONES: Record<string, number> = zonesFeeMap();

export const DEFAULT_AREA = NAKURU_ESTATES[0]?.name ?? "Town/CBD";

export const NAKURU_AREA_KEYS = vendorAreaKeys();
