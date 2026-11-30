export function shouldFetchVendorRelated(
  vendorId: string | null | undefined,
): boolean {
  return Boolean(vendorId);
}
