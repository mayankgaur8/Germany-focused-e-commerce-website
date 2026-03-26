import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./src/i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  if (
    segments.length >= 2 &&
    routing.locales.includes(segments[0] as (typeof routing.locales)[number]) &&
    routing.locales.includes(segments[1] as (typeof routing.locales)[number])
  ) {
    const normalizedPathname = `/${[segments[1], ...segments.slice(2)].join("/")}`;
    const url = new URL(normalizedPathname || "/", request.url);
    url.search = request.nextUrl.search;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  // Match all paths except: API routes, _next internals, static files
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|uploads|images).*)",
  ],
};
