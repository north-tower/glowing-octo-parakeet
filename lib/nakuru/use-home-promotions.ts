"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/nakuru/api";
import type { HomeHeroPromotion } from "@/lib/nakuru/home-promotions";

const CACHE_TTL_MS = 30_000;

type CacheEntry = {
  at: number;
  rows: HomeHeroPromotion[];
};

let promoCache: CacheEntry | null = null;
let promoInflight: Promise<HomeHeroPromotion[]> | null = null;

export function seedPromotionsCache(rows: HomeHeroPromotion[]): void {
  promoCache = { at: Date.now(), rows };
}

function cachedPromotions(): HomeHeroPromotion[] | null {
  if (promoCache && Date.now() - promoCache.at < CACHE_TTL_MS) {
    return promoCache.rows;
  }
  return null;
}

async function fetchPromotionsCached(): Promise<HomeHeroPromotion[]> {
  const hit = cachedPromotions();
  if (hit) return hit;
  if (promoInflight) return promoInflight;

  promoInflight = apiFetch<HomeHeroPromotion[]>("/api/home/promotions", {
    skipAuthRetry: true,
    credentials: "omit",
  })
    .then((rows) => {
      const next = Array.isArray(rows) ? rows : [];
      promoCache = { at: Date.now(), rows: next };
      return next;
    })
    .catch(() => {
      promoCache = { at: Date.now(), rows: [] };
      return [];
    })
    .finally(() => {
      promoInflight = null;
    });

  return promoInflight;
}

export function useHomePromotions(enabled: boolean) {
  const initial = enabled ? cachedPromotions() : null;
  const [promotions, setPromotions] = useState<HomeHeroPromotion[]>(
    () => initial ?? [],
  );
  const [loaded, setLoaded] = useState(!!initial || !enabled);

  useEffect(() => {
    if (!enabled) return;

    const hit = cachedPromotions();
    if (hit) {
      setPromotions(hit);
      setLoaded(true);
      return;
    }

    let cancelled = false;
    void fetchPromotionsCached().then((rows) => {
      if (!cancelled) {
        setPromotions(rows);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { promotions, loaded };
}
