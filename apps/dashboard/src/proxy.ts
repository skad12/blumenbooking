import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/login", "/forgot-password", "/reset-password"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  const hasSessionHint =
    request.cookies.has("blumen.auth") ||
    request.headers.get("cookie")?.includes("blumen.auth");

  // Soft gate only — full auth is enforced client-side via AuthGuard.
  // Cookie mirroring can be enabled when the API sets httpOnly cookies.
  if (!isPublic && pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (isPublic && hasSessionHint && pathname === "/login") {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
