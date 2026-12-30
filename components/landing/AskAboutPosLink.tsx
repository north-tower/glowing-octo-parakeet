"use client";

import { useEffect, useState } from "react";
import { Bi } from "@/components/landing/Bi";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import { usePrefersReducedMotion } from "@/lib/landing/prefers-reduced-motion";
import { posWhatsAppDemoHref } from "@/lib/seo/pos-url";

const LABEL = <Bi en="Ask about NakuruHub POS" sw="Uliza kuhusu NakuruHub POS" />;

type Props = {
  className?: string;
};

export function AskAboutPosLink({ className }: Props) {
  const href = posWhatsAppDemoHref("/pos");
  const reduce = usePrefersReducedMotion();
  const [motionOn, setMotionOn] = useState(false);

  useEffect(() => {
    setMotionOn(!reduce);
  }, [reduce]);

  if (!href) {
    return (
      <button type="button" className={className} disabled>
        {LABEL}
      </button>
    );
  }

  if (!motionOn) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="ask-pos"
      >
        {LABEL}
      </a>
    );
  }

  return (
    <MovingBorderButton
      as="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="ask-pos"
      borderRadius="12px"
      duration={3500}
      containerClassName="hh-pos-ask-moving"
      className={className}
      borderClassName="hh-cta-moving-glow"
    >
      {LABEL}
    </MovingBorderButton>
  );
}
