import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { business, booking, faq as generalFaq, pages, settings, type Faq, type Seo, type SetMenu } from "@/sites/restaurant-marseille/site.config";
import { serviceDays } from "@/sites/restaurant-marseille/lib/booking";
import { absoluteUrl } from "@/core/lib/utils";
import { formatAddressLines } from "@/sites/restaurant-marseille/lib/format";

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

const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** LocalBusiness (sous-type `settings.schemaType`) : coordonnées, horaires par service, réservation, carte. */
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
    servesCuisine: settings.servesCuisine,
    priceRange: settings.priceRange,
    acceptsReservations: absoluteUrl(`${SITE_BASE}/reserver`),
    hasMenu: absoluteUrl(`${SITE_BASE}/la-carte`),
    openingHoursSpecification: serviceDays(booking)
      .filter((s) => s.days.length > 0)
      .map(({ service, days }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days.map((d) => SCHEMA_DAYS[d]),
        opens: service.opens,
        closes: service.closes,
      })),
  };
}

/** Menu (page carte) : un MenuSection par menu, prix en Offer, plats en MenuItem. */
export function menuJsonLd(menus: ReadonlyArray<SetMenu>): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: pages.menu.h1,
    url: absoluteUrl(`${SITE_BASE}/la-carte`),
    inLanguage: settings.locale,
    hasMenuSection: menus.map((m) => ({
      "@type": "MenuSection",
      name: m.name,
      description: m.description,
      offers: { "@type": "Offer", price: m.price.toFixed(2), priceCurrency: settings.currency },
      hasMenuItem: m.courses.map((c) => ({
        "@type": "MenuItem",
        name: c.name,
        ...(c.description ? { description: c.description } : {}),
        ...(c.vegetarian ? { suitableForDiet: "https://schema.org/VegetarianDiet" } : {}),
      })),
    })),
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
