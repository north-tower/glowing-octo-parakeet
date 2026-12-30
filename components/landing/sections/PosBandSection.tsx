"use client";

import Link from "next/link";
import { Bi } from "@/components/landing/Bi";
import { TryTillLink } from "@/components/landing/TryTillLink";

export function PosBandSection() {
  return (
    <section id="pos" className="reveal-section">
      <div className="wrap">
        <p className="section-eyebrow">
          <span className="section-eyebrow-line" aria-hidden="true" />
          <Bi en="For shops" sw="Kwa maduka" />
        </p>
        <h2>
          <Bi en="Your shop is on NakuruHub" sw="Duka lako liko NakuruHub" />
        </h2>
        <p className="section-intro mut">
          <Bi
            en="List on Hub. Ring sales at the till. One shop later — M-Pesa on the listing is not here yet."
            sw="Tangaza Hub. Rekodi mauzo kaunta. Duka moja baadaye — M-Pesa kwenye tangazo bado."
          />
        </p>
        <div className="cta-actions">
          <Link className="btn fl" href="/pos">
            <Bi en="See the shop and till" sw="Tazama duka na kaunta" />
          </Link>
          <TryTillLink className="btn ghost" />
        </div>
      </div>
    </section>
  );
}
