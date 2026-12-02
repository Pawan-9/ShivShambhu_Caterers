import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Login page allow
  if (pathname === "/admin") {
    return NextResponse.next();
  }

  const session = request.cookies.get("admin-session")?.value;

  if (!session) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};