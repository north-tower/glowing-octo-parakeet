/** Shell class on `<body>`: marketplace chrome vs marketing landing. */
export function bodyClassForPath(pathname: string | null | undefined): "app" | "landing" {
  const p = pathname ?? "/";
  if (p === "/app" || p.startsWith("/app/")) return "app";
  if (p === "/auth" || p.startsWith("/auth/")) return "app";
  if (p === "/staff" || p.startsWith("/staff/")) return "app";
  return "landing";
}
