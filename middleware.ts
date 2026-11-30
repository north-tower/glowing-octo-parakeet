import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Pass the request path into server layouts so `<body>` class matches the route. */
export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons/|images/).*)"],
};
