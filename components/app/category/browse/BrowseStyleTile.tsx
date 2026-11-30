"use client";

import Link from "next/link";
import Image from "next/image";
import { LayoutGrid } from "lucide-react";
import type { ReactNode } from "react";
import {
  CATEGORY_TINT_CLASSES,
  type CategoryTint,
} from "@/components/app/category/browse/categories";
import { presentationForSlug } from "@/lib/nakuru/category-presentation";

type VisualProps = {
  label: string;
  tint: CategoryTint;
  image?: string | null;
  count?: string;
  selected?: boolean;
  /** Resolved inside this client module so RSC never receives a Lucide constructor. */
  presentationSlug?: string;
  children?: ReactNode;
};

function TileIcon({
  presentationSlug,
  children,
}: {
  presentationSlug?: string;
  children?: ReactNode;
}) {
  if (children) return children;
  if (!presentationSlug) {
    return <LayoutGrid size={22} strokeWidth={1.75} />;
  }
  const Icon = presentationForSlug(presentationSlug).icon;
  return <Icon size={22} strokeWidth={1.75} />;
}

function TileBody({
  label,
  tint,
  image,
  count,
  presentationSlug,
  children,
}: Omit<VisualProps, "selected">) {
  const tintMod = CATEGORY_TINT_CLASSES[tint];
  return (
    <>
      <span
        className={`browse-tile__icon browse-tile__icon--${tintMod}${image ? " browse-tile__icon--photo" : ""}`}
        aria-hidden
      >
        {image ? (
          <Image
            src={image}
            alt=""
            width={56}
            height={56}
            sizes="56px"
            className="browse-tile__photo"
            draggable={false}
          />
        ) : (
          <TileIcon presentationSlug={presentationSlug}>{children}</TileIcon>
        )}
      </span>
      <span className="browse-tile__label">{label}</span>
      {count ? <span className="browse-tile__count">{count}</span> : null}
    </>
  );
}

type LinkProps = VisualProps & {
  href: string;
  ariaLabel?: string;
};

type ButtonProps = VisualProps & {
  onActivate: () => void;
  ariaLabel?: string;
};

export function BrowseStyleTileLink({
  href,
  label,
  tint,
  image,
  count,
  selected = false,
  ariaLabel,
  presentationSlug,
  children,
}: LinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel ?? label}
      aria-current={selected ? "page" : undefined}
      className={selected ? "browse-tile browse-tile--selected" : "browse-tile"}
    >
      <TileBody
        label={label}
        tint={tint}
        image={image}
        count={count}
        presentationSlug={presentationSlug}
      >
        {children}
      </TileBody>
    </Link>
  );
}

export function BrowseStyleTileButton({
  label,
  tint,
  image,
  count,
  onActivate,
  ariaLabel,
  presentationSlug,
  children,
}: ButtonProps) {
  return (
    <button
      type="button"
      className="browse-tile"
      aria-label={ariaLabel ?? label}
      onClick={onActivate}
    >
      <TileBody
        label={label}
        tint={tint}
        image={image}
        count={count}
        presentationSlug={presentationSlug}
      >
        {children}
      </TileBody>
    </button>
  );
}
