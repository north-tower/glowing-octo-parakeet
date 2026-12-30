import { NextResponse } from "next/server";
import { clientIp } from "@/lib/server/auth";
import { bearerUser, requireRole } from "@/lib/server/middleware";
import {
  AdminWorkspaceError,
  requireLiveVendor,
} from "@/lib/server/admin-vendor-workspace";
import { ProductError, updateProductForVendor } from "@/lib/server/products";
import { productUpd, uuid } from "@/lib/server/schemas";

type RouteContext = { params: Promise<{ id: string; productId: string }> };

export async function PATCH(req: Request, ctx: RouteContext) {
  const user = bearerUser(req);
  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!requireRole(user, "admin")) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const { id, productId } = await ctx.params;
  if (!uuid.safeParse(id).success || !uuid.safeParse(productId).success) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const parsed = productUpd.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    await requireLiveVendor(id);
    await updateProductForVendor(
      id,
      productId,
      parsed.data,
      user.id,
      clientIp(req),
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof AdminWorkspaceError) {
      return NextResponse.json({ error: err.code }, { status: err.status });
    }
    if (err instanceof ProductError) {
      return NextResponse.json({ error: err.code }, { status: err.status });
    }
    throw err;
  }
}
