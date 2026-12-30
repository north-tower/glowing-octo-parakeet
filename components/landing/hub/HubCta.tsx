"use client";

import { ArrowRight, Check, Store } from "lucide-react";
import Link from "next/link";
import { Bi } from "@/components/landing/Bi";

export function HubCta() {
  return (
    <section className="hh-cta" aria-labelledby="hh-cta-title">
      <div className="hh-wrap">
        <div className="hh-cta-panel">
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
            <Link className="hh-btn hh-btn-gold" href="/app?start=vendor">
              <Bi en="List something today" sw="Weka kitu leo" />
              <ArrowRight size={16} strokeWidth={2} aria-hidden />
            </Link>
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
