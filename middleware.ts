import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value;
  const pathname = request.nextUrl.pathname;

  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/register");

  if (!token) return NextResponse.next();

  let decoded = null;

  try {
    decoded = verifyToken(token);
  } catch {
    decoded = null;
  }

  if (token && !decoded) {
    const res = NextResponse.redirect(new URL("/login", request.url));
    res.cookies.set("auth-token", "", { maxAge: 0, path: "/" });
    return res;
  }

  if (decoded && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register"],
};
