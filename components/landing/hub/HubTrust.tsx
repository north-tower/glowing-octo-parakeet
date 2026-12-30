"use client";

import { MapPin, MessageCircle, ShieldCheck, Store } from "lucide-react";
import { Bi } from "@/components/landing/Bi";

const ITEMS = [
  {
    icon: ShieldCheck,
    en: "Shop with confidence",
    sw: "Nunua kwa ujasiri",
    hintEn: "Local sellers, with verified badges where checked",
    hintSw: "Wauzaji wa ndani, na beji zilizothibitishwa pale zilipokaguliwa",
  },
  {
    icon: MapPin,
    en: "Discover close by",
    sw: "Gundua karibu",
    hintEn: "Find what you need around Nakuru",
    hintSw: "Pata unachohitaji kuzunguka Nakuru",
  },
  {
    icon: MessageCircle,
    en: "Talk directly",
    sw: "Ongea moja kwa moja",
    hintEn: "Contact sellers and service providers",
    hintSw: "Wasiliana na wauzaji na watoa huduma",
  },
  {
    icon: Store,
    en: "Local opportunity",
    sw: "Fursa ya ndani",
    hintEn: "List once and reach nearby buyers",
    hintSw: "Weka tangazo na ufikie wanunuzi wa karibu",
  },
] as const;

export function HubTrust() {
  return (
    <section className="hh-trust" aria-label="Why NakuruHub">
      <div className="hh-wrap">
        <div className="hh-trust-grid">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.en} className="hh-trust-item">
                <span className="hh-trust-icon" aria-hidden>
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <div>
                  <h3>
                    <Bi en={item.en} sw={item.sw} />
                  </h3>
                  <p>
                    <Bi en={item.hintEn} sw={item.hintSw} />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
