import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Render as a list; children must then be `<li>` elements. */
  as?: "div" | "ul";
  loading?: boolean;
};

export function ListingGrid({
  children,
  className = "",
  as: Tag = "div",
  loading,
}: Props) {
  return (
    <Tag
      className={`lc-grid${className ? ` ${className}` : ""}`}
      aria-busy={loading || undefined}
      aria-label={loading ? "Loading listings" : undefined}
    >
      {children}
    </Tag>
  );
}
