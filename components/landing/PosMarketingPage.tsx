"use client";

import Link from "next/link";
import { LandingLangProvider } from "@/components/landing/LandingLangContext";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Bi } from "@/components/landing/Bi";
import { PosGhostTill } from "@/components/landing/PosGhostTill";
import { TryTillLink } from "@/components/landing/TryTillLink";
import { WhatsAppDemoLink } from "@/components/landing/WhatsAppDemoLink";
import { useRevealSections } from "@/components/landing/hooks/useRevealSections";
import { posAppUrl } from "@/lib/seo/pos-url";

function Reveal() {
  useRevealSections();
  return null;
}

export function PosMarketingPage() {
  const posHome = posAppUrl();

  return (
    <LandingLangProvider>
      <Reveal />
      <a className="skip-link" href="#main-content">
        <Bi en="Skip to content" sw="Ruka hadi maudhui" />
      </a>
      <LandingHeader />
      <main className="landing-main" id="main-content">
        <section className="hero hero--classified">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="hero-kicker">
                <Bi en="NakuruHub" sw="NakuruHub" />
              </span>
              <h1>
                <Bi en="Your shop is on NakuruHub" sw="Duka lako liko NakuruHub" />
              </h1>
              <p className="lead">
                <Bi
                  en="Listings and WhatsApp today. The till is the same stock. Paying on the listing comes next."
                  sw="Matangazo na WhatsApp leo. Kaunta ni stock ile ile. Kulipa kwenye tangazo inakuja."
                />
              </p>
              <div className="hero-cta">
                <WhatsAppDemoLink className="btn fl" />
                <TryTillLink className="btn ghost hero-btn-outline" />
                <Link className="btn ghost hero-btn-outline" href="/app?start=vendor">
                  <Bi en="Post a listing" sw="Weka tangazo" />
                </Link>
              </div>
            </div>
            <div className="hero-visual">
              <PosGhostTill />
            </div>
          </div>
        </section>

        <section className="section-how reveal-section pos-now-next">
          <div className="wrap">
            <div className="split split--two">
              <article className="stepper-card">
                <p className="section-eyebrow">
                  <span className="section-eyebrow-line" aria-hidden="true" />
                  <Bi en="Now" sw="Sasa" />
                </p>
                <h2>
                  <Bi en="Sell on Hub. Ring sales at the till." sw="Uza Hub. Rekodi mauzo kaunta." />
                </h2>
                <p className="mut">
                  <Bi
                    en="Post a listing, talk on WhatsApp, and take cash, M-Pesa, and customer credit on NakuruHub POS."
                    sw="Weka tangazo, zungumza WhatsApp, na pokea pesa, M-Pesa, na deni kwenye NakuruHub POS."
                  />
                </p>
              </article>
              <article className="stepper-card">
                <p className="section-eyebrow">
                  <span className="section-eyebrow-line" aria-hidden="true" />
                  <Bi en="Next" sw="Baadaye" />
                </p>
                <h2>
                  <Bi en="The listing becomes the shop." sw="Tangazo linakuwa duka." />
                </h2>
                <p className="mut">
                  <Bi
                    en="M-Pesa on the listing, chats in one inbox, catalogue the same as the till. Not yet — we will not pretend it ships today."
                    sw="M-Pesa kwenye tangazo, mazungumzo sehemu moja, katalogi sawa na kaunta. Bado — hatudai imefika leo."
                  />
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="reveal-section pos-close">
          <div className="wrap">
            <p className="section-intro mut">
              <Bi
                en="Kenya, M-Pesa at the counter, built for the shop — not a marketplace feed. The till product lives on the POS site."
                sw="Kenya, M-Pesa kaunta, kwa duka — si kwa soko. Bidhaa ya kaunta iko kwenye tovuti ya POS."
              />
            </p>
            <div className="how-cta cta-actions">
              <WhatsAppDemoLink className="btn fl" />
              <TryTillLink className="btn ghost" />
              {posHome ? (
                <a className="btn ghost" href={posHome} rel="noopener noreferrer">
                  <Bi en="POS site" sw="Tovuti ya POS" />
                </a>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </LandingLangProvider>
  );
}
