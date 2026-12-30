import { NextResponse } from "next/server";
import { clientIp } from "@/lib/server/auth";
import { bearerUser, requireRole } from "@/lib/server/middleware";
import {
  AdminWorkspaceError,
  patchAdminVendor,
} from "@/lib/server/admin-vendor-workspace";
import { adminVendorPatch, uuid } from "@/lib/server/schemas";
import { VendorError } from "@/lib/server/vendors";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, ctx: RouteContext) {
  const user = bearerUser(req);
  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!requireRole(user, "admin")) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const { id } = await ctx.params;
  if (!uuid.safeParse(id).success) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const parsed = adminVendorPatch.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    const vendor = await patchAdminVendor(
      id,
      user.id,
      parsed.data,
      clientIp(req),
    );
    return NextResponse.json({ vendor });
  } catch (err) {
    if (err instanceof AdminWorkspaceError) {
      return NextResponse.json({ error: err.code }, { status: err.status });
    }
    if (err instanceof VendorError) {
      return NextResponse.json({ error: err.code }, { status: err.status });
    }
    throw err;
  }
}
