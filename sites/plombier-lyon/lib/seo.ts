import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { business, faq as generalFaq, pages, serviceArea, settings, type Faq, type Seo, type Service } from "@/sites/plombier-lyon/site.config";
import { absoluteUrl } from "@/core/lib/utils";
import { formatAddressLines } from "@/sites/plombier-lyon/lib/format";

type PageSeoInput = { seo: Seo; path: string };

/**
 * Image de partage générée par app/opengraph-image.tsx. À répéter ici : un bloc openGraph défini par une page
 * remplace celui hérité du layout, image comprise.
 */
const SHARE_IMAGE = { url: `${SITE_BASE}/share-image`, width: 1200, height: 630, alt: `${business.name} — ${business.tagline}` };

/** Metadata d'une page : title, description, canonical absolue, Open Graph, Twitter. */
export function buildMetadata({ seo, path }: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: seo.title,
      description: seo.description,
      siteName: business.name,
      locale: settings.locale.replace("-", "_"),
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [SHARE_IMAGE.url] },
  };
}

import type { JsonLdObject } from "@/core/components/JsonLd";
export type { JsonLdObject };

export function localBusinessJsonLd(): JsonLdObject {
  const [street] = formatAddressLines(business.address, settings.country);
  return {
    "@context": "https://schema.org",
    "@type": settings.schemaType,
    name: business.name,
    description: pages.home.seo.description,
    url: absoluteUrl(SITE_BASE),
    telephone: business.phoneHref.replace("tel:", ""),
    email: business.email,
    foundingDate: String(business.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.city,
      addressCountry: settings.country,
    },
    areaServed: serviceArea.communes.map((c) => ({ "@type": "City", name: c.name })),
  };
}

export function serviceJsonLd(service: Service): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.page.seo.description,
    url: absoluteUrl(`${SITE_BASE}/services/${service.slug}`),
    areaServed: { "@type": "City", name: business.city },
    provider: { "@type": settings.schemaType, name: business.name, url: absoluteUrl(SITE_BASE) },
  };
}

/** À n'utiliser que pour une FAQ réellement visible sur la page. */
export function faqJsonLd(items: Faq[] = generalFaq): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbJsonLd(crumbs: Crumb[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}
