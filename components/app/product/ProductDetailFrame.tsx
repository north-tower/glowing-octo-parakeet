"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { usePwaInstall } from "@/components/app/pwa/InstallProvider";
import { Bi } from "@/components/landing/Bi";
import { LandingLangProvider } from "@/components/landing/LandingLangContext";
import { HubFooter } from "@/components/landing/hub/HubFooter";
import { HubHeader } from "@/components/landing/hub/HubHeader";

/** Home page chrome around the product detail route. */
export function ProductDetailFrame({ children }: { children: ReactNode }) {
  const { setLang } = usePwaInstall();

  // Scoped to while this route is visible; Next keeps hidden routes mounted.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-pd-page", "");
    return () => root.removeAttribute("data-pd-page");
  }, []);

  return (
    <LandingLangProvider onLangChange={setLang}>
      <div className="hub-home hub-detail">
        <a className="hh-skip" href="#v">
          <Bi en="Skip to content" sw="Ruka hadi maudhui" />
        </a>
        <div className="pd-site-header">
          <HubHeader searchHref="/#hero-search" />
        </div>
        <main id="v" className="pd-main">
          {children}
        </main>
        <HubFooter />
      </div>
    </LandingLangProvider>
  );
}
