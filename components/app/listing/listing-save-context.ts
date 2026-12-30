"use client";

import { createContext } from "react";

export type ListingSaveHook = (listingId: string) => {
  saved: boolean;
  toggle: () => void;
};

/**
 * Supplied by `AppListingSaveProvider` so cards inside `/app` keep the signed-in save flow
 * without pulling app providers into the landing and directory bundles.
 */
export const ListingSaveContext = createContext<ListingSaveHook | null>(null);
