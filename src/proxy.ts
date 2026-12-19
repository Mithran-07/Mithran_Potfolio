import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PROJECT_SLUGS = new Set([
  "verityops-ai",
  "clipsona",
  "autoheal-ai",
  "mergeflow-ai",
  "skin-lesion-dermal-ai",
  "sentinel-vault",
  "clearflow-tn",
  "smart-wound-bio-patch",
  "aegis-swarm-autonomous-security",
  "regshield-aml-compliance",
  "gesture-control-virtual-mouse",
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
