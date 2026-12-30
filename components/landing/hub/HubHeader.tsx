"use client";

import { Heart, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bi } from "@/components/landing/Bi";
import { BRAND_LOGO_MARK, BRAND_NAME, BRAND_TAGLINE } from "@/lib/nakuru/brand";

const NAV = [
  { href: "/app", en: "Explore", sw: "Gundua" },
  { href: "/category/real-estate", en: "Property", sw: "Mali" },
  { href: "/category/vehicles", en: "Motors", sw: "Magari" },
  { href: "/category/services", en: "Services", sw: "Huduma" },
  { href: "/pos", en: "POS", sw: "POS" },
  { href: "/#explore", en: "What's on", sw: "Kilichopo" },
] as const;

function SearchLink({ href }: { href: string }) {
  const content = (
    <>
      <Search size={18} strokeWidth={1.75} aria-hidden />
      <span>
        <Bi en="Search" sw="Tafuta" />
      </span>
    </>
  );
  if (href.startsWith("#")) {
    return (
      <a className="hh-icon-link" href={href} aria-label="Search listings">
        {content}
      </a>
    );
  }
  return (
    <Link className="hh-icon-link" href={href} aria-label="Search listings">
      {content}
    </Link>
  );
}

export function HubHeader({
  searchHref = "#hero-search",
}: {
  searchHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div className="hh-topbar">
        <div className="hh-wrap hh-topbar-inner">
          <p>
            <Bi
              en="Nakuru's marketplace, all in one place"
              sw="Soko la Nakuru, mahali pamoja"
            />
          </p>
          <p>
            <Bi
              en="Discover local. Shop around. Nakuru."
              sw="Gundua nyumbani. Nunua karibu. Nakuru."
            />
          </p>
        </div>
      </div>
      <header className="hh-header">
        <div className="hh-wrap hh-header-inner">
          <Link className="hh-brand" href="/" aria-label={BRAND_NAME}>
            <span className="hh-brand-mark">
              <Image
                src={BRAND_LOGO_MARK}
                alt=""
                width={40}
                height={40}
                preload
              />
            </span>
            <span className="hh-brand-copy">
              <strong>
                nakuru<span>hub</span>
              </strong>
              <em className="hh-brand-tagline">{BRAND_TAGLINE}</em>
            </span>
          </Link>
          <nav className={open ? "hh-nav is-open" : "hh-nav"} aria-label="Site">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <Bi en={item.en} sw={item.sw} />
              </Link>
            ))}
          </nav>
          <div className="hh-header-actions">
            <SearchLink href={searchHref} />
            <Link className="hh-icon-link" href="/app?tab=acc" aria-label="Saved listings">
              <Heart size={18} strokeWidth={1.75} aria-hidden />
              <span>
                <Bi en="Saved" sw="Vilivyohifadhiwa" />
              </span>
            </Link>
            <Link className="hh-text-link" href="/auth/sign-in">
              <Bi en="Sign in" sw="Ingia" />
            </Link>
            <Link className="hh-btn hh-btn-dark" href="/app?start=vendor">
              <Bi en="Post a listing" sw="Weka tangazo" />
            </Link>
            <button
              type="button"
              className="hh-menu-btn"
              aria-expanded={open}
              aria-controls="hh-mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X size={20} strokeWidth={1.75} aria-hidden />
              ) : (
                <Menu size={20} strokeWidth={1.75} aria-hidden />
              )}
            </button>
          </div>
        </div>
        {open ? (
          <nav id="hh-mobile-nav" className="hh-mobile-nav" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <Bi en={item.en} sw={item.sw} />
              </Link>
            ))}
            <Link href="/auth/sign-in" onClick={() => setOpen(false)}>
              <Bi en="Sign in" sw="Ingia" />
            </Link>
            <Link href="/app?start=vendor" onClick={() => setOpen(false)}>
              <Bi en="Post a listing" sw="Weka tangazo" />
            </Link>
          </nav>
        ) : null}
      </header>
    </>
  );
}
