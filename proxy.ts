import { NextResponse, type NextRequest } from "next/server";
import { sites } from "./sites/registry";

/**
 * Sites multilingues : toute adresse publique commence par <base>/<langue>. Sans langue, on redirige :
 * la racine du site selon Accept-Language (aucun cookie), toute autre adresse vers la langue par défaut.
 * Les adresses traduites (…/de/leistungen) sont réécrites dans next.config.ts, pas ici.
 */
const multilingual = sites.filter((s) => s.i18n);
/** Segments jamais préfixés par une langue : API, icônes et sitemap générés (Next suffixe leur nom dans un groupe de routes). */
const RESERVED = /^(api|icon|apple-icon|sitemap)($|[-.])/;
/** Fichier (dernier segment avec une extension : image, CSS…) : servi tel quel, comme l'excluait le matcher des anciennes démos. */
const FILE = /\.[^/]+$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const site = multilingual.find((s) => pathname === s.base || pathname.startsWith(`${s.base}/`));
  if (!site?.i18n) return NextResponse.next();

  const rest = pathname.slice(site.base.length); // "" | "/" | "/fr/…"
  const first = rest.split("/")[1] ?? "";
  if (site.i18n.hasLocale(first) || RESERVED.test(first) || FILE.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  const atRoot = rest === "" || rest === "/";
  const lang = site.i18n.matchLocale(atRoot ? request.headers.get("accept-language") : null);
  url.pathname = `${site.base}/${lang}${atRoot ? "" : rest}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language");
  return res;
}

export const config = {
  matcher: ["/demo/:path*"],
};
