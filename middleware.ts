import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Read token & role (cookie preferred)
  const token = req.cookies.get("token")?.value;
  const role = req.cookies.get("role")?.value;

  /* ---------------- SELLER ROUTES ---------------- */
  if (pathname.startsWith("/seller")) {
    if (!token || role !== "seller") {
      return NextResponse.redirect(
        new URL("/seller/dashboard", req.url)
      );
    }
  }

  /* ---------------- BUYER ROUTES ---------------- */
  if (pathname.startsWith("/buyer")) {
    if (!token || role !== "buyer") {
      return NextResponse.redirect(
        new URL("/buyer-login", req.url)
      );
    }
  }

  /* ---------------- ADMIN ROUTES ---------------- */
  if (pathname.startsWith("/admin")) {
    if (!token || role !== "admin") {
      return NextResponse.redirect(
        new URL("/admin/login", req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/seller/:path*", "/buyer/:path*", "/admin/:path*"],
};
