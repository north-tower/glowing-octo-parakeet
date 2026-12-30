"use client";

import Link from "next/link";
import { useEffect, useState, type RefObject } from "react";
import { IconChevronLeft, IconHeart } from "@/components/app/icons/LineIcons";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  title: string;
  backHref: string;
  saved: boolean;
  onSave: () => void;
  /** The bar appears once this element has scrolled above the viewport. */
  galleryRef: RefObject<HTMLElement | null>;
};

export function ProductTopBar({
  lang,
  title,
  backHref,
  saved,
  onSave,
  galleryRef,
}: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = galleryRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    io.observe(node);
    return () => io.disconnect();
  }, [galleryRef]);

  return (
    <div
      className={visible ? "pd-topbar is-visible" : "pd-topbar"}
      role="region"
      aria-label={homeCopy("productTopBarAria", lang)}
      inert={!visible}
    >
      <Link
        href={backHref}
        className="pd-topbar-btn"
        aria-label={homeCopy("productBackAria", lang)}
      >
        <IconChevronLeft size={22} />
      </Link>
      <p className="pd-topbar-title">{title}</p>
      <button
        type="button"
        className={`pd-topbar-btn${saved ? " pd-icon-btn--saved" : ""}`}
        aria-pressed={saved}
        aria-label={homeCopy(
          saved ? "productUnsaveAria" : "productSaveAria",
          lang,
        )}
        onClick={onSave}
      >
        <IconHeart size={22} />
      </button>
    </div>
  );
}
