import { treatmentIds, treatments, type TreatmentId } from "@/sites/dentiste-bruxelles/site.config";
import type { Locale } from "@/sites/dentiste-bruxelles/i18n/config";
import { routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import type { Content } from "@/sites/dentiste-bruxelles/i18n/content/fr";
import { fillTemplate } from "@/core/lib/utils";

/** Durée (« ≈ 30 min ») ou, à défaut, nombre de séances (« 2 à 4 séances ») : ordres de grandeur, jamais des engagements. */
export function durationLabel(c: Content, id: TreatmentId): string {
  const t = treatments[id];
  if (t.minutes) return fillTemplate(c.ui.minutes, { n: t.minutes });
  return sessionsLabel(c, id);
}

export function sessionsLabel(c: Content, id: TreatmentId): string {
  const { min, max } = treatments[id].sessions;
  return min === max && min === 1 ? c.ui.sessions.one : fillTemplate(c.ui.sessions.range, { min, max });
}

/** Soins prêts à afficher dans la langue demandée (donnée neutre + texte traduit + adresse localisée). */
export function treatmentItems(lang: Locale, c: Content) {
  return treatmentIds.map((id) => {
    const t = c.treatments.items[id];
    return { id, href: routePath(lang, "treatments", t.slug), name: t.name, summary: t.summary, image: { src: treatments[id].image, alt: t.imageAlt }, badge: durationLabel(c, id) };
  });
}

/** Retrouve l'identifiant d'un soin à partir du slug (traduit) de l'adresse. */
export function treatmentIdFromSlug(c: Content, slug: string): TreatmentId | undefined {
  return treatmentIds.find((id) => c.treatments.items[id].slug === slug);
}
