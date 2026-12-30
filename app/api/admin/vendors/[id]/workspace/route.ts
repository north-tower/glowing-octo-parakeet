import { NextResponse } from "next/server";
import { clientIp } from "@/lib/server/auth";
import { bearerUser, requireRole } from "@/lib/server/middleware";
import {
  AdminWorkspaceError,
  getAdminVendorWorkspace,
} from "@/lib/server/admin-vendor-workspace";
import { uuid } from "@/lib/server/schemas";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(req: Request, ctx: RouteContext) {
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

  try {
    const workspace = await getAdminVendorWorkspace(
      id,
      user.id,
      clientIp(req),
    );
    return NextResponse.json(workspace);
  } catch (err) {
    if (err instanceof AdminWorkspaceError) {
      return NextResponse.json({ error: err.code }, { status: err.status });
    }
    throw err;
  }
}
