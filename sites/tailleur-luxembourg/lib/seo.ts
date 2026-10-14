import { SITE_BASE } from "@/sites/tailleur-luxembourg/base";
import type { Metadata } from "next";
import { booking, business, settings } from "@/sites/tailleur-luxembourg/site.config";
import { serviceDays } from "@/sites/tailleur-luxembourg/lib/booking";
import { defaultLocale, localeMeta, locales, type Locale } from "@/sites/tailleur-luxembourg/i18n/config";
import { routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import type { Content } from "@/sites/tailleur-luxembourg/i18n/content/fr";
import type { Faq, Seo } from "@/sites/tailleur-luxembourg/lib/types";
import { absoluteUrl } from "@/core/lib/utils";
import { formatAddressLines } from "@/sites/tailleur-luxembourg/lib/format";

/** `paths` : adresse de la même page dans chaque langue (voir pathsInAllLocales). */
type PageSeoInput = { seo: Seo; lang: Locale; paths: Record<Locale, string> };

/**
 * Metadata d'une page : title, description, canonical absolue, hreflang (une entrée par langue + x-default),
 * Open Graph, Twitter. L'image de partage est générée par app/[lang]/opengraph-image.tsx ; un bloc openGraph défini
 * par une page remplace celui du layout, image comprise : on la répète donc ici.
 */
export function buildMetadata({ seo, lang, paths }: PageSeoInput): Metadata {
  const url = absoluteUrl(paths[lang]);
  const image = { url: `${SITE_BASE}/${lang}/share-image`, width: 1200, height: 630, alt: business.name };
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, absoluteUrl(paths[l])])),
        "x-default": absoluteUrl(paths[defaultLocale]),
      },
    },
    openGraph: {
      type: "website",
      url,
      title: seo.title,
      description: seo.description,
      siteName: business.name,
      locale: localeMeta[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].og),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [image.url] },
  };
}

import type { JsonLdObject } from "@/core/components/JsonLd";
export type { JsonLdObject };

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Atelier de tailleur (`ClothingStore`, sous-type de LocalBusiness ; aucun type « tailleur » n'existe). Aucun avis ni note (T15).
 * Le numéro fictif de la démo n'est jamais publié dans les données structurées. Horaires issus de `booking`.
 */
export function localBusinessJsonLd(lang: Locale, content: Content): JsonLdObject {
  const [street] = formatAddressLines(business.address, settings.country);
  return {
    "@context": "https://schema.org",
    "@type": settings.schemaType,
    name: business.name,
    description: content.home.seo.description,
    url: absoluteUrl(routePath(lang, "home")),
    inLanguage: localeMeta[lang].htmlLang,
    email: business.email,
    ...(business.phoneIsFictional ? {} : { telephone: business.phone }),
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.city,
      addressCountry: settings.country,
    },
    openingHoursSpecification: serviceDays(booking).map(({ service, days }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days.map((d) => DAYS[d]),
      opens: service.opens,
      closes: service.closes,
    })),
    availableLanguage: locales.map((l) => ({ "@type": "Language", name: localeMeta[l].native, alternateName: l })),
    knowsLanguage: locales.map((l) => localeMeta[l].htmlLang),
    priceRange: "€€€",
    currenciesAccepted: settings.currency,
  };
}

/** À n'utiliser que pour une FAQ réellement visible sur la page. */
export function faqJsonLd(items: ReadonlyArray<Faq>): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbJsonLd(crumbs: Crumb[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
  };
}

/** Une pièce sur mesure (Service rendu par l'atelier). */
export function serviceJsonLd(lang: Locale, name: string, description: string, path: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: localeMeta[lang].htmlLang,
    provider: { "@type": settings.schemaType, name: business.name, url: absoluteUrl(SITE_BASE) },
    areaServed: { "@type": "Country", name: "Luxembourg" },
  };
}
