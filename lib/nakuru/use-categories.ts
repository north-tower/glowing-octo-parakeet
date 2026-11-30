"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/nakuru/api";
import {
  OFFICIAL_DIRECTORY_FALLBACK,
  type DirectoryCategory,
} from "@/lib/nakuru/data/category-directory";
import {
  type CategoryPublicApiRow,
} from "@/lib/nakuru/home-bootstrap";

export type { CategoryPublicApiRow };

const CACHE_TTL_MS = 30_000;

type CacheEntry = {
  at: number;
  rows: DirectoryCategory[];
};

let categoryCache: CacheEntry | null = null;
let categoryInflight: Promise<DirectoryCategory[]> | null = null;

function mapApiRow(row: CategoryPublicApiRow): DirectoryCategory {
  return {
    slug: row.slug,
    label: row.label,
    kind: row.kind,
    listingMode: row.listingMode,
    visible: true,
    openForApply: row.openForApply,
    sortOrder: row.sortOrder,
    parentSlug: row.parentSlug ?? null,
    depth: row.depth ?? 0,
    hasChildren: row.hasChildren ?? false,
  };
}

export function seedCategoriesCache(rows: CategoryPublicApiRow[]): void {
  categoryCache = {
    at: Date.now(),
    rows: rows.map(mapApiRow),
  };
}

function cachedCategories(): DirectoryCategory[] | null {
  if (categoryCache && Date.now() - categoryCache.at < CACHE_TTL_MS) {
    return categoryCache.rows;
  }
  return null;
}

async function fetchCategoriesCached(): Promise<DirectoryCategory[]> {
  const hit = cachedCategories();
  if (hit) return hit;
  if (categoryInflight) return categoryInflight;

  categoryInflight = apiFetch<CategoryPublicApiRow[]>("/api/categories", {
    skipAuthRetry: true,
    credentials: "omit",
  })
    .then((data) => {
      const rows = Array.isArray(data)
        ? data.map(mapApiRow)
        : OFFICIAL_DIRECTORY_FALLBACK;
      categoryCache = { at: Date.now(), rows };
      return rows;
    })
    .catch(() => {
      categoryCache = {
        at: Date.now(),
        rows: OFFICIAL_DIRECTORY_FALLBACK,
      };
      return OFFICIAL_DIRECTORY_FALLBACK;
    })
    .finally(() => {
      categoryInflight = null;
    });

  return categoryInflight;
}

export function useCategories(): {
  rows: DirectoryCategory[];
  loading: boolean;
  upsertRow: (row: CategoryPublicApiRow) => void;
} {
  const initial = cachedCategories();
  const [rows, setRows] = useState<DirectoryCategory[]>(
    () => initial ?? OFFICIAL_DIRECTORY_FALLBACK,
  );
  const [loading, setLoading] = useState(!initial);

  const upsertRow = useCallback((row: CategoryPublicApiRow) => {
    const mapped = mapApiRow(row);
    setRows((prev) => {
      const idx = prev.findIndex((r) => r.slug === mapped.slug);
      const next =
        idx >= 0
          ? [...prev.slice(0, idx), mapped, ...prev.slice(idx + 1)]
          : [...prev, mapped];
      const sorted = [...next].sort((a, b) => a.sortOrder - b.sortOrder);
      categoryCache = { at: Date.now(), rows: sorted };
      return sorted;
    });
  }, []);

  useEffect(() => {
    const hit = cachedCategories();
    if (hit) {
      setRows(hit);
      setLoading(false);
      return;
    }

    let cancelled = false;
    void fetchCategoriesCached().then((next) => {
      if (!cancelled) {
        setRows(next);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { rows, loading, upsertRow };
}
