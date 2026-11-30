export type AssistantLoadMode = "eager" | "lazy";

export function assistantLoadMode(
  pathname: string | null | undefined,
): AssistantLoadMode {
  const path = (pathname ?? "/").split("?")[0] ?? "/";
  if (path === "/app/p" || path.startsWith("/app/p/")) return "lazy";
  return "eager";
}
