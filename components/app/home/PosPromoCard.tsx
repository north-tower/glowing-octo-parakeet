"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IconWallet, IconX } from "@/components/app/icons/LineIcons";
import { usePwaInstall } from "@/components/app/pwa/InstallProvider";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import {
  canShowPosPromoCard,
  markPosPromoCardDismissed,
} from "@/lib/nakuru/pos-promo-card";

export function PosPromoCard() {
  const { lang } = usePwaInstall();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(canShowPosPromoCard());
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    markPosPromoCardDismissed();
    setVisible(false);
  };

  return (
    <div className="sell-promo card" role="region" aria-labelledby="pos-promo-title">
      <button
        type="button"
        className="vendor-sell-close"
        aria-label={homeCopy("posPromoDismissAria", lang)}
        onClick={dismiss}
      >
        <IconX size={16} />
      </button>
      <div className="vendor-sell-row">
        <div className="vendor-sell-icon" aria-hidden>
          <IconWallet size={24} />
        </div>
        <div className="vendor-sell-main">
          <div className="vendor-sell-copy">
            <div className="vendor-sell-title" id="pos-promo-title">
              {homeCopy("posPromoTitle", lang)}
            </div>
            <p className="m vendor-sell-sub">{homeCopy("posPromoSub", lang)}</p>
          </div>
          <Link className="btn s vendor-sell-cta" href="/pos">
            {homeCopy("posPromoCta", lang)}
          </Link>
        </div>
      </div>
    </div>
  );
}
