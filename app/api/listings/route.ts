import { NextResponse } from "next/server";
import { listPublicListings } from "@/lib/server/catalog";
import { PUBLIC_CATALOG_CACHE } from "@/lib/server/http-cache";
import { parsePublicListingsSearchParams } from "@/lib/server/public-listings-query";

export async function GET(req: Request) {
  const query = parsePublicListingsSearchParams(new URL(req.url));
  if (query.invalidVendor) {
    return NextResponse.json([], {
      headers: { "Cache-Control": PUBLIC_CATALOG_CACHE },
    });
  }
  try {
    const rows = await listPublicListings(query.category, {
      limit: query.limit,
      vendorId: query.vendorId,
      excludeId: query.excludeId,
    });
    return NextResponse.json(rows, {
      headers: { "Cache-Control": PUBLIC_CATALOG_CACHE },
    });
  } catch (err) {
    console.error("[GET /api/listings]", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
