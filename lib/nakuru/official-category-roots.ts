import type { DirectoryCategory } from "@/lib/nakuru/data/category-directory";

type RootRow = Pick<
  DirectoryCategory,
  "visible" | "depth" | "kind" | "sortOrder" | "slug" | "label"
>;

export type HomeCategoryGridRow = Pick<RootRow, "slug" | "label">;

/** Visible official top-level categories, sorted for home / browse grids. */
export function officialCategoryRoots(rows: RootRow[]): RootRow[] {
  return rows
    .filter((r) => r.visible && r.depth === 0 && r.kind === "official")
    .sort((a, b) => a.sortOrder - b.sortOrder);
}