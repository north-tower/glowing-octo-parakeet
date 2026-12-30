"use client";

import Link from "next/link";
import { usePwaInstall } from "@/components/app/pwa/InstallProvider";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import { posAppUrl } from "@/lib/seo/pos-url";

export function VendorPosCard() {
  const { lang } = usePwaInstall();
  const tillHref = posAppUrl();

  return (
    <aside className="shop-pos-card" aria-labelledby="shop-pos-title">
      <h2 className="shop-pos-title" id="shop-pos-title">
        {homeCopy("shopPosTitle", lang)}
      </h2>
      <p className="shop-pos-sub m">{homeCopy("shopPosSub", lang)}</p>
      <div className="shop-pos-actions">
        {tillHref ? (
          <a
            className="btn s"
            href={tillHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {homeCopy("shopPosTry", lang)}
          </a>
        ) : null}
        <Link className="btn s o" href="/pos">
          {homeCopy("shopPosHow", lang)}
        </Link>
      </div>
    </aside>
  );
}
