import { NextResponse } from "next/server";

const protectedMatchers = ["/app", "/main", "/processing"];

function isProtected(pathname) {
  return protectedMatchers.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;

  if (isProtected(pathname) && !accessToken) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/Login";
    url.search = "";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (
    accessToken &&
    (pathname === "/auth/Login" || pathname === "/auth/Signup")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/app/Overview";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/main", "/processing/:path*", "/auth/:path*"],
};
