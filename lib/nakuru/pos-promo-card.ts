const DISMISS_KEY = "nh-pos-promo-dismissed-at";
const DISMISS_MS = 14 * 24 * 60 * 60 * 1000;

function now(): number {
  return Date.now();
}

export function markPosPromoCardDismissed(): void {
  localStorage.setItem(DISMISS_KEY, String(now()));
}

export function canShowPosPromoCard(): boolean {
  if (typeof window === "undefined") return false;
  const raw = localStorage.getItem(DISMISS_KEY);
  if (!raw) return true;
  const ts = Number(raw);
  if (!Number.isFinite(ts)) return true;
  return now() - ts >= DISMISS_MS;
}
