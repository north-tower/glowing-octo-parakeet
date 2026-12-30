import { toWhatsAppHref } from "@/lib/nakuru/whatsapp";

/** Public origin of the POS app (no trailing slash). Empty if unset. */
export function posAppUrl(): string {
  const raw = process.env.NEXT_PUBLIC_POS_URL?.trim() ?? "";
  if (!raw) return "";
  return raw.replace(/\/+$/, "");
}

/** Marketing page on the POS host, e.g. `/retail`. Empty if the origin is unset. */
export function posPageUrl(path: string): string {
  const origin = posAppUrl();
  if (!origin) return "";
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${p}`;
}

/** WhatsApp demo for the till. Empty if the number env is unset or invalid. */
export function posWhatsAppDemoHref(page = "/pos"): string {
  const raw = process.env.NEXT_PUBLIC_POS_WHATSAPP?.trim() ?? "";
  if (!raw) return "";
  const href = toWhatsAppHref(raw, `Hi, I want a NakuruHub POS demo (${page})`);
  return href ?? "";
}
