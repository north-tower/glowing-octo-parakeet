import { NextResponse } from "next/server";
import { clientIp } from "@/lib/server/auth";
import { bearerUser, requireRole } from "@/lib/server/middleware";
import {
  AdminWorkspaceError,
  createAdminListing,
  requireLiveVendor,
} from "@/lib/server/admin-vendor-workspace";
import {
  listVendorProductsByVendorId,
  ProductError,
} from "@/lib/server/products";
import { productNew, uuid } from "@/lib/server/schemas";

type RouteContext = { params: Promise<{ id: string }> };

function adminOrError(req: Request) {
  const user = bearerUser(req);
  if (!user) {
    return { error: NextResponse.json({ error: "unauthorized" }, { status: 401 }) };
  }
  if (!requireRole(user, "admin")) {
    return { error: NextResponse.json({ error: "forbidden" }, { status: 403 }) };
  }
  return { user };
}

export async function GET(req: Request, ctx: RouteContext) {
  const auth = adminOrError(req);
  if ("error" in auth) return auth.error;

  const { id } = await ctx.params;
  if (!uuid.safeParse(id).success) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    await requireLiveVendor(id);
    const products = await listVendorProductsByVendorId(id);
    return NextResponse.json(products);
  } catch (err) {
    if (err instanceof AdminWorkspaceError) {
      return NextResponse.json({ error: err.code }, { status: err.status });
    }
    throw err;
  }
}

export async function POST(req: Request, ctx: RouteContext) {
  const auth = adminOrError(req);
  if ("error" in auth) return auth.error;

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

  const parsed = productNew.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    const created = await createAdminListing(
      id,
      auth.user.id,
      parsed.data,
      clientIp(req),
    );
    return NextResponse.json(created, { status: 201 });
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
