import { serviceIds, services, type ServiceId } from "@/sites/paysagiste-lausanne/site.config";
import type { Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import { routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import type { Content } from "@/sites/paysagiste-lausanne/i18n/content/fr";

/** Prestations prêtes à afficher dans la langue demandée (donnée neutre + texte traduit + adresse localisée). */
export function serviceItems(lang: Locale, c: Content) {
  return serviceIds.map((id) => {
    const t = c.services.items[id];
    return { id, href: routePath(lang, "services", t.slug), name: t.name, summary: t.summary, latin: services[id].latin, image: { src: services[id].image, alt: t.imageAlt } };
  });
}

/** Retrouve l'identifiant d'une prestation à partir du slug (traduit) de l'adresse. */
export function serviceIdFromSlug(c: Content, slug: string): ServiceId | undefined {
  return serviceIds.find((id) => c.services.items[id].slug === slug);
}
