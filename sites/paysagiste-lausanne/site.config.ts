import { SITE_BASE } from "@/sites/paysagiste-lausanne/base";
/**
 * Configuration NEUTRE (indépendante de la langue) d'« Atelier Molasse », paysagiste fictif à Lausanne.
 *
 * Ici : identité, coordonnées, pays, thème, données structurées (prestations, communes…).
 * Aucun texte lisible par le visiteur : tout le texte vit dans i18n/content/<langue>.ts.
 * Pays = paramètre : `settings.country` pilote les formats (CHF, téléphone, NPA, identifiants légaux).
 */
// ─── Établissement ────────────────────────────────────────────────────────

export const business = {
  name: "Atelier Molasse",
  legalName: "Atelier Molasse Sàrl (fictive)",
  url: "https://paysagiste.votredomaine.ch",
  /**
   * L'OFCOM ne réserve aucune plage de numéros aux fictions et recommande des numéros trop courts d'un chiffre ou plus
   * (décision P20, voir decision.md). Ce numéro est volontairement incomplet : il ne peut appartenir à personne.
   */
  phone: "021 000 00 0",
  phoneIsFictional: true,
  email: "contact@votredomaine.ch",
  address: { street: "Rue de la Démo 12", postalCode: "1003", city: "Lausanne", region: "VD" },
  foundedYear: 2016,
  /** Identifiants légaux suisses (fictifs) : IDE et numéro de TVA. */
  ide: "CHE-000.000.000",
  vat: "CHE-000.000.000 TVA",
  social: { instagram: "#" },
} as const;

export const settings = {
  country: "CH" as "FR" | "CH" | "BE",
  currency: "CHF" as "EUR" | "CHF",
  timeZone: "Europe/Zurich",
  /** Démo : bandeau visible, mentions « fictif », pas de vrai numéro. */
  isDemo: true,
  /** false = noindex (meta + X-Robots-Tag) tant que le porteur du projet n'en décide pas autrement (P4). */
  indexable: false,
  /** Type schema.org le plus proche d'un paysagiste. */
  schemaType: "HomeAndConstructionBusiness",
  priceRange: "$$",
  /** "simulation" : le formulaire de devis ne fait rien partir (P11) · "email" : envoi réel (Resend, à brancher). */
  formMode: "simulation" as "simulation" | "email",
} as const;

// ─── Thème : concept A « Courbes de niveau » (V36) ────────────────────────

export const theme = {
  /**
   * Contrastes calculés (WCAG 2.1) : text/bg 13,70 · textMuted/bg 6,01 (bgAlt 5,44, surface 6,86) · brand/bg 12,38 ·
   * brand600/bg 6,87 · brand/accent 11,03 (accentHover 9,25) · accentOnDark/brand 11,03.
   * Le lime n'est PAS lisible sur fond clair (1,12) : le bouton principal porte un contour de la couleur de marque
   * (12,38) et le lime ne sert jamais de texte sur fond clair.
   */
  colors: {
    brand: "#14302A",
    brand600: "#2D5A4C",
    accent: "#C9F26B",
    accentHover: "#B5E04F",
    accentOnDark: "#C9F26B",
    accentSoft: "#E1E7DA",
    bg: "#EEF1E9",
    surface: "#FFFFFF",
    bgAlt: "#E1E7DA",
    text: "#1A2621",
    textMuted: "#4E5E56",
    border: "#C7D1C2",
    danger: "#9B1C1C",
    onDarkMuted: "#C9D3CB",
  },
  fonts: { heading: "Bricolage Grotesque", body: "Instrument Sans" },
  style: {
    radius: { card: "28px", control: "999px", media: "28px", pill: "999px", soft: "20px" },
    shadows: "none" as "soft" | "none",
    decor: "minimal" as "blobs" | "minimal",
    logoMark: true,
    header: "floating" as "classic" | "centered" | "floating",
    footer: "columns" as "columns" | "editorial",
    cards: "box" as "box" | "rule",
    pageIntro: "band" as "band" | "centered",
    motion: "subtle" as "subtle" | "editorial",
    heading: { weight: "600", transform: "none", tracking: "-0.03em" },
    eyebrow: { transform: "uppercase", tracking: "0.14em" },
    button: { transform: "none", tracking: "0", weight: "600" },
  },
} as const;

// ─── Navigation (clés de pages, i18n/routes.ts ; les libellés sont dans le contenu) ─

/** Pages de l'en-tête, dans l'ordre. Une page apparaît ici dès qu'elle existe (sinon le lien mènerait à une 404). */
/** Quatre liens seulement : en allemand les libellés sont longs ; la zone d'intervention reste dans le pied de page. */
export const navigationKeys = ["services", "projects", "seasons", "about"] as const;
/** Colonnes du pied de page : clé = titre (content.footer.columns), valeur = pages. */
export const footerColumns = { studio: ["about", "area", "contact"], info: ["legal", "privacy"] } as const;

// ─── Formulaire de devis (options neutres ; libellés dans le contenu) ─────

export const quoteOptions = {
  /** Types de projet = prestations + « autre ». */
  projectTypes: ["creation", "maintenance", "drystone", "greenroof", "trees", "water", "other"] as const,
  /** xs < 100 m² · s 100–300 · m 300–1 000 · l > 1 000. */
  sizes: ["xs", "s", "m", "l", "unknown"] as const,
  /** Budgets indicatifs en CHF hors TVA : bornes seulement ; le texte est composé avec formatPrice dans la langue de la page. */
  budgets: [
    { key: "lt5k", max: 5000 },
    { key: "5to15k", min: 5000, max: 15000 },
    { key: "15to40k", min: 15000, max: 40000 },
    { key: "gt40k", min: 40000 },
    { key: "unknown" },
  ] as ReadonlyArray<{ key: string; min?: number; max?: number }>,
  timings: ["asap", "m3", "m6", "flexible"] as const,
  maxPhotos: 5,
  /** Plafond total des photos APRÈS réduction côté navigateur ; Vercel limite le corps d'une requête à 4,5 Mo. */
  maxPhotosBytes: 4 * 1024 * 1024,
};

// ─── Données structurées (le texte est dans i18n/content) ─────────────────

/** Les six prestations. `id` relie la donnée neutre à son texte traduit (content.services.items[id]). */
export const serviceIds = ["creation", "maintenance", "drystone", "greenroof", "trees", "water"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const services: Record<ServiceId, { latin: string; image: string }> = {
  creation: { latin: "Hortus novus", image: `${SITE_BASE}/images/services/creation.webp` },
  maintenance: { latin: "Cura annua", image: `${SITE_BASE}/images/services/entretien.webp` },
  drystone: { latin: "Lapis siccus", image: `${SITE_BASE}/images/services/pierre-seche.webp` },
  greenroof: { latin: "Tectum viride", image: `${SITE_BASE}/images/services/toiture.webp` },
  trees: { latin: "Arbores et sepes", image: `${SITE_BASE}/images/services/arbres.webp` },
  water: { latin: "Aqua sapiens", image: `${SITE_BASE}/images/services/eau.webp` },
};

/** Quatre projets types de l'accueil (données neutres ; le texte est dans content.home.projects). Exemples illustratifs. */
export const projectIds = ["terraces", "cityGarden", "dryGarden", "hedge"] as const;
export type ProjectId = (typeof projectIds)[number];
export type Season = "spring" | "summer" | "autumn" | "winter";

export const projects: Record<ProjectId, { image: string; place: string; season: Season; size: { kind: "area" | "length"; value: number }; duration: { value: number; unit: "day" | "week" } }> = {
  terraces: { image: `${SITE_BASE}/images/projects/terrasses.webp`, place: "Chailly", season: "summer", size: { kind: "area", value: 640 }, duration: { value: 4, unit: "week" } },
  cityGarden: { image: `${SITE_BASE}/images/projects/jardin-de-ville.webp`, place: "Sous-Gare", season: "spring", size: { kind: "area", value: 85 }, duration: { value: 1, unit: "week" } },
  dryGarden: { image: `${SITE_BASE}/images/projects/jardin-sec.webp`, place: "Pully", season: "autumn", size: { kind: "area", value: 210 }, duration: { value: 2, unit: "week" } },
  hedge: { image: `${SITE_BASE}/images/projects/haie.webp`, place: "Épalinges", season: "winter", size: { kind: "length", value: 48 }, duration: { value: 3, unit: "day" } },
};

/**
 * Communes desservies (noms propres, identiques dans toutes les langues). Liste proposée, à valider.
 * Les altitudes seront ajoutées en phase 3, vérifiées sur une source officielle.
 */
/**
 * Sources officielles des « règles à connaître » (texte dans content.rules). Consultées le 05/10/2026 ; à revérifier
 * avant toute mise en ligne réelle (les règles évoluent).
 */
export const ruleSources = {
  laurel: "https://www.bafu.admin.ch/fr/modification-de-la-reglementation-sur-les-plantes-exotiques-envahissantes",
  felling: "https://www.lausanne.ch/prestations/parcs-et-domaines/demande-abattage-arbres.html",
  nesting: "https://www.birdlife.ch/fr/content/achtung-vogelnester-bitte-straucher-jetzt-nur-moderat-zuruckschneiden",
  herbicides: "https://www.bafu.admin.ch/dam/bafu/fr/dokumente/chemikalien/fachinfo-daten/merkblatt_verwendungsverbotefuerunkrautvertilgungsmittelaufundan.pdf.download.pdf/fiche_interdictiondherbicidessurlesroutescheminsplacesterrassese.pdf",
  lavaux: "https://whc.unesco.org/fr/list/1243/",
  subsidy: "https://www.lausanne.ch/vie-pratique/nature/la-nature-et-vous/la-ville-me-soutient/subventions-amenagement-nature.html",
} as const;
export type RuleId = keyof typeof ruleSources;
export const ruleIds = Object.keys(ruleSources) as RuleId[];

/** Photos de la page « L'atelier » et du hero (dossier public/images ; crédits dans CREDITS.md). */
export const images = { hero: `${SITE_BASE}/images/hero.webp`, about: `${SITE_BASE}/images/atelier-plantation.webp` } as const;

/** Photos du sélecteur de saisons (carrées). */
export const seasonImages: Record<Season, string> = {
  spring: `${SITE_BASE}/images/seasons/printemps-travail.webp`,
  summer: `${SITE_BASE}/images/seasons/ete-travail.webp`,
  autumn: `${SITE_BASE}/images/seasons/automne-travail.webp`,
  winter: `${SITE_BASE}/images/seasons/hiver-travail.webp`,
};

export const communes = ["Lausanne", "Pully", "Lutry", "Prilly", "Renens", "Épalinges", "Le Mont-sur-Lausanne", "Belmont-sur-Lausanne", "Morges"] as const;

/** Appels « téléphone » de la démo : le numéro étant fictif, le lien mène à l'explication plutôt qu'à un appel. */
export function phoneHref(contactPath: string): string {
  return business.phoneIsFictional ? `${contactPath}#telephone` : `tel:+41${business.phone.replace(/\D/g, "").slice(1)}`;
}
