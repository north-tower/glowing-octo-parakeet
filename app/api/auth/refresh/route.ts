import { NextResponse } from "next/server";
import {
  REFRESH_COOKIE,
  clearSessionCookies,
  setSessionCookies,
} from "@/lib/server/auth";
import { accessToken, rotateRefresh } from "@/lib/server/tokens";

export async function POST(req: Request) {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = new RegExp(
    `(?:^|;\\s*)${REFRESH_COOKIE}=([^;]+)`,
  ).exec(cookieHeader);
  const tok = match ? decodeURIComponent(match[1]) : "";
  if (!tok || tok.length > 100) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const r = await rotateRefresh(tok);
  if (!r.ok) {
    const res = NextResponse.json({ error: "unauthorized" }, { status: 401 });
    if (r.clearCookie) {
      clearSessionCookies(res);
    }
    return res;
  }

  const res = NextResponse.json({ access: accessToken(r.user) });
  setSessionCookies(res, r.refresh, true);
  return res;
}