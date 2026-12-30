"use client";

import { AssistantEntryChip } from "@/components/app/assistant/AssistantEntryChip";
import { useAssistantUi } from "@/components/app/assistant/assistant-ui-context";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";

type Props = {
  lang: LandingLang;
  productId: string;
  listingTitle: string;
};

export function ProductAskChip({ lang, productId, listingTitle }: Props) {
  const { openAssistant } = useAssistantUi();
  return (
    <div className="assistant-entry-row pd-cta-ask">
      <AssistantEntryChip
        className="hh-btn hh-btn-ghost"
        label={homeCopy("assistantEntryProduct", lang)}
        onClick={() =>
          openAssistant({
            screen: "product",
            productId: String(productId),
            source: "product",
            suggestedPrompt: `${homeCopy("assistantEntryProduct", lang)}: ${listingTitle}`,
          })
        }
      />
    </div>
  );
}
