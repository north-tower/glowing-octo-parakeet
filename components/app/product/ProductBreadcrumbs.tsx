"use client";

import { ChevronRight, Heart, Share2 } from "lucide-react";
import Link from "next/link";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";
import type { BreadcrumbCategory } from "@/lib/nakuru/listing-breadcrumb";

type Props = {
  lang: LandingLang;
  title: string;
  category: BreadcrumbCategory;
  saved: boolean;
  onShare: () => void;
  onSave: () => void;
};

function Separator() {
  return (
    <ChevronRight
      className="pd-crumbs-sep"
      size={14}
      strokeWidth={1.75}
      aria-hidden
    />
  );
}

/** Desktop row under the site header: breadcrumbs plus share and save. */
export function ProductBreadcrumbs({
  lang,
  title,
  category,
  saved,
  onShare,
  onSave,
}: Props) {
  return (
    <div className="hh-wrap pd-crumbs-row">
      <nav
        className="pd-crumbs"
        aria-label={homeCopy("productBreadcrumbAria", lang)}
      >
        <ol>
          <li>
            <Link href="/">{homeCopy("navHome", lang)}</Link>
            <Separator />
          </li>
          <li>
            <Link href={category.href}>
              {lang === "sw" ? category.sw : category.en}
            </Link>
            <Separator />
          </li>
          <li className="pd-crumbs-current">
            <span aria-current="page">{title}</span>
          </li>
        </ol>
      </nav>
      <div className="pd-crumbs-tools">
        <button
          type="button"
          className="hh-tool"
          aria-label={homeCopy("productShareAria", lang)}
          onClick={onShare}
        >
          <Share2 size={15} strokeWidth={1.75} aria-hidden />
          {homeCopy("productShare", lang)}
        </button>
        <button
          type="button"
          className={saved ? "hh-tool is-on" : "hh-tool"}
          aria-pressed={saved}
          aria-label={homeCopy(
            saved ? "productUnsaveAria" : "productSaveAria",
            lang,
          )}
          onClick={onSave}
        >
          <Heart
            size={15}
            strokeWidth={1.75}
            fill={saved ? "currentColor" : "none"}
            aria-hidden
          />
          {homeCopy(saved ? "navSaved" : "productSave", lang)}
        </button>
      </div>
    </div>
  );
}
