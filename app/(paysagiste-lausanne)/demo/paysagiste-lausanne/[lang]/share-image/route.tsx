import OpenGraphImage from "../opengraph-image";
import { hasLocale, locales } from "@/sites/paysagiste-lausanne/i18n/config";

/**
 * Image de partage par langue, à adresse stable : dans un groupe de routes, Next suffixe l'adresse de opengraph-image
 * (ex. opengraph-image-19soxz). Les pages, qui fixent openGraph.images elles-mêmes, pointent donc ici.
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response(null, { status: 404 });
  return OpenGraphImage({ params: Promise.resolve({ lang }) });
}
