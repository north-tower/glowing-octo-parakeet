import { NextResponse } from "next/server";
import { bearerUser, requireRole } from "@/lib/server/middleware";
import { listRecommendations } from "@/lib/server/vendor-recommendations";
import { listVendorsForOwner } from "@/lib/server/vendors";

export async function GET(req: Request) {
  const user = bearerUser(req);
  if (!user || !requireRole(user, "customer", "vendor")) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const shops = await listVendorsForOwner(user.id);
  const live = shops.find((s) => s.status === "approved");
  if (!live) {
    return NextResponse.json({ error: "no_approved_vendor" }, { status: 403 });
  }

  const rows = await listRecommendations(live.id);
  return NextResponse.json(rows);
}
