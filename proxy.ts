import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { AUTH_SESSION_COOKIE } from "@/config/auth-session";

/**
 * Camada de entrada do Next (Proxy) — não substituída pelo Zustand.
 * Verifica presença de cookie de sessão; a validação do ID é feita nas pages/API.
 */
export function proxy(request: NextRequest) {
  const sessionUid = request.cookies.get(AUTH_SESSION_COOKIE)?.value;
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/dashboard")) {
    if (!sessionUid) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (pathname === "/login" && sessionUid) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
