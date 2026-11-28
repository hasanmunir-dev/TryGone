import { NextResponse, type NextRequest } from "next/server";

import { services } from "@/data/services";
import { insights } from "@/data/insights";
import { solutions } from "@/data/solutions";

const known: Record<string, Set<string>> = {
  services: new Set(services.map((service) => service.slug)),
  solutions: new Set(solutions.map((solution) => solution.slug)),
  insights: new Set(insights.map((insight) => insight.slug)),
};

/**
 * With Cache Components, `notFound()` for an unknown slug streams after a 200
 * has been sent. Checking here gives those addresses a real 404 status.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (known[section]?.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_unknown-page", request.url));
}

export const config = { matcher: ["/services/:slug", "/solutions/:slug", "/insights/:slug"] };
