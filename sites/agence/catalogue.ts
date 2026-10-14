/**
 * Catalogue des sites de démonstration. Les données structurelles (nom, ville, pays, langues, couleurs, polices, adresse
 * de la démo) viennent de la config de chaque site : une seule source. Le texte de présentation est écrit ici.
 * Honnêteté : chaque démo présente une entreprise FICTIVE ; un vrai client n'entrera au catalogue qu'avec son accord.
 */
import * as plombier from "@/sites/plombier-lyon/site.config";
import * as restaurant from "@/sites/restaurant-marseille/site.config";
import * as paysagiste from "@/sites/paysagiste-lausanne/site.config";
import * as dentiste from "@/sites/dentiste-bruxelles/site.config";
import * as tailleur from "@/sites/tailleur-luxembourg/site.config";
import { locales as lausanneLocales } from "@/sites/paysagiste-lausanne/i18n/config";
import { locales as bruxellesLocales } from "@/sites/dentiste-bruxelles/i18n/config";
import { locales as luxembourgLocales } from "@/sites/tailleur-luxembourg/i18n/config";
import { siteBySlug } from "@/sites/registry";

export type Country = "FR" | "CH" | "BE" | "LU";
export type Lang = "fr" | "en" | "de" | "nl";
export type Sector = "batiment" | "restauration" | "jardin" | "sante" | "mode";
export type Feature = "devis" | "reservation" | "multilingue" | "avant-apres" | "carte";

export const countryNames: Record<Country, string> = { FR: "France", CH: "Suisse", BE: "Belgique", LU: "Luxembourg" };
export const langNames: Record<Lang, string> = { fr: "Français", en: "English", de: "Deutsch", nl: "Nederlands" };
export const sectorNames: Record<Sector, string> = { batiment: "Artisans du bâtiment", restauration: "Restauration", jardin: "Jardin et paysage", sante: "Santé", mode: "Mode et couture" };
export const featureNames: Record<Feature, string> = {
  devis: "Devis en ligne",
  reservation: "Réservation ou rendez-vous",
  multilingue: "Multilingue",
  "avant-apres": "Avant / après",
  carte: "Carte et menus",
};

type Colors = { brand: string; accent: string; bg: string };
export type CatalogueEntry = {
  slug: string;
  name: string;
  trade: string;
  city: string;
  country: Country;
  sector: Sector;
  locales: readonly Lang[];
  /** Préfixe des adresses du site (registre). */
  base: string;
  /** Accueil de la démo en direct (langue par défaut pour un site multilingue). */
  demoHref: string;
  /** Direction artistique (nom du concept validé pour la démo). */
  concept: string;
  summary: string;
  /** Title 50–60 et description 140–160 de la fiche (contrôlés par npm run seo). */
  seo: { title: string; description: string };
  /** Ce que la démo montre, en phrases courtes et vérifiables sur le site. */
  highlights: readonly string[];
  features: readonly Feature[];
  palette: { label: string; hex: string }[];
  fonts: { heading: string; body: string };
  /** Pages générées (comptées dans la sortie de `next build`), toutes langues confondues. */
  pages: number;
  /** Quelques pages à ouvrir directement (chemins relatifs à `base`). */
  tour: { label: string; path: string }[];
  captures: { desktop: string; mobile: string; alt: string };
};

function base(slug: string): string {
  const site = siteBySlug(slug);
  if (!site) throw new Error(`Site inconnu dans le registre : ${slug}`);
  return site.base;
}

const palette = (c: Colors) => [
  { label: "Marque", hex: c.brand },
  { label: "Action", hex: c.accent },
  { label: "Fond", hex: c.bg },
];

const captures = (slug: string, alt: string) => ({
  desktop: `/agence/captures/${slug}-bureau.webp`,
  mobile: `/agence/captures/${slug}-mobile.webp`,
  alt,
});

export const catalogue: CatalogueEntry[] = [
  {
    slug: "plombier-lyon",
    name: plombier.business.name,
    trade: "Plombier",
    city: plombier.business.address.city,
    country: plombier.settings.country,
    sector: "batiment",
    locales: ["fr"],
    base: base("plombier-lyon"),
    demoHref: base("plombier-lyon"),
    concept: "Artisan d'urgence",
    seo: {
      title: "Exemple de site vitrine pour plombier à Lyon (démo)",
      description: "Démo de site vitrine pour un plombier à Lyon : numéro toujours visible, pages service + ville, devis en ligne avec photo, avant / après. Entreprise fictive.",
    },
    summary: "Un site pensé pour l'urgence : le numéro reste à portée de pouce, chaque service a sa page et le devis se demande avec une photo.",
    highlights: [
      "Numéro d'appel visible partout : en-tête, premier écran, barre mobile et pied de page",
      "Cinq pages « service + ville » avec prix « à partir de », étapes et questions fréquentes",
      "Demande de devis avec photo, protégée contre les robots (mode simulation)",
      "Réalisations avant / après avec curseur glissant, utilisable au clavier",
      "Zone d'intervention et données structurées Plumber, Service et FAQPage",
    ],
    features: ["devis", "avant-apres"],
    palette: palette(plombier.theme.colors),
    fonts: plombier.theme.fonts,
    pages: 12,
    tour: [
      { label: "Une page service", path: "/services/debouchage-lyon" },
      { label: "Avant / après", path: "/realisations" },
      { label: "Devis avec photo", path: "/contact#devis" },
    ],
    captures: captures("plombier-lyon", "Accueil de la démo Martin Plomberie : titre « Plombier à Lyon, dépannage en 2 h », boutons d'appel et de devis, photo d'un plombier au travail"),
  },
  {
    slug: "restaurant-marseille",
    name: restaurant.business.name,
    trade: "Restaurant gastronomique",
    city: restaurant.business.address.city,
    country: restaurant.settings.country,
    sector: "restauration",
    locales: ["fr"],
    base: base("restaurant-marseille"),
    demoHref: base("restaurant-marseille"),
    concept: "Maison éditoriale",
    seo: {
      title: "Exemple de site vitrine pour restaurant à Marseille",
      description: "Démo de site pour un restaurant gastronomique à Marseille : carte de saison, allergènes, réservation en ligne, privatisation. Restaurant et chef fictifs.",
    },
    summary: "Une table gastronomique au ton éditorial : grande photo, typographie classique, carte de saison et réservation en ligne.",
    highlights: [
      "Premier écran « horizon » : la photo se resserre au défilement, en CSS seulement",
      "Menus de saison avec allergènes signalés plat par plat",
      "Réservation en ligne selon les services, les jours d'ouverture et les congés (mode simulation)",
      "Table tournante animée, avec bouton pause",
      "Données structurées Restaurant et Menu, horaires calculés depuis les règles de réservation",
    ],
    features: ["reservation", "carte"],
    palette: palette(restaurant.theme.colors),
    fonts: restaurant.theme.fonts,
    pages: 8,
    tour: [
      { label: "La carte", path: "/la-carte" },
      { label: "Réserver une table", path: "/reserver" },
      { label: "Privatisation", path: "/privatisation" },
    ],
    captures: captures("restaurant-marseille", "Accueil de la démo Le Havre : nom du restaurant en grandes capitales sur une assiette de poisson au bouillon safrané"),
  },
  {
    slug: "paysagiste-lausanne",
    name: paysagiste.business.name,
    trade: "Paysagiste",
    city: paysagiste.business.address.city,
    country: paysagiste.settings.country,
    sector: "jardin",
    locales: lausanneLocales,
    base: base("paysagiste-lausanne"),
    demoHref: `${base("paysagiste-lausanne")}/fr`,
    concept: "Courbes de niveau",
    seo: {
      title: "Exemple de site trilingue pour paysagiste à Lausanne",
      description: "Démo de site vitrine trilingue (FR, EN, DE) pour un paysagiste à Lausanne : prestations, calendrier du jardin, devis avec photos. Entreprise fictive.",
    },
    summary: "Un atelier de paysage en trois langues : prestations, calendrier du jardin, réalisations et règles locales sourcées.",
    highlights: [
      "Français, anglais et allemand, avec des adresses traduites (/de/leistungen)",
      "Formats suisses : CHF 1'200.–, numéro IDE, Impressum et nLPD",
      "Premier écran en planche d'herbier animée ; saisons présentées en onglets",
      "Devis avec jusqu'à cinq photos, réduites dans le navigateur (mode simulation)",
      "Six règles locales sourcées (abattage, nidification, Lavaux…) sur les pages concernées",
    ],
    features: ["devis", "multilingue"],
    palette: palette(paysagiste.theme.colors),
    fonts: paysagiste.theme.fonts,
    pages: 60,
    tour: [
      { label: "Prestations", path: "/fr/prestations" },
      { label: "Calendrier du jardin", path: "/fr/calendrier-du-jardin" },
      { label: "Version allemande", path: "/de" },
    ],
    captures: captures("paysagiste-lausanne", "Accueil de la démo Atelier Molasse : titre « Des jardins qui tiennent la pente » sur fond de courbes de niveau, bouton vert lime de demande de devis"),
  },
  {
    slug: "dentiste-bruxelles",
    name: dentiste.business.name,
    trade: "Cabinet dentaire",
    city: "Etterbeek (Bruxelles)",
    country: dentiste.settings.country,
    sector: "sante",
    locales: bruxellesLocales,
    base: base("dentiste-bruxelles"),
    demoHref: `${base("dentiste-bruxelles")}/fr`,
    concept: "Respire",
    seo: {
      title: "Exemple de site trilingue pour dentiste à Bruxelles",
      description: "Démo de site trilingue (FR, NL, EN) pour un cabinet dentaire à Bruxelles : soins expliqués, première visite, rendez-vous en ligne. Cabinet fictif.",
    },
    summary: "Un cabinet dentaire qui rassure : chaque soin expliqué, la première visite racontée, le rendez-vous en ligne, en trois langues.",
    highlights: [
      "Français, néerlandais et anglais ; numéros BCE et INAMI dans les formats belges",
      "Prise de rendez-vous sur les créneaux d'ouverture du cabinet (mode simulation)",
      "Première visite racontée au défilement et exercice de respiration guidé",
      "Bouton de pause global pour toutes les animations",
      "Information objective sur les soins : la publicité des soins de santé est encadrée en Belgique",
    ],
    features: ["reservation", "multilingue"],
    palette: palette(dentiste.theme.colors),
    fonts: dentiste.theme.fonts,
    pages: 45,
    tour: [
      { label: "Les soins", path: "/fr/soins" },
      { label: "Première visite", path: "/fr/premiere-visite" },
      { label: "Versie in het Nederlands", path: "/nl" },
    ],
    captures: captures("dentiste-bruxelles", "Accueil de la démo Émail : titre « Respirez. On s'occupe du reste. » à côté d'une molaire stylisée dans un cercle violet"),
  },
  {
    slug: "tailleur-luxembourg",
    name: tailleur.business.name,
    trade: "Tailleur sur mesure",
    city: "Luxembourg-Grund",
    country: tailleur.settings.country,
    sector: "mode",
    locales: luxembourgLocales,
    base: base("tailleur-luxembourg"),
    demoHref: `${base("tailleur-luxembourg")}/fr`,
    concept: "Fil d'or",
    seo: {
      title: "Exemple de site trilingue pour tailleur à Luxembourg",
      description: "Démo de site trilingue (FR, DE, EN) pour un tailleur sur mesure à Luxembourg : collection, étoffes, mariage et rendez-vous en ligne. Atelier fictif.",
    },
    summary: "Un atelier de tailleur qui montre ses pièces : la collection en grand, les détails qui signent le sur-mesure, un nuancier à manipuler, en trois langues.",
    highlights: [
      "Français, allemand et anglais ; formats luxembourgeois (téléphone +352, code postal L-1234, RCS)",
      "Collection en bento et fiche détaillée pour chacune des six pièces",
      "Nuancier d'étoffes en éventail et points d'intérêt sur la photo d'accueil",
      "Réservation d'une séance de mesures sur les créneaux de l'atelier (mode simulation)",
      "Bouton de pause global pour toutes les animations",
    ],
    features: ["reservation", "multilingue"],
    palette: palette(tailleur.theme.colors),
    fonts: tailleur.theme.fonts,
    pages: 48,
    tour: [
      { label: "La collection", path: "/fr/sur-mesure" },
      { label: "Les étoffes", path: "/fr/etoffes" },
      { label: "Deutsche Version", path: "/de" },
    ],
    captures: captures("tailleur-luxembourg", "Accueil de la démo Atelier Pétrusse : titre « Un costume qui n'existe qu'une fois. » à côté d'une photo en noir et blanc de mains qui boutonnent une veste, dans une arche dorée"),
  },
];

export const entryBySlug = (slug: string) => catalogue.find((e) => e.slug === slug);

/** Chiffres du catalogue, calculés (jamais saisis à la main). */
export const catalogueStats = {
  demos: catalogue.length,
  countries: new Set(catalogue.map((e) => e.country)).size,
  languages: new Set(catalogue.flatMap((e) => e.locales)).size,
  pages: catalogue.reduce((n, e) => n + e.pages, 0),
};
