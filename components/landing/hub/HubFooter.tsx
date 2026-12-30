"use client";

import Image from "next/image";
import Link from "next/link";
import { Bi } from "@/components/landing/Bi";
import { LangToggle } from "@/components/landing/LangToggle";
import { BRAND_LOGO_MARK, BRAND_NAME, BRAND_TAGLINE } from "@/lib/nakuru/brand";

export function HubFooter() {
  return (
    <footer className="hh-footer" id="site-footer">
      <div className="hh-wrap hh-footer-inner">
        <div className="hh-footer-brand">
          <Link className="hh-brand" href="/" aria-label={BRAND_NAME}>
            <span className="hh-brand-mark">
              <Image src={BRAND_LOGO_MARK} alt="" width={36} height={36} />
            </span>
            <span className="hh-brand-copy">
              <strong>
                nakuru<span>hub</span>
              </strong>
              <em>{BRAND_TAGLINE}</em>
            </span>
          </Link>
          <p>
            <Bi
              en="Your city marketplace. Discover local products, property, services and opportunities in one place."
              sw="Soko la mji wako. Gundua bidhaa, mali, huduma na fursa mahali pamoja."
            />
          </p>
        </div>
        <nav className="hh-footer-links" aria-label="Footer">
          <Link href="/app">
            <Bi en="Explore" sw="Gundua" />
          </Link>
          <Link href="/app?tab=cat">
            <Bi en="Marketplace" sw="Soko" />
          </Link>
          <Link href="/app?start=vendor">
            <Bi en="Sell with us" sw="Uza nasi" />
          </Link>
          <Link href="/pos">
            <Bi en="POS" sw="POS" />
          </Link>
          <Link href="/nakuru">
            <Bi en="Contact" sw="Wasiliana" />
          </Link>
          <Link href="/privacy">
            <Bi en="Privacy" sw="Faragha" />
          </Link>
          <Link href="/terms">
            <Bi en="Terms" sw="Masharti" />
          </Link>
        </nav>
      </div>
      <div className="hh-wrap hh-footer-bottom">
        <p>
          <Bi
            en="© 2026 NakuruHub. All rights reserved. Nakuru, Kenya."
            sw="Hakimiliki © 2026 NakuruHub. Haki zote zimehifadhiwa. Nakuru, Kenya."
          />
        </p>
        <LangToggle className="hh-lang" />
      </div>
    </footer>
  );
}
