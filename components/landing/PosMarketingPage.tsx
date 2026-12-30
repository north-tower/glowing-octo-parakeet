"use client";

import { motion, useReducedMotion } from "motion/react";
import { LandingLangProvider } from "@/components/landing/LandingLangContext";
import { Bi } from "@/components/landing/Bi";
import { AskAboutPosLink } from "@/components/landing/AskAboutPosLink";
import { PosGhostTill } from "@/components/landing/PosGhostTill";
import { HubFooter } from "@/components/landing/hub/HubFooter";
import { HubHeader } from "@/components/landing/hub/HubHeader";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Spotlight } from "@/components/ui/spotlight";

function AskCta() {
  return <AskAboutPosLink className="hh-btn hh-btn-dark hh-pos-cta-primary" />;
}

export function PosMarketingPage() {
  const reduce = useReducedMotion();

  return (
    <LandingLangProvider>
      <div className="hub-home hh-pos">
        <a className="hh-skip" href="#main-content">
          <Bi en="Skip to content" sw="Ruka hadi maudhui" />
        </a>
        <HubHeader searchHref="/#hero-search" />
        <main id="main-content">
          <section className="hh-pos-hero" aria-labelledby="hh-pos-title">
            <Spotlight
              className="hh-pos-spotlight -top-28 left-0 md:left-1/4"
              fill="#f0c75a"
            />
            <BackgroundBeams className="hh-pos-beams" />
            <div className="hh-wrap hh-pos-hero-grid">
              <div className="hh-pos-copy">
                <h1 id="hh-pos-title">
                  <Bi
                    en="A simple till for your Nakuru shop"
                    sw="Kaunta rahisi kwa duka lako la Nakuru"
                  />
                </h1>
                <p className="hh-pos-lead">
                  <Bi
                    en="Record cash, M-Pesa and credit sales. NakuruHub POS is separate from your marketplace listings."
                    sw="Rekodi mauzo ya pesa, M-Pesa na deni. NakuruHub POS ni tofauti na matangazo yako kwenye soko."
                  />
                </p>
                <div className="hh-pos-ctas">
                  <AskCta />
                  <a className="hh-btn hh-btn-ghost hh-pos-cta-secondary" href="#sample-till">
                    <Bi en="Try the sample till" sw="Jaribu kaunta ya mfano" />
                  </a>
                </div>
              </div>
              <div className="hh-pos-till">
                <PosGhostTill />
              </div>
            </div>
          </section>

          <section className="hh-pos-scope" aria-labelledby="hh-pos-scope-title">
            <div className="hh-wrap hh-pos-scope-grid">
              <motion.article
                className="hh-pos-card hh-pos-card-now"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 id="hh-pos-scope-title">
                  <Bi en="What you can do today" sw="Unachoweza kufanya leo" />
                </h2>
                <ul>
                  <li>
                    <Bi
                      en="Record cash, M-Pesa and credit at the counter."
                      sw="Rekodi pesa, M-Pesa na deni kwenye kaunta."
                    />
                  </li>
                  <li>
                    <Bi
                      en="Try the sample till on this page. It is a demo, not your live shop."
                      sw="Jaribu kaunta ya mfano kwenye ukurasa huu. Ni mfano, si duka lako halisi."
                    />
                  </li>
                  <li>
                    <Bi
                      en="Keep selling on NakuruHub listings. POS does not use that catalogue."
                      sw="Endelea kuuza kwenye matangazo ya NakuruHub. POS haitumii katalogi hiyo."
                    />
                  </li>
                </ul>
              </motion.article>
              <motion.article
                className="hh-pos-card hh-pos-card-later"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2>
                  <Bi en="Coming later" sw="Kitakuja baadaye" />
                </h2>
                <p>
                  <Bi en="Not available yet." sw="Bado haipatikani." />
                </p>
                <ul>
                  <li>
                    <Bi
                      en="One catalogue shared between listings and the till."
                      sw="Katalogi moja kati ya matangazo na kaunta."
                    />
                  </li>
                  <li>
                    <Bi
                      en="M-Pesa on a Hub listing, and chats in one inbox."
                      sw="M-Pesa kwenye tangazo la Hub, na mazungumzo sehemu moja."
                    />
                  </li>
                </ul>
              </motion.article>
            </div>
          </section>
        </main>
        <HubFooter />
      </div>
    </LandingLangProvider>
  );
}
