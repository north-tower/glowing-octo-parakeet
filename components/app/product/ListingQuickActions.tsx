import type { ReactNode } from "react";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  callHref: string | null;
  whatsappHref: string | null;
  onMessage: () => void;
  askSlot?: ReactNode;
};

export function ListingQuickActions({
  lang,
  callHref,
  whatsappHref,
  onMessage,
  askSlot,
}: Props) {
  return (
    <div className="pd-actions">
      <div className="pd-actions-row">
        {callHref ? (
          <a className="pd-action-chip" href={callHref}>
            {homeCopy("productCall", lang)}
          </a>
        ) : null}
        {whatsappHref ? (
          <a
            className="pd-action-chip"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {homeCopy("waSeller", lang)}
          </a>
        ) : null}
        <button type="button" className="pd-action-chip" onClick={onMessage}>
          {homeCopy("productMessageSeller", lang)}
        </button>
      </div>
      {askSlot}
    </div>
  );
}
