"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { recordProductOpen } from "@/lib/nakuru/pwa-engage";
import { persistDetailNavTab } from "@/lib/nakuru/detail-nav-tab";

type Props = {
  href: string;
  className?: string;
  id: number | string;
  children: ReactNode;
};

export function ListingCardTrackLink({ href, className, id, children }: Props) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        persistDetailNavTab("home");
        recordProductOpen(id);
        window.dispatchEvent(new Event("nh:engage"));
      }}
    >
      {children}
    </Link>
  );
}
