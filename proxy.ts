import { NextResponse, type NextRequest } from "next/server";

const CANONICAL_HOST = "www.phonelocating.com";

export function proxy(request: NextRequest) {
  const incomingHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const requestHost = incomingHost.split(",")[0].trim().replace(/:\d+$/, "").toLowerCase();

  if (requestHost !== "phonelocating.com") {
    return NextResponse.next();
  }

  const canonicalUrl = request.nextUrl.clone();
  canonicalUrl.protocol = "https:";
  canonicalUrl.hostname = CANONICAL_HOST;
  canonicalUrl.port = "";

  return NextResponse.redirect(canonicalUrl, 308);
}

export const config = {
  matcher: "/:path*",
};