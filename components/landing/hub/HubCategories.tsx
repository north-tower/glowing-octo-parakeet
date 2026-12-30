"use client";

import {
  BedDouble,
  Briefcase,
  Building2,
  Car,
  ChevronRight,
  Handshake,
  ShoppingBag,
  UtensilsCrossed,
  CalendarDays,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { Bi } from "@/components/landing/Bi";

const CARDS = [
  {
    href: "/category/real-estate",
    icon: Building2,
    en: "Property",
    sw: "Mali",
    hintEn: "Homes, land and plots",
    hintSw: "Nyumba, ardhi na viwanja",
  },
  {
    href: "/category/vehicles",
    icon: Car,
    en: "Vehicles",
    sw: "Magari",
    hintEn: "Cars, bikes and parts",
    hintSw: "Magari, pikipiki na vipuri",
  },
  {
    href: "/app?tab=cat",
    icon: ShoppingBag,
    en: "Shopping",
    sw: "Ununuzi",
    hintEn: "Phones, fashion and more",
    hintSw: "Simu, mitindo na zaidi",
  },
  {
    href: "/category/services",
    icon: Handshake,
    en: "Services",
    sw: "Huduma",
    hintEn: "Local experts near you",
    hintSw: "Wataalamu wa karibu",
  },
  {
    href: "/category/jobs",
    icon: Briefcase,
    en: "Jobs",
    sw: "Kazi",
    hintEn: "Work around Nakuru",
    hintSw: "Kazi kuzunguka Nakuru",
  },
  {
    href: "/category/hobbies-art-sport",
    icon: CalendarDays,
    en: "Events",
    sw: "Matukio",
    hintEn: "What's happening locally",
    hintSw: "Kinachoendelea karibu",
  },
  {
    href: "/category/stays",
    icon: BedDouble,
    en: "Stays",
    sw: "Malazi",
    hintEn: "Hotels and BnBs",
    hintSw: "Hoteli na BnB",
  },
  {
    href: "/category/agriculture-and-foodstuff",
    icon: UtensilsCrossed,
    en: "Food",
    sw: "Chakula",
    hintEn: "Fresh produce and meals",
    hintSw: "Mazao na milo",
  },
  {
    href: "/pos",
    icon: Wallet,
    en: "NakuruHub POS",
    sw: "NakuruHub POS",
    hintEn: "Till for the counter — a separate product",
    hintSw: "Kaunta — bidhaa tofauti",
    featured: true,
  },
] as const;

export function HubCategories() {
  return (
    <section className="hh-cats" id="categories" aria-labelledby="hh-cats-title">
      <div className="hh-wrap">
        <div className="hh-section-head">
          <div>
            <p className="hh-kicker">
              <Bi en="Explore NakuruHub" sw="Gundua NakuruHub" />
            </p>
            <h2 id="hh-cats-title">
              <Bi en="What brings you here?" sw="Umekuja kutafuta nini?" />
            </h2>
          </div>
          <Link className="hh-text-cta" href="/app?tab=cat">
            <Bi en="View everything" sw="Ona yote" />
            <ChevronRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
        <ul className="hh-cat-grid">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <li
                key={card.en}
                className={"featured" in card && card.featured ? "hh-cat-pos" : undefined}
              >
                <Link className="hh-cat-card" href={card.href}>
                  <span className="hh-cat-icon" aria-hidden>
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="hh-cat-copy">
                    <strong>
                      <Bi en={card.en} sw={card.sw} />
                    </strong>
                    <em>
                      <Bi en={card.hintEn} sw={card.hintSw} />
                    </em>
                  </span>
                  <ChevronRight
                    className="hh-cat-arrow"
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
