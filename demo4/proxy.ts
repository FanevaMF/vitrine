import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, matchLocale } from "@/i18n/config";

/**
 * Toute adresse publique commence par une langue (/fr, /nl, /en). Sans préfixe, on redirige :
 * « / » selon Accept-Language (aucun cookie), toute autre adresse vers la langue par défaut.
 * Les adresses traduites (/nl/behandelingen) sont réécrites dans next.config.ts, pas ici.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  const lang = pathname === "/" ? matchLocale(request.headers.get("accept-language")) : matchLocale(null);
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language");
  return res;
}

export const config = {
  // Ni l'API, ni les fichiers internes, ni les fichiers statiques et générés (robots, sitemap, icônes).
  matcher: ["/((?!api|_next|.*\\..*|robots.txt|sitemap.xml|icon|apple-icon).*)"],
};
