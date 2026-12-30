"use client";

import { useEffect, useState } from "react";
import { FlipWords } from "@/components/ui/flip-words";
import { useLandingLang } from "@/components/landing/LandingLangContext";
import { usePrefersReducedMotion } from "@/lib/landing/prefers-reduced-motion";

const WORDS_EN = ["a home", "a car", "a fundi"] as const;
const WORDS_SW = ["nyumba", "gari", "fundi"] as const;

export function HubFlipHeadline() {
  const { lang } = useLandingLang();
  const reduce = usePrefersReducedMotion();
  const [animate, setAnimate] = useState(false);
  const words = [...(lang === "sw" ? WORDS_SW : WORDS_EN)];

  useEffect(() => {
    setAnimate(!reduce);
  }, [reduce]);

  return (
    <span className="hh-flip">
      <span className="hh-flip-sizer" aria-hidden>
        {words.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </span>
      {animate ? (
        <FlipWords words={words} className="hh-flip-live" duration={2800} />
      ) : (
        <span className="hh-flip-live">{words[0]}</span>
      )}
    </span>
  );
}
