// Importé par next.config.ts et proxy.ts : imports relatifs uniquement (l'alias « @/ » n'y est pas résolu).
import { SITE_BASE as plombierLyon } from "./plombier-lyon/base";
import { SITE_BASE as restaurantMarseille } from "./restaurant-marseille/base";
import { SITE_BASE as paysagisteLausanne } from "./paysagiste-lausanne/base";
import { SITE_BASE as dentisteBruxelles } from "./dentiste-bruxelles/base";
import { SITE_BASE as tailleurLuxembourg } from "./tailleur-luxembourg/base";
import * as lausanneI18n from "./paysagiste-lausanne/i18n/config";
import * as bruxellesI18n from "./dentiste-bruxelles/i18n/config";
import * as luxembourgI18n from "./tailleur-luxembourg/i18n/config";
import { localizedRouting as lausanneRouting } from "./paysagiste-lausanne/i18n/routes";
import { localizedRouting as bruxellesRouting } from "./dentiste-bruxelles/i18n/routes";
import { localizedRouting as luxembourgRouting } from "./tailleur-luxembourg/i18n/routes";
import { brand } from "./agence/site.config";

/**
 * Registre unique des sites de l'application. Une entrée = un site servi sous `base`, avec son groupe de routes
 * `app/(<slug>)/demo/<slug>/`, son code `sites/<slug>/` et ses images `public/demo/<slug>/`.
 * Lu par next.config.ts (en-têtes noindex, adresses traduites), proxy.ts (langue) et le site de l'offre (catalogue).
 * Données structurelles seulement : le texte du catalogue vit dans sites/agence/.
 */

/**
 * Adresse publique de l'application (site de l'offre + démos) quand NEXT_PUBLIC_SITE_URL n'est pas renseignée.
 * Espace réservé : le domaine reste à choisir (P5, P12).
 */
export const PLATFORM_URL = "https://www.votredomaine.fr";

/** Site de l'offre : prévu pour être indexé, mais noindex tant que sa mise en ligne n'est pas validée (V47). */
export const agency = { indexable: false } as const;

type Routing = () => { rewrites: { source: string; destination: string }[]; redirects: { source: string; destination: string; permanent: boolean }[] };

export type SiteEntry = {
  slug: string;
  /** Préfixe de toutes les adresses du site. */
  base: string;
  /** Une démo présente une entreprise fictive ; un client n'entre au registre qu'avec son accord. */
  kind: "demo" | "client";
  /** Brouillon = construit mais absent du catalogue. */
  status: "published" | "draft";
  /** false = noindex (meta + X-Robots-Tag). Toujours false pour une démo. */
  indexable: boolean;
  /** Sites multilingues : la langue est le premier segment après `base` (choisie par proxy.ts, sans cookie). */
  i18n?: { hasLocale: (value: string) => boolean; matchLocale: (acceptLanguage: string | null) => string; routing: Routing };
  /** Ancien projet autonome (référence du contrôle de parité, à retirer avec les dossiers demoN). */
  legacyDir?: string;
};

export const sites: readonly SiteEntry[] = [
  { slug: "plombier-lyon", base: plombierLyon, kind: "demo", status: "published", indexable: false, legacyDir: "demo1" },
  { slug: "restaurant-marseille", base: restaurantMarseille, kind: "demo", status: "published", indexable: false, legacyDir: "demo2" },
  {
    slug: "paysagiste-lausanne",
    base: paysagisteLausanne,
    kind: "demo",
    status: "published",
    indexable: false,
    i18n: { hasLocale: lausanneI18n.hasLocale, matchLocale: lausanneI18n.matchLocale, routing: lausanneRouting },
    legacyDir: "demo3",
  },
  {
    slug: "dentiste-bruxelles",
    base: dentisteBruxelles,
    kind: "demo",
    status: "published",
    indexable: false,
    i18n: { hasLocale: bruxellesI18n.hasLocale, matchLocale: bruxellesI18n.matchLocale, routing: bruxellesRouting },
    legacyDir: "demo4",
  },
  {
    slug: "tailleur-luxembourg",
    base: tailleurLuxembourg,
    kind: "demo",
    status: "published",
    indexable: false,
    i18n: { hasLocale: luxembourgI18n.hasLocale, matchLocale: luxembourgI18n.matchLocale, routing: luxembourgRouting },
  },
];

export const siteBySlug = (slug: string) => sites.find((s) => s.slug === slug);

/** Fiche d'un site dans le catalogue du site de l'offre (lien « Vous voulez le même ? » du bandeau démo). */
export const ficheHref = (slug: string) => `/exemples/${slug}`;

/** Bouton « Retour » du bandeau démo : accueil du site de l'offre, libellé dans la langue de la démo. */
export const platformHome = {
  href: "/",
  label: { fr: `Retour à ${brand.name}`, en: `Back to ${brand.name}`, de: `Zurück zu ${brand.name}`, nl: `Terug naar ${brand.name}` } as Record<string, string>,
};
