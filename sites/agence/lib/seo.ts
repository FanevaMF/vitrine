import type { Metadata } from "next";
import { agency } from "@/sites/registry";
import { brand } from "@/sites/agence/site.config";
import { home } from "@/sites/agence/content";

/** Image de partage : route stable (une page qui fixe openGraph remplace l'image du layout, il faut la répéter). */
const SHARE_IMAGE = { url: "/share-image", width: 1200, height: 630, alt: `${brand.name} — ${home.seo.title}` };

/** Métadonnées d'une page du site de l'offre : canonical absolue (metadataBase), Open Graph, indexation selon le registre. */
export function buildMetadata({ seo, path }: { seo: { title: string; description: string }; path: string }): Metadata {
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: { title: seo.title, description: seo.description, url: path, siteName: brand.name, locale: "fr_FR", type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [SHARE_IMAGE.url] },
    robots: agency.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}
