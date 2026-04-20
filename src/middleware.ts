import { NextRequest, NextResponse } from "next/server";

// paths that need the user to be logged in at all
const protectedPaths = ["/dashboard", "/products"];

// paths that only a MANAGER can visit
const managerOnlyPaths = ["/dashboard"];

// decode the mock token (header.payload.sig in base64)
function getRoleFromToken(token: string): string | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const decoded = JSON.parse(atob(payload));
    return decoded?.role ?? null;
  } catch {
    return null;
  }
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const needsAuth   = protectedPaths.some((p) => pathname.startsWith(p));
  const managerOnly = managerOnlyPaths.some((p) => pathname.startsWith(p));

  if (!needsAuth) return NextResponse.next();

  // we store the auth object in localStorage (client-side only),
  // so the middleware does a lightweight check via a custom header
  // that the client sets on each navigation (see below).
  // For a real app you'd use httpOnly cookies instead.
  const tokenHeader = req.headers.get("x-auth-token");
  const cookieToken = req.cookies.get("slooze_token")?.value;
  const token = tokenHeader || cookieToken;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const role = getRoleFromToken(token);

  if (!role) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (managerOnly && role !== "MANAGER") {
    return NextResponse.redirect(new URL("/products", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/products/:path*"],
};
