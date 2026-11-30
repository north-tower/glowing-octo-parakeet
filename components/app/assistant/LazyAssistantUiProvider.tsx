"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  AssistantUiContext,
  type OpenAssistantOptions,
} from "@/components/app/assistant/assistant-ui-context";

const AssistantUiEngine = dynamic(
  () =>
    import("@/components/app/assistant/AssistantUiEngine").then(
      (m) => m.AssistantUiEngine,
    ),
  { ssr: false },
);

type Props = { children: ReactNode };

export function LazyAssistantUiProvider({ children }: Props) {
  const [armed, setArmed] = useState(false);
  const armedRef = useRef(false);
  const pending = useRef<OpenAssistantOptions | undefined>(undefined);
  const engineOpen = useRef<(opts?: OpenAssistantOptions) => void>(() => {});

  const openAssistant = useCallback((opts?: OpenAssistantOptions) => {
    pending.current = opts;
    if (!armedRef.current) {
      armedRef.current = true;
      setArmed(true);
      return;
    }
    engineOpen.current(opts);
  }, []);

  return (
    <AssistantUiContext.Provider value={{ openAssistant }}>
      {children}
      {armed ? (
        <AssistantUiEngine
          provideContext={false}
          initialOpen={pending.current}
          registerOpen={(fn) => {
            engineOpen.current = fn;
          }}
        />
      ) : null}
    </AssistantUiContext.Provider>
  );
}
