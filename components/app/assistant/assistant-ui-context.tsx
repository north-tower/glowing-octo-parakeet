"use client";

import { createContext, useContext } from "react";
import type { AssistantScreen } from "@/lib/assistant/types";

export type OpenAssistantOptions = {
  screen?: AssistantScreen;
  productId?: string;
  suggestedPrompt?: string;
  source?: string;
};

export type AssistantUiContextValue = {
  openAssistant: (opts?: OpenAssistantOptions) => void;
};

export const AssistantUiContext =
  createContext<AssistantUiContextValue | null>(null);

export function useAssistantUi(): AssistantUiContextValue {
  const ctx = useContext(AssistantUiContext);
  if (!ctx) {
    throw new Error("useAssistantUi must be used within AssistantUiProvider");
  }
  return ctx;
}
