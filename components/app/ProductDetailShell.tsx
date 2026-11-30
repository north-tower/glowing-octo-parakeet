"use client";

import { AppHeader } from "@/components/app/AppHeader";
import { ProductDetailView } from "@/components/app/ProductDetailView";
import type { ApiListing } from "@/lib/nakuru/listings-map";

type Props = {
  productId: string;
  initialListing?: ApiListing | null;
};

export function ProductDetailShell({ productId, initialListing }: Props) {
  return (
    <div className="app-shell app-shell--detail">
      <AppHeader />
      <main id="v" className="pd-main">
        <ProductDetailView
          productId={productId}
          initialListing={initialListing}
        />
      </main>
    </div>
  );
}