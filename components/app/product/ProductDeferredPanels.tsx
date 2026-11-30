"use client";

import type { RefObject } from "react";
import { CommentsSkeleton } from "@/components/app/loading/LoadingUi";
import { DeferUntilVisible } from "@/components/app/product/DeferUntilVisible";
import { ListingComments } from "@/components/app/product/ListingComments";
import { ListingInAppMessages } from "@/components/app/product/ListingInAppMessages";
import { ListingSafety } from "@/components/app/product/ListingSafety";
import { useAssistantUi } from "@/components/app/assistant/assistant-ui-context";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  productId: string;
  listingTitle: string;
  vendorName: string;
  vendorInitials: string;
  verified: boolean;
  messageRef: RefObject<HTMLDivElement | null>;
};

export function ProductDeferredPanels({
  lang,
  productId,
  listingTitle,
  vendorName,
  vendorInitials,
  verified,
  messageRef,
}: Props) {
  const { openAssistant } = useAssistantUi();

  return (
    <>
      <DeferUntilVisible placeholder={<CommentsSkeleton />}>
        <ListingComments lang={lang} productId={productId} />
      </DeferUntilVisible>

      <div ref={messageRef}>
        <DeferUntilVisible
          placeholder={<div className="card pd-card pd-seller" aria-hidden />}
        >
          <ListingInAppMessages
            lang={lang}
            productId={productId}
            vendorName={vendorName}
            vendorInitials={vendorInitials}
            verified={verified}
          />
        </DeferUntilVisible>
      </div>

      <ListingSafety
        lang={lang}
        listingTitle={listingTitle}
        onReport={() =>
          openAssistant({
            screen: "product",
            productId: String(productId),
            source: "product-report",
            suggestedPrompt: `I want to report this listing: ${listingTitle}`,
          })
        }
      />
    </>
  );
}
