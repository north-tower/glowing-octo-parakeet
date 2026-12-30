import type { ReactNode } from "react";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  callHref: string | null;
  whatsappHref: string | null;
  onMessage: () => void;
  askSlot?: ReactNode;
  primaryLabel: string;
  onPrimary: () => void;
  primaryDisabled?: boolean;
  primaryTitle?: string;
  primaryDone?: boolean;
  showMessageSecondary: boolean;
};

export function ListingQuickActions({
  lang,
  callHref,
  whatsappHref,
  onMessage,
  askSlot,
  primaryLabel,
  onPrimary,
  primaryDisabled,
  primaryTitle,
  primaryDone,
  showMessageSecondary,
}: Props) {
  return (
    <div className="pd-actions">
      <button
        type="button"
        className={`btn pd-cta-primary${primaryDone ? " pc-add--done" : ""}`}
        disabled={primaryDisabled}
        title={primaryTitle}
        onClick={onPrimary}
      >
        {primaryLabel}
      </button>
      {showMessageSecondary ? (
        <button
          type="button"
          className="btn o pd-cta-secondary"
          onClick={onMessage}
        >
          {homeCopy("productMessageSeller", lang)}
        </button>
      ) : null}
      {askSlot}
      {callHref || whatsappHref ? (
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
        </div>
      ) : null}
    </div>
  );
}
