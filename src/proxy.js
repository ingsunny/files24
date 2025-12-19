// proxy.js (Renamed from middleware.js)
import { NextResponse } from "next/server";

// FIX: Rename function from 'middleware' to 'proxy'
export function proxy(request) {
  const { pathname } = request.nextUrl;

  // 1. FIX THE 404: Add 'de' to this list so the proxy knows it's a real language.
  const locales = ["en", "de"];

  // 2. Allow requests that already have a locale (e.g. /de, /en)
  const hasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (hasLocale) return;

  // 3. Rewrite root "/" to "/en"
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-url", request.url);

  return NextResponse.rewrite(new URL(`/en${pathname}`, request.url), {
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    // We added '|sitemap.xml|robots.txt' to the ignore list below
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
