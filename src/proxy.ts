import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PROJECT_SLUGS = new Set([
  "verityops-ai",
  "clipsona",
  "autoheal-ai",
  "skin-lesion-dermal-ai",
  "sentinel-vault",
  "regshield-aml-compliance",
  "aegis-swarm-autonomous-security",
  "gesture-control-virtual-mouse",
  "clearflow-tn",
  "smart-wound-bio-patch",
]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const relative = pathname.replace(/^\/work\//, "").replace(/\/+$/, "");

  if (!relative || relative.includes("/") || !PUBLIC_PROJECT_SLUGS.has(relative)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/work/:slug+",
};
