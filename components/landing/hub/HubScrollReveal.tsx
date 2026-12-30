"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/landing/prefers-reduced-motion";

type Props = {
  children: ReactNode;
};

export function HubScrollReveal({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"ready" | "wait" | "in">("ready");

  useEffect(() => {
    if (reduce) {
      setPhase("ready");
      return;
    }
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("in");
          io.disconnect();
          return;
        }
        setPhase((current) => (current === "in" ? current : "wait"));
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div
      ref={ref}
      className={
        phase === "wait"
          ? "hh-lc-reveal is-wait"
          : phase === "in"
            ? "hh-lc-reveal is-in"
            : "hh-lc-reveal"
      }
    >
      {children}
    </div>
  );
}
