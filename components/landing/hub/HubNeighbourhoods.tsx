"use client";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Bi } from "@/components/landing/Bi";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { neighbourhoodMovingCards } from "@/lib/landing/neighbourhood-cards";
import { usePrefersReducedMotion } from "@/lib/landing/prefers-reduced-motion";

const ITEMS = neighbourhoodMovingCards();

function StaticHoods() {
  return (
    <div className="hh-wrap">
      <ul className="hh-hoods-static">
        {ITEMS.map((item) => (
          <li key={item.name}>
            <Link className="hh-hood-card" href={item.href}>
              <strong>{item.name}</strong>
              <span>{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HubNeighbourhoods() {
  const reduce = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [motionOn, setMotionOn] = useState(false);

  useEffect(() => {
    setMotionOn(!reduce);
  }, [reduce]);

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
          {motionOn ? (
            <button
              type="button"
              className="hh-tool"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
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
          ) : null}
        </div>
      </div>
      {motionOn ? (
        <InfiniteMovingCards
          items={ITEMS}
          direction="left"
          speed="slow"
          pauseOnHover
          paused={paused}
          className="hh-hoods-scroller"
        />
      ) : (
        <StaticHoods />
      )}
    </section>
  );
}
