"use client";

import { useEffect, useState, type ReactNode } from "react";

export function AppShellHydration({
  snapshot,
  children,
}: {
  snapshot: ReactNode;
  children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <>
      <div hidden={ready} aria-hidden={ready}>
        {snapshot}
      </div>
      <div hidden={!ready}>{children}</div>
    </>
  );
}
