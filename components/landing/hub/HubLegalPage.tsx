"use client";

import { LandingLangProvider } from "@/components/landing/LandingLangContext";
import { Bi } from "@/components/landing/Bi";
import { HubFooter } from "@/components/landing/hub/HubFooter";
import { HubHeader } from "@/components/landing/hub/HubHeader";

type Section = {
  titleEn: string;
  titleSw: string;
  bodyEn: string;
  bodySw: string;
};

type Props = {
  titleEn: string;
  titleSw: string;
  introEn: string;
  introSw: string;
  sections: Section[];
};

export function HubLegalPage({
  titleEn,
  titleSw,
  introEn,
  introSw,
  sections,
}: Props) {
  return (
    <LandingLangProvider>
      <div className="hub-home">
        <a className="hh-skip" href="#main-content">
          <Bi en="Skip to content" sw="Ruka hadi maudhui" />
        </a>
        <HubHeader />
        <main id="main-content" className="hh-legal">
          <div className="hh-wrap">
            <h1>
              <Bi en={titleEn} sw={titleSw} />
            </h1>
            <p>
              <Bi en={introEn} sw={introSw} />
            </p>
            {sections.map((section) => (
              <section key={section.titleEn}>
                <h2>
                  <Bi en={section.titleEn} sw={section.titleSw} />
                </h2>
                <p>
                  <Bi en={section.bodyEn} sw={section.bodySw} />
                </p>
              </section>
            ))}
          </div>
        </main>
        <HubFooter />
      </div>
    </LandingLangProvider>
  );
}
