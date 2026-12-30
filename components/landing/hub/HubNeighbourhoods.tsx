"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Bi } from "@/components/landing/Bi";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { neighbourhoodMovingCards } from "@/lib/landing/neighbourhood-cards";
import { usePrefersReducedMotion } from "@/lib/landing/prefers-reduced-motion";

const ITEMS = neighbourhoodMovingCards();

export function HubNeighbourhoods() {
  const reduce = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section className="hh-hoods" aria-labelledby="hh-hoods-title">
      <div className="hh-wrap">
        <div className="hh-section-head">
          <div>
            <p className="hh-kicker">
              <Bi en="Around Nakuru" sw="Kuzunguka Nakuru" />
            </p>
            <h2 id="hh-hoods-title">
              <Bi en="Browse by neighbourhood" sw="Tafuta kwa mtaa" />
            </h2>
          </div>
          <button
            type="button"
            className="hh-tool hh-hoods-pause"
            aria-pressed={paused || reduce}
            onClick={() => setPaused((value) => !value)}
            hidden={reduce}
          >
            {paused ? (
              <Play size={15} strokeWidth={1.75} aria-hidden />
            ) : (
              <Pause size={15} strokeWidth={1.75} aria-hidden />
            )}
            <Bi
              en={paused ? "Play neighbourhoods" : "Pause neighbourhoods"}
              sw={paused ? "Cheza mitaa" : "Simamisha mitaa"}
            />
          </button>
        </div>
      </div>
      <InfiniteMovingCards
        items={ITEMS}
        direction="left"
        speed="slow"
        pauseOnHover
        paused={paused || reduce}
        className="hh-hoods-scroller"
      />
    </section>
  );
}
