"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

type LabelProps = {
  label: string;
};

function PostAdTileBody({ label }: LabelProps) {
  return (
    <>
      <span className="browse-tile__icon browse-tile__icon--post-ad" aria-hidden>
        <Plus size={32} strokeWidth={2.25} />
      </span>
      <span className="browse-tile__label">{label}</span>
    </>
  );
}

type LinkProps = LabelProps & {
  href: string;
};

export function PostAdCategoryTileLink({ href, label }: LinkProps) {
  return (
    <Link
      href={href}
      className="browse-tile browse-tile--compact browse-tile--post-ad"
      aria-label={label}
    >
      <PostAdTileBody label={label} />
    </Link>
  );
}

type ButtonProps = LabelProps & {
  onActivate: () => void;
};

export function PostAdCategoryTileButton({ label, onActivate }: ButtonProps) {
  return (
    <button
      type="button"
      className="browse-tile browse-tile--compact browse-tile--post-ad"
      aria-label={label}
      onClick={onActivate}
    >
      <PostAdTileBody label={label} />
    </button>
  );
}