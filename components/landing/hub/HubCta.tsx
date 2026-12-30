"use client";

import { ArrowRight, Check, Store } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bi } from "@/components/landing/Bi";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import { Spotlight } from "@/components/ui/spotlight";
import { usePrefersReducedMotion } from "@/lib/landing/prefers-reduced-motion";

function SellerCtaButton() {
  const reduce = usePrefersReducedMotion();
  const [motionOn, setMotionOn] = useState(false);

  useEffect(() => {
    setMotionOn(!reduce);
  }, [reduce]);

  const label = (
    <>
      <Bi en="List something today" sw="Weka kitu leo" />
      <ArrowRight size={16} strokeWidth={2} aria-hidden />
    </>
  );

  if (!motionOn) {
    return (
      <Link className="hh-btn hh-btn-gold" href="/app?start=vendor">
        {label}
      </Link>
    );
  }

  return (
    <MovingBorderButton
      as={Link}
      href="/app?start=vendor"
      borderRadius="12px"
      duration={3500}
      containerClassName="hh-cta-moving"
      className="hh-btn hh-btn-gold hh-cta-moving-inner"
      borderClassName="hh-cta-moving-glow"
    >
      {label}
    </MovingBorderButton>
  );
}

export function HubCta() {
  return (
    <section className="hh-cta" aria-labelledby="hh-cta-title">
      <div className="hh-wrap">
        <div className="hh-cta-panel">
          <Spotlight
            className="hh-cta-spotlight -top-40 left-0 md:-top-20 md:left-60"
            fill="#f0c75a"
          />
          <div className="hh-cta-copy">
            <p className="hh-kicker hh-kicker-on-dark">
              <Bi en="Grow with NakuruHub" sw="Kua na NakuruHub" />
            </p>
            <h2 id="hh-cta-title">
              <Bi en="Your business deserves" sw="Biashara yako inastahili" />
              <span>
                <Bi en="to be discovered." sw="kugunduliwa." />
              </span>
            </h2>
            <p>
              <Bi
                en="Put your products, property or services in front of people who are looking. Create a listing and start connecting."
                sw="Weka bidhaa, mali au huduma mbele ya watu wanaotafuta. Tengeneza tangazo na uanze kuungana."
              />
            </p>
            <SellerCtaButton />
            <ul className="hh-cta-points">
              <li>
                <Check size={14} strokeWidth={2} aria-hidden />
                <Bi en="Free to join listing" sw="Kujiunga ni bure" />
              </li>
              <li>
                <Check size={14} strokeWidth={2} aria-hidden />
                <Bi en="Local customers waiting" sw="Wanunuzi wa ndani wanasubiri" />
              </li>
            </ul>
          </div>
          <div className="hh-cta-art" aria-hidden>
            <span className="hh-cta-store">
              <Store size={42} strokeWidth={1.5} />
            </span>
            <p>
              <Bi
                en="Your next customer is out there."
                sw="Mteja wako ajaye yuko nje."
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
