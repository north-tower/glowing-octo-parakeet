export function isDefaultAppHome(
  searchParams: Record<string, string | string[] | undefined>,
): boolean {
  const get = (key: string) => {
    const raw = searchParams[key];
    return Array.isArray(raw) ? raw[0] : raw;
  };
  return (
    !get("tab") &&
    !get("cat") &&
    !get("q") &&
    !get("start") &&
    !get("side") &&
    searchParams.vendor === undefined
  );
}
