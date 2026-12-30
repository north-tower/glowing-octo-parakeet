"use client";

import type { ReactNode } from "react";
import { ListingSaveContext } from "@/components/app/listing/listing-save-context";
import { useSavedListing } from "@/components/app/product/useSavedListing";

export function AppListingSaveProvider({ children }: { children: ReactNode }) {
  return (
    <ListingSaveContext.Provider value={useSavedListing}>
      {children}
    </ListingSaveContext.Provider>
  );
}
