import { NextResponse } from "next/server";
import {
  clampListingLimit,
  listPublicListings,
  PUBLIC_LISTING_LIMIT,
} from "@/lib/server/catalog";
import { PUBLIC_CATALOG_CACHE } from "@/lib/server/http-cache";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get("category");
  const limitRaw = url.searchParams.get("limit");
  const limit = clampListingLimit(
    limitRaw == null || limitRaw === "" ? undefined : Number(limitRaw),
    PUBLIC_LISTING_LIMIT,
  );
  try {
    const rows = await listPublicListings(category, { limit });
    return NextResponse.json(rows, {
      headers: { "Cache-Control": PUBLIC_CATALOG_CACHE },
    });
  } catch (err) {
    console.error("[GET /api/listings]", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}