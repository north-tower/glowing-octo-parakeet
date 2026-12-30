"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type InfiniteMovingCardItem = {
  quote: string;
  name: string;
  title: string;
  href?: string;
};

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  paused = false,
  className,
}: {
  items: InfiniteMovingCardItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  paused?: boolean;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    node.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse",
    );
    node.style.setProperty(
      "--animation-duration",
      speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s",
    );
    setStart(true);
  }, [direction, speed]);

  const loop = [...items, ...items];

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
        className,
      )}
    >
      <ul
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-scroll",
          pauseOnHover &&
            "hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] active:[animation-play-state:paused]",
          paused && "[animation-play-state:paused]",
        )}
      >
        {loop.map((item, idx) => {
          const inner = (
            <>
              <span className="text-base font-semibold text-[var(--hh-ink,#16382b)]">
                {item.name}
              </span>
              <span className="mt-1 text-sm text-[var(--hh-mut,#56665f)]">
                {item.title || item.quote}
              </span>
            </>
          );
          return (
            <li
              className="relative w-[220px] max-w-full shrink-0 rounded-2xl border border-[var(--hh-line,#e4ddd0)] bg-[var(--hh-card,#fff)] px-5 py-5 md:w-[240px]"
              key={`${item.name}-${idx}`}
            >
              {item.href ? (
                <Link
                  className="flex h-full min-h-[4.5rem] flex-col justify-center"
                  href={item.href}
                >
                  {inner}
                </Link>
              ) : (
                <div className="flex h-full min-h-[4.5rem] flex-col justify-center">
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
