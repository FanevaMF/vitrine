import { SITE_BASE } from "@/sites/dentiste-bruxelles/base";
/**
 * Configuration NEUTRE (indépendante de la langue) d'« Émail », cabinet dentaire fictif à Etterbeek (Bruxelles).
 *
 * Ici : identité, coordonnées, pays, thème, règles de rendez-vous et données structurées (soins, photos…).
 * Aucun texte lisible par le visiteur : tout le texte vit dans i18n/content/<langue>.ts.
 * Pays = paramètre : `settings.country` pilote les formats (téléphone +32, code postal, identifiants BCE).
 */
import type { BookingRules } from "./lib/booking";

// ─── Établissement ────────────────────────────────────────────────────────

export const business = {
  name: "Émail",
  legalName: "Émail SRL (fictive)",
  url: "https://dentiste.votredomaine.be",
  /**
   * Aucune plage de numéros fictifs n'a été trouvée auprès de l'IBPT (C1, decision.md) : comme en Suisse (P20), ce
   * numéro est volontairement trop court d'un chiffre. Il ne peut appartenir à personne.
   */
  phone: "02 000 00 0",
  phoneIsFictional: true,
  /**
   * Garde dentaire bruxelloise (soir et week-end) : numéro RÉEL, publié par la Ville de Bruxelles
   * (https://www.bruxelles.be/services-de-garde, consulté le 12/10/2026). À revérifier avant toute mise en ligne.
   */
  emergencyPhone: "02 426 10 26",
  emergencySource: "https://www.bruxelles.be/services-de-garde",
  email: "contact@votredomaine.be",
  address: { street: "Rue de la Démo 12", postalCode: "1040", city: "Etterbeek" },
  /** Identifiants belges (fictifs, manifestement) : numéro d'entreprise BCE, TVA et numéro INAMI. */
  bce: "0000.000.000",
  vat: "BE0000.000.000",
  inami: "0-00000-00-000",
} as const;

export const settings = {
  country: "BE" as "FR" | "CH" | "BE",
  currency: "EUR" as "EUR" | "CHF",
  timeZone: "Europe/Brussels",
  /** Démo : bandeau visible, mentions « fictif », pas de vrai numéro. */
  isDemo: true,
  /** false = noindex (meta + X-Robots-Tag) tant que le porteur du projet n'en décide pas autrement (P4). */
  indexable: false,
  /** Type schema.org (sous-type de MedicalBusiness et de LocalBusiness). */
  schemaType: "Dentist",
  /** "simulation" : le formulaire de rendez-vous ne fait rien partir (P11) · "email" : envoi réel (Resend, à brancher). */
  formMode: "simulation" as "simulation" | "email",
} as const;

// ─── Thème : concept C « Respire » (V44) ──────────────────────────────────

export const theme = {
  /**
   * Contrastes calculés (WCAG 2.1, 12/10/2026) : nuit/lait 13,94 · textMuted/lait 6,15 · nuit/lilas 11,93 ·
   * blanc/prune 7,02 · prune/lait 6,38 · lilas2 sur nuit 10,1 (texte clair sur fond nuit).
   * La prune est le SEUL accent : boutons, liens d'action, focus.
   */
  colors: {
    brand: "#1E2340",
    accent: "#6A3FB5",
    accentHover: "#5A33A0",
    accentSoft: "#E6E0F5",
    accentOnDark: "#D9CCF4",
    bg: "#F5F3FB",
    surface: "#FFFFFF",
    bgAlt: "#E6E0F5",
    text: "#1E2340",
    textMuted: "#565A73",
    border: "#DED7EF",
    danger: "#B3261E",
    onDarkMuted: "#D6D3E6",
    halo1: "#D9CCF4",
    halo2: "#CFE3F2",
    halo3: "#F6D9E6",
    haloDeep: "#3E6FA8",
  },
  fonts: { heading: "Outfit", body: "Atkinson Hyperlegible Next" },
} as const;

// ─── Navigation (clés de pages, i18n/routes.ts ; les libellés sont dans le contenu) ─

/** Liens de l'en-tête, dans l'ordre (les libellés néerlandais sont longs : quatre liens au plus). */
export const navigationKeys = ["treatments", "visit", "emergency", "practice"] as const;
/** Colonnes du pied de page : clé = titre (content.footer.columns), valeur = pages. */
export const footerColumns = { care: ["treatments", "visit", "emergency", "fees"], practice: ["practice", "appointment", "contact"], info: ["legal", "privacy"] } as const;

// ─── Soins (le texte est dans content.treatments.items[id]) ───────────────

export const treatmentIds = ["checkup", "decay", "children", "gums", "crowns"] as const;
export type TreatmentId = (typeof treatmentIds)[number];

/** Durée indicative en minutes et nombre de séances : affichés comme ordres de grandeur, jamais comme des engagements. */
export const treatments: Record<TreatmentId, { image: string; minutes?: number; sessions: { min: number; max: number } }> = {
  checkup: { image: `${SITE_BASE}/images/miroir.webp`, minutes: 30, sessions: { min: 1, max: 1 } },
  decay: { image: `${SITE_BASE}/images/modele-dent.webp`, minutes: 45, sessions: { min: 1, max: 3 } },
  children: { image: `${SITE_BASE}/images/enfants.webp`, minutes: 20, sessions: { min: 1, max: 1 } },
  gums: { image: `${SITE_BASE}/images/gencives.webp`, minutes: 60, sessions: { min: 1, max: 4 } },
  crowns: { image: `${SITE_BASE}/images/couronnes.webp`, sessions: { min: 2, max: 4 } },
};

// ─── Photos (public/images ; crédits dans CREDITS.md) ─────────────────────

export const images = {
  heroSky: `${SITE_BASE}/images/hero-ciel.webp`,
  room: `${SITE_BASE}/images/cabinet-soins.webp`,
  waiting: `${SITE_BASE}/images/salle-attente.webp`,
  tea: `${SITE_BASE}/images/the.webp`,
  mirror: `${SITE_BASE}/images/miroir.webp`,
  model: `${SITE_BASE}/images/modele-dent.webp`,
  teapot: `${SITE_BASE}/images/theiere.webp`,
  lavender: `${SITE_BASE}/images/lavande.webp`,
  park: `${SITE_BASE}/images/cinquantenaire.webp`,
  street: `${SITE_BASE}/images/rue-bruxelles.webp`,
} as const;
export type ImageKey = keyof typeof images;

/** Mosaïque « Le cabinet » de l'accueil, dans l'ordre (légendes et textes alternatifs dans content.home.gallery). */
export const galleryKeys = ["room", "waiting", "tea", "mirror"] as const satisfies ReadonlyArray<ImageKey>;
/** Photo de chaque étape de la première visite (5 étapes, texte dans content.visitSteps). */
export const visitImages = ["tea", "waiting", "mirror", "model", "teapot"] as const satisfies ReadonlyArray<ImageKey>;

// ─── Rendez-vous (règles neutres ; libellés dans content.appointment) ─────

/** Motifs proposés : liste FERMÉE et non médicale (aucun champ libre de santé, art. 9 RGPD ; D4-9). */
export const appointmentReasons = ["checkup", "care", "child", "emergency", "other"] as const;
export type AppointmentReason = (typeof appointmentReasons)[number];

/** Langues de consultation proposées (identiques aux langues du site). */
export const consultationLanguages = ["fr", "nl", "en"] as const;

/** Horaires d'ouverture et créneaux (exemple, fuseau Europe/Brussels). Une seule source : affichage, formulaire, API, JSON-LD. */
export const booking: BookingRules = {
  timeZone: "Europe/Brussels",
  services: [
    { id: "morning", opens: "08:30", closes: "12:30", slots: ["08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00"] },
    { id: "afternoon", opens: "13:30", closes: "18:30", slots: ["13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"] },
    { id: "saturday", opens: "09:00", closes: "12:00", slots: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"] },
  ],
  week: [
    { day: 1, services: ["morning", "afternoon"] },
    { day: 2, services: ["morning", "afternoon"] },
    { day: 3, services: ["morning", "afternoon"] },
    { day: 4, services: ["morning", "afternoon"] },
    { day: 5, services: ["morning", "afternoon"] },
    { day: 6, services: ["saturday"] },
  ],
  closures: [{ from: "2026-12-24", to: "2027-01-03" }],
  maxDaysAhead: 60,
  minLeadMinutes: 120,
};

/** Appels « téléphone » de la démo : le numéro étant fictif, le lien mène à l'explication plutôt qu'à un appel. */
export function phoneHref(contactPath: string): string {
  return business.phoneIsFictional ? `${contactPath}#telephone` : `tel:+32${business.phone.replace(/\D/g, "").slice(1)}`;
}

/** Lien d'appel vers la garde dentaire (numéro réel). */
export const emergencyHref = `tel:+32${business.emergencyPhone.replace(/\D/g, "").slice(1)}`;
