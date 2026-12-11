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

export type BrowseTileVariant = "card" | "compact";

type VisualProps = {
  label: string;
  tint: CategoryTint;
  image?: string | null;
  count?: string;
  selected?: boolean;
  variant?: BrowseTileVariant;
  imagePriority?: boolean;
  /** Resolved inside this client module so RSC never receives a Lucide constructor. */
  presentationSlug?: string;
  children?: ReactNode;
};

function tileClassName(selected: boolean | undefined, variant: BrowseTileVariant) {
  const base = variant === "compact" ? "browse-tile browse-tile--compact" : "browse-tile";
  return selected ? `${base} browse-tile--selected` : base;
}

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

function tileImageSrc(
  image: string | null | undefined,
  presentationSlug?: string,
): string | null {
  if (image) return image;
  if (!presentationSlug) return null;
  return presentationForSlug(presentationSlug).image;
}

function TileBody({
  label,
  tint,
  image,
  count,
  imagePriority = false,
  presentationSlug,
  children,
}: Omit<VisualProps, "selected">) {
  const tintMod = CATEGORY_TINT_CLASSES[tint];
  const photoSrc = tileImageSrc(image, presentationSlug);
  return (
    <>
      <span
        className={`browse-tile__icon browse-tile__icon--${tintMod}${photoSrc ? " browse-tile__icon--photo" : ""}`}
        aria-hidden
      >
        {photoSrc ? (
          <Image
            src={photoSrc}
            alt=""
            width={80}
            height={80}
            sizes="64px"
            className="browse-tile__photo"
            priority={imagePriority}
            unoptimized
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
  variant = "card",
  ariaLabel,
  imagePriority,
  presentationSlug,
  children,
}: LinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel ?? label}
      aria-current={selected ? "page" : undefined}
      className={tileClassName(selected, variant)}
    >
      <TileBody
        label={label}
        tint={tint}
        image={image}
        count={count}
        imagePriority={imagePriority}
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
  variant = "card",
  imagePriority,
  onActivate,
  ariaLabel,
  presentationSlug,
  children,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={tileClassName(undefined, variant)}
      aria-label={ariaLabel ?? label}
      onClick={onActivate}
    >
      <TileBody
        label={label}
        tint={tint}
        image={image}
        count={count}
        imagePriority={imagePriority}
        presentationSlug={presentationSlug}
      >
        {children}
      </TileBody>
    </button>
  );
}
