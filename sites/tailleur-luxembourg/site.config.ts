import { SITE_BASE } from "@/sites/tailleur-luxembourg/base";
/**
 * Configuration NEUTRE (indépendante de la langue) de l'« Atelier Pétrusse », tailleur sur mesure fictif à
 * Luxembourg-Grund (V48, maquette A « Fil d'or », version produit).
 *
 * Ici : identité, coordonnées, pays, thème, pièces, étoffes, photos et règles de rendez-vous.
 * Aucun texte lisible par le visiteur : tout le texte vit dans i18n/content/<langue>.ts.
 * Pays = paramètre : `settings.country` pilote les formats (téléphone +352, code postal L-1234, RCS).
 */
import type { BookingRules } from "./lib/booking";

// ─── Établissement ────────────────────────────────────────────────────────

export const business = {
  name: "Atelier Pétrusse",
  legalName: "Atelier Pétrusse SARL (fictive)",
  url: "https://tailleur.votredomaine.lu",
  /**
   * Plage de numéros fictifs luxembourgeoise non vérifiée auprès de l'ILR (C5, decision.md) : comme en Suisse (P20)
   * et en Belgique, le numéro est volontairement trop court pour n'appartenir à personne.
   */
  phone: "+352 00 00 0",
  phoneIsFictional: true,
  email: "atelier@votredomaine.lu",
  address: { street: "Rue de la Démo 12", postalCode: "L-0000", city: "Luxembourg-Grund" },
  /** Identifiants luxembourgeois (fictifs, manifestement) : RCS, TVA, autorisation d'établissement. Formats à vérifier (C5). */
  rcs: "B 000000",
  vat: "LU00000000",
  permit: "00000000/0",
} as const;

export const settings = {
  country: "LU" as "FR" | "CH" | "BE" | "LU",
  currency: "EUR" as "EUR" | "CHF",
  timeZone: "Europe/Luxembourg",
  /** Démo : bandeau visible, mentions « fictif », pas de vrai numéro. */
  isDemo: true,
  /** false = noindex (meta + X-Robots-Tag) tant que le porteur du projet n'en décide pas autrement. */
  indexable: false,
  /** Type schema.org : aucun type « tailleur » n'existe ; ClothingStore est le plus proche (à trancher au validateur). */
  schemaType: "ClothingStore",
  /** "simulation" : le formulaire de rendez-vous ne fait rien partir · "email" : envoi réel (Resend, à brancher). */
  formMode: "simulation" as "simulation" | "email",
} as const;

// ─── Thème : concept A « Fil d'or » (V48, P34) ────────────────────────────

export const theme = {
  /**
   * Contrastes calculés (WCAG 2.1, 13–14/10/2026) : ivoire/nuit 15,55 · ivoire/surface 12,22 · textMuted/nuit 7,08 ·
   * textMuted/nuitAlt 6,25 · textMuted/surface 5,56 · or/nuit 7,72 · or/surface 6,07 · nuit sur or 7,72 (boutons) ·
   * nuit sur or survol 9,63 · danger/nuit 7,42. Sections claires : nuit/ivoire 15,55 · inkMuted/ivoire 6,21 ·
   * accentInk/ivoire 4,97 (l'or #C9A45C ne fait que 4,31:1 sur l'ivoire : jamais de texte doré clair sur fond clair).
   * L'or est le SEUL accent : boutons, liens d'action, focus.
   */
  colors: {
    brand: "#0E1624",
    accent: "#C9A45C",
    accentHover: "#D9B977",
    accentInk: "#7E6129",
    bg: "#0E1624",
    bgAlt: "#16213A",
    surface: "#1D2A47",
    text: "#F3EDE2",
    textMuted: "#A8A196",
    ivory: "#F3EDE2",
    inkMuted: "#5E5649",
    border: "#3A4258",
    danger: "#E58F86",
  },
  fonts: { heading: "Bodoni Moda", body: "Hanken Grotesk" },
} as const;

// ─── Navigation (clés de pages, i18n/routes.ts ; les libellés sont dans le contenu) ─

/** Liens de l'en-tête, dans l'ordre (l'allemand est long : quatre liens au plus). */
export const navigationKeys = ["bespoke", "cloths", "craft", "wedding"] as const;
/** Colonnes du pied de page : clé = titre (content.footer.columns), valeur = pages. */
export const footerColumns = { collection: ["bespoke", "cloths", "wedding", "alterations"], house: ["craft", "appointment", "contact"], info: ["legal", "privacy"] } as const;

// ─── Photos (public/demo/tailleur-luxembourg/images ; crédits dans CREDITS.md) ─

export const images = {
  hero: `${SITE_BASE}/images/hero-smoking.webp`,
  suit: `${SITE_BASE}/images/costume.webp`,
  jacket: `${SITE_BASE}/images/veste.webp`,
  womensSuit: `${SITE_BASE}/images/tailleur-femme.webp`,
  coat: `${SITE_BASE}/images/manteau.webp`,
  shirt: `${SITE_BASE}/images/chemise.webp`,
  threePiece: `${SITE_BASE}/images/trois-pieces.webp`,
  sleeve: `${SITE_BASE}/images/detail-manche.webp`,
  pocket: `${SITE_BASE}/images/detail-pochette.webp`,
  cuff: `${SITE_BASE}/images/detail-poignet.webp`,
  buttoning: `${SITE_BASE}/images/detail-boutonnage.webp`,
  forms: `${SITE_BASE}/images/detail-bustes.webp`,
  lookWomanCheck: `${SITE_BASE}/images/lookbook-femme-galles.webp`,
  lookWomanBlack: `${SITE_BASE}/images/lookbook-femme-noir.webp`,
  lookManBlue: `${SITE_BASE}/images/lookbook-homme-bleu.webp`,
  lookFormBlack: `${SITE_BASE}/images/lookbook-buste-noir.webp`,
  wedding: `${SITE_BASE}/images/mariage-smoking.webp`,
  /** Veste du nuancier : photo claire en niveaux de gris et masque de la veste seule (même cadrage, 720 × 900). */
  swatchJacket: `${SITE_BASE}/images/veste-nuancier-complete.webp`,
  swatchJacketMask: `${SITE_BASE}/images/veste-nuancier-complete-masque.webp`,
} as const;
export type ImageKey = keyof typeof images;

// ─── Pièces (le texte est dans content.pieces.items[id]) ──────────────────

export const pieceIds = ["suit", "jacket", "womensSuit", "coat", "shirt", "threePiece"] as const;
export type PieceId = (typeof pieceIds)[number];

/**
 * Prix « à partir de » (exemple, TVA comprise) et délai indicatif en semaines. `focus` : cadrage de la photo
 * (object-position) pour qu'aucun visage ne soit au centre de l'image.
 */
export const pieces: Record<PieceId, { image: ImageKey; from: number; weeks: { min: number; max: number }; fittings: number; focus?: string }> = {
  suit: { image: "suit", from: 2400, weeks: { min: 6, max: 8 }, fittings: 2 },
  jacket: { image: "jacket", from: 1600, weeks: { min: 5, max: 7 }, fittings: 2, focus: "50% 30%" },
  womensSuit: { image: "womensSuit", from: 2200, weeks: { min: 6, max: 8 }, fittings: 2, focus: "50% 22%" },
  coat: { image: "coat", from: 2900, weeks: { min: 7, max: 9 }, fittings: 2, focus: "50% 85%" },
  shirt: { image: "shirt", from: 240, weeks: { min: 3, max: 4 }, fittings: 1 },
  threePiece: { image: "threePiece", from: 2900, weeks: { min: 7, max: 9 }, fittings: 2 },
};

/** Grandes cases de la collection (accueil) : les deux premières pièces en grand. */
export const collectionLayout: Record<PieceId, "tall" | "wide" | "small"> = {
  suit: "tall",
  jacket: "wide",
  womensSuit: "wide",
  coat: "small",
  shirt: "small",
  threePiece: "small",
};

// ─── Détails, lookbook ────────────────────────────────────────────────────

export const detailImages = ["sleeve", "pocket", "cuff", "buttoning", "forms"] as const satisfies ReadonlyArray<ImageKey>;
/** Lookbook : colonne qui monte, colonne qui descend (textes alternatifs dans content.home.lookbook.alts). */
export const lookbookColumns = [
  ["lookWomanCheck", "lookWomanBlack"],
  ["lookManBlue", "lookFormBlack"],
] as const satisfies ReadonlyArray<ReadonlyArray<ImageKey>>;
export const lookbookFocus: Partial<Record<ImageKey, string>> = { lookWomanCheck: "50% 80%", lookManBlue: "50% 75%" };

// ─── Étoffes (nuancier) : motif CSS (site.css, .cloth-<id>) et grammage ───

export const clothIds = ["flannel", "tweed", "glen", "chalk", "herringbone", "linen"] as const;
export type ClothId = (typeof clothIds)[number];
/** Grammage en g/m² (fourchette indicative) et angle de la carte dans l'éventail. */
export const cloths: Record<ClothId, { grams: [number, number]; angle: number }> = {
  flannel: { grams: [340, 400], angle: -36 },
  tweed: { grams: [400, 500], angle: -22 },
  glen: { grams: [280, 320], angle: -8 },
  chalk: { grams: [260, 300], angle: 6 },
  herringbone: { grams: [320, 380], angle: 20 },
  linen: { grams: [220, 260], angle: 34 },
};
/** Étoffe ouverte par défaut dans le nuancier. */
export const defaultCloth: ClothId = "glen";

// ─── Rendez-vous (règles neutres ; libellés dans content.appointment) ─────

/** Pièce envisagée (liste fermée). */
export const appointmentPieces = ["suit", "jacket", "womensSuit", "coat", "shirt", "ceremony", "alterations", "undecided"] as const;
export type AppointmentPiece = (typeof appointmentPieces)[number];

/** Langues d'accueil proposées (identiques aux langues du site). */
export const consultationLanguages = ["fr", "de", "en"] as const;

/** Une séance de mesures dure 1 h 30 : créneaux espacés d'autant (exemple, fuseau Europe/Luxembourg). */
export const booking: BookingRules = {
  timeZone: "Europe/Luxembourg",
  services: [
    { id: "day", opens: "10:00", closes: "19:00", slots: ["10:00", "11:30", "14:00", "15:30", "17:00"] },
    { id: "saturday", opens: "10:00", closes: "17:00", slots: ["10:00", "11:30", "14:00", "15:30"] },
  ],
  week: [
    { day: 2, services: ["day"] },
    { day: 3, services: ["day"] },
    { day: 4, services: ["day"] },
    { day: 5, services: ["day"] },
    { day: 6, services: ["saturday"] },
  ],
  closures: [{ from: "2026-12-24", to: "2027-01-04" }],
  maxDaysAhead: 90,
  minLeadMinutes: 24 * 60,
};

/** Appels « téléphone » de la démo : le numéro étant fictif, le lien mène à l'explication plutôt qu'à un appel. */
export function phoneHref(contactPath: string): string {
  return business.phoneIsFictional ? `${contactPath}#telephone` : `tel:${business.phone.replace(/[^\d+]/g, "")}`;
}
