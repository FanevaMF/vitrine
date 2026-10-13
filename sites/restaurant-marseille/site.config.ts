import { SITE_BASE, SITE_SLUG } from "@/sites/restaurant-marseille/base";
import { ficheHref } from "@/sites/registry";
/**
 * Le Havre — restaurant gastronomique à Marseille : contenu complet du site de démonstration.
 * Tout le texte du site vit ici : les composants ne contiennent aucun texte en dur.
 * Établissement, chef, numéros, prix, plats et avis sont FICTIFS (site de démonstration).
 */

import type { BookingRules } from "@/sites/restaurant-marseille/lib/booking";

// ─── Types ────────────────────────────────────────────────────────────────

export type Seo = { title: string; description: string };
export type Img = { src: string; alt: string };
export type Faq = { question: string; answer: string };
export type Step = { title: string; text: string };
export type TextSection = { title: string; paragraphs: string[]; list?: string[] };

/** Les 14 allergènes à déclaration obligatoire (règlement UE n° 1169/2011, annexe II). */
export type AllergenCode =
  | "gluten"
  | "crustaces"
  | "oeufs"
  | "poissons"
  | "arachides"
  | "soja"
  | "lait"
  | "fruits-a-coque"
  | "celeri"
  | "moutarde"
  | "sesame"
  | "sulfites"
  | "lupin"
  | "mollusques";

export type Dish = {
  name: string;
  description?: string;
  allergens: AllergenCode[];
  vegetarian?: boolean;
};

export type SetMenu = {
  slug: string;
  name: string;
  /** Prix par personne, en unités de la devise (formaté selon le pays). */
  price: number;
  availability: string;
  description: string;
  courses: Dish[];
  pairing?: { label: string; price: number };
  /** Variante végétarienne possible sur demande à la réservation. */
  vegetarianOnRequest?: boolean;
};

export type Review = {
  author: string;
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  text: string;
  isExample: true;
};

export type GalleryItem = Img & { caption?: string; wide?: boolean };

/** Sections de l'accueil, dans l'ordre d'affichage : en retirer une suffit à la masquer. */
export type HomeSection = "hero" | "marquee" | "highlights" | "chef" | "menus" | "gallery" | "reviews" | "practical" | "faq" | "finalCta";

// ─── Établissement ────────────────────────────────────────────────────────

export const business = {
  name: "Le Havre",
  legalName: "Le Havre SAS (fictive)",
  tagline: "Restaurant gastronomique à Marseille",
  trade: "Restaurant gastronomique",
  city: "Marseille",
  url: "https://restaurant.votredomaine.fr",
  // Plage de numéros réservée par l'ARCEP aux fictions : 04 65 71 xx xx
  phone: "04 65 71 30 12",
  phoneHref: "tel:+33465713012",
  email: "contact@votredomaine.fr",
  address: {
    street: "12 rue de la Démo",
    postalCode: "13007",
    city: "Marseille",
    full: "12 rue de la Démo, 13007 Marseille",
  },
  foundedYear: 2019,
  capacity: 28,
  siret: "000 000 000 00000 (fictif)",
  rcs: "RCS Marseille 000 000 000 (fictif)",
  vat: "FR00 000000000 (fictif)",
  social: { instagram: "#" },
} as const;

export const theme = {
  /**
   * Palette « ivoire et encre » (concept A, maison éditoriale), propre à demo2. Variables CSS --brand, --accent…
   * Contrastes calculés (WCAG 2.1) : surface/accent 17,22 ; bg/accentHover 10,74 ; brand/accentOnDark 16,34 ;
   * brand600/bg 6,89 (bgAlt 6,25) ; textMuted/bg 6,51 (bgAlt 5,90, accentSoft 5,64) ; text/bg 16,34 ;
   * danger/bg 7,30 ; onDarkMuted/brand 11,91. Bordure décorative seulement (1,52).
   */
  colors: {
    brand: "#161513",
    brand600: "#5A5246",
    accent: "#161513",
    accentHover: "#3A3631",
    accentOnDark: "#F6F2EA",
    accentSoft: "#E9E2D4",
    bg: "#F6F2EA",
    surface: "#FBF8F2",
    bgAlt: "#EDE7DB",
    text: "#161513",
    textMuted: "#5C564C",
    border: "#CFC6B6",
    danger: "#9B1C1C",
    onDarkMuted: "#D8D0C0",
  },
  fonts: { heading: "Cormorant Garamond", body: "Jost" },
  /**
   * Style d'ensemble, exposé en variables CSS et attributs de <html> : change l'allure du site sans toucher aux composants.
   * Concept A « maison éditoriale » : logo centré entre les liens, sections numérotées, blocs séparés par des filets
   * (pas de cartes), angles droits, aucune ombre, pied de page sans colonnes avec le nom en très grand.
   */
  style: {
    radius: { card: "0px", control: "0px", media: "0px", pill: "0px", soft: "0px" },
    shadows: "none" as "soft" | "none",
    decor: "minimal" as "blobs" | "minimal",
    logoMark: false,
    /** "classic" : logo à gauche, liens, boutons à droite · "centered" : liens de part et d'autre du nom centré. */
    header: "centered" as "classic" | "centered",
    /** "columns" : colonnes de liens · "editorial" : nom en très grand, adresse et horaires, liens sur une ligne. */
    footer: "editorial" as "columns" | "editorial",
    /** "box" : cartes encadrées · "rule" : blocs ouverts séparés par un filet supérieur. */
    cards: "rule" as "box" | "rule",
    /** "band" : en-tête de page sur fond alterné · "centered" : titre centré sur fond de page, filet dessous. */
    pageIntro: "centered" as "band" | "centered",
    /**
     * "subtle" : apparitions simples · "editorial" : motion design (zoom et parallaxe du hero, masques sur les titres,
     * dévoilement des photos en rideau, bandeau défilant, boutons à remplissage glissant). Toujours désactivé si
     * l'utilisateur demande moins de mouvement ; seuls transform et opacity sont animés.
     */
    motion: "editorial" as "subtle" | "editorial",
    heading: { weight: "500", transform: "none", tracking: "-0.005em" },
    eyebrow: { transform: "uppercase", tracking: "0.22em" },
    button: { transform: "uppercase", tracking: "0.16em", weight: "500" },
  },
} as const;

// ─── Réservation : services, créneaux, ouverture ──────────────────────────

export const booking: BookingRules = {
  timeZone: "Europe/Paris",
  services: [
    {
      id: "dejeuner",
      label: "Déjeuner",
      opens: "12:00",
      closes: "14:30",
      slots: ["12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30"],
    },
    {
      id: "diner",
      label: "Dîner",
      opens: "19:30",
      closes: "22:30",
      slots: ["19:30", "19:45", "20:00", "20:15", "20:30", "20:45", "21:00", "21:15"],
    },
  ],
  week: [
    { day: 0, services: [] },
    { day: 1, services: [] },
    { day: 2, services: ["diner"] },
    { day: 3, services: ["dejeuner", "diner"] },
    { day: 4, services: ["dejeuner", "diner"] },
    { day: 5, services: ["dejeuner", "diner"] },
    { day: 6, services: ["dejeuner", "diner"] },
  ],
  closures: [{ from: "2027-01-04", to: "2027-01-18", label: "Congés d’hiver" }],
  maxGuests: 8,
  maxDaysAhead: 60,
  minLeadMinutes: 120,
};

export const hoursLabels = {
  /** Index 0 = dimanche (convention JavaScript). */
  days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
  closed: "Fermé",
  range: " – ",
  and: " et ",
  closuresTitle: "Fermetures exceptionnelles",
};

// ─── Éléments globaux ─────────────────────────────────────────────────────

export const demoBanner = {
  text: "Site de démonstration — restaurant, chef, prix, plats et avis fictifs.",
  linkLabel: "Vous voulez le même ?",
  linkHref: ficheHref(SITE_SLUG),
};

export const navigation = [
  { label: "Accueil", href: SITE_BASE },
  { label: "La carte", href: `${SITE_BASE}/la-carte` },
  { label: "Le chef", href: `${SITE_BASE}/le-chef` },
  { label: "Privatisation", href: `${SITE_BASE}/privatisation` },
  { label: "Infos pratiques", href: `${SITE_BASE}/infos-pratiques` },
];

export const ctas = {
  call: "Appeler",
  callLong: `Appeler le ${business.phone}`,
  /** Action principale du site (en-tête, barre mobile, fins de page). */
  primary: "Réserver",
  primaryLong: "Réserver une table",
  primaryHref: `${SITE_BASE}/reserver`,
  menu: "Découvrir la carte",
  menuHref: `${SITE_BASE}/la-carte`,
};

export const mobileBar = {
  call: { label: "Appeler", href: business.phoneHref },
  action: { label: "Réserver", href: `${SITE_BASE}/reserver` },
  /** Bouton plein de la barre mobile : la réservation prime sur l'appel. */
  emphasis: "action" as "call" | "action",
};

export const footer = {
  about:
    "Cuisine méditerranéenne de saison à deux pas du Vallon des Auffes. 28 couverts, une carte qui suit la pêche du jour et le marché.",
  /** Mention courte affichée sous la présentation (facultative). */
  badge: "Établissement fictif — site de démonstration",
  columns: [
    {
      title: "Le restaurant",
      links: [
        { label: "La carte", href: `${SITE_BASE}/la-carte` },
        { label: "Le chef", href: `${SITE_BASE}/le-chef` },
        { label: "Privatisation", href: `${SITE_BASE}/privatisation` },
        { label: "Infos pratiques", href: `${SITE_BASE}/infos-pratiques` },
      ],
    },
    {
      title: "Réservation",
      links: [
        { label: "Réserver une table", href: `${SITE_BASE}/reserver` },
        { label: "Groupes et événements", href: `${SITE_BASE}/privatisation` },
      ],
    },
    {
      title: "Informations",
      links: [
        { label: "Mentions légales", href: `${SITE_BASE}/mentions-legales` },
        { label: "Confidentialité", href: `${SITE_BASE}/confidentialite` },
      ],
    },
  ],
  linksTitle: "Plan du site",
  extra: { title: "Accès", text: "Marseille 7e, quartier d’Endoume, à 5 minutes à pied de la Corniche." },
  bottom: `© ${new Date().getFullYear()} Le Havre — site de démonstration. Tous droits réservés.`,
};

// ─── Carte et menus ───────────────────────────────────────────────────────

export const allergenLabels: Record<AllergenCode, string> = {
  gluten: "Gluten",
  crustaces: "Crustacés",
  oeufs: "Œufs",
  poissons: "Poissons",
  arachides: "Arachides",
  soja: "Soja",
  lait: "Lait",
  "fruits-a-coque": "Fruits à coque",
  celeri: "Céleri",
  moutarde: "Moutarde",
  sesame: "Sésame",
  sulfites: "Sulfites",
  lupin: "Lupin",
  mollusques: "Mollusques",
};

export const menus: SetMenu[] = [
  {
    slug: "menu-rade",
    name: "Menu Rade",
    price: 48,
    availability: "Déjeuner, du mercredi au samedi",
    description: "Trois temps autour de la pêche du matin et du marché, pour une pause courte mais soignée.",
    vegetarianOnRequest: true,
    courses: [
      { name: "Tomates anciennes, eau de tomate et basilic", description: "Huile d’olive de la vallée des Baux", allergens: [], vegetarian: true },
      { name: "Poisson de la pêche du jour, fenouil confit et rouille légère", description: "Selon l’arrivage du matin", allergens: ["poissons", "oeufs"] },
      { name: "Navette à la fleur d’oranger, glace au lait d’amande", allergens: ["gluten", "oeufs", "lait", "fruits-a-coque"], vegetarian: true },
    ],
  },
  {
    slug: "menu-calanques",
    name: "Menu Calanques",
    price: 95,
    availability: "Déjeuner et dîner",
    description: "Cinq temps qui racontent la côte, des roches de la rade jusqu’aux collines de l’arrière-pays.",
    vegetarianOnRequest: true,
    pairing: { label: "Accord mets et vins, 4 verres", price: 55 },
    courses: [
      { name: "Supions sautés, encre et citron confit", allergens: ["mollusques"] },
      { name: "Panisse croustillante, brousse du Rove et herbes de garrigue", allergens: ["lait"], vegetarian: true },
      { name: "Daurade royale, jus de bouillabaisse et pommes de terre fumées", allergens: ["poissons", "crustaces", "celeri"] },
      { name: "Épaule d’agneau confite, pois chiches et sarriette", allergens: ["celeri", "sulfites"] },
      { name: "Tarte fine au citron, meringue brûlée", allergens: ["gluten", "oeufs", "lait"], vegetarian: true },
    ],
  },
  {
    slug: "menu-le-havre",
    name: "Menu Le Havre",
    price: 135,
    availability: "Dîner uniquement, servi pour toute la table",
    description: "Sept temps, la version la plus libre de la cuisine du chef, écrite chaque semaine selon la mer.",
    pairing: { label: "Accord mets et vins, 6 verres", price: 85 },
    courses: [
      { name: "Bouchées de bienvenue", description: "Trois bouchées selon le marché", allergens: ["gluten", "lait", "poissons"] },
      { name: "Rouget de roche, fenouil et safran", allergens: ["poissons"] },
      { name: "Poulpe grillé, olives de Nyons et pommes de terre fumées", allergens: ["mollusques"] },
      { name: "Courgette trompette, pistou et chèvre frais", allergens: ["lait"], vegetarian: true },
      { name: "Loup de ligne, beurre blanc au pastis", allergens: ["poissons", "lait", "sulfites"] },
      { name: "Fromages de chèvre affinés, miel de garrigue", allergens: ["lait"], vegetarian: true },
      { name: "Figue rôtie, crème d’amande et sablé breton", allergens: ["gluten", "oeufs", "lait", "fruits-a-coque"], vegetarian: true },
    ],
  },
];

export const menuNotes = {
  priceNote: "Prix nets en euros, taxes et service compris. Prix d’exemple pour la démonstration.",
  allergensTitle: "Allergènes",
  allergensIntro:
    "Les 14 allergènes à déclaration obligatoire sont indiqués pour chaque plat. La liste complète est disponible auprès de notre équipe : signalez toute allergie ou intolérance à la réservation.",
  vegetarianNote: "Une version végétarienne des menus Rade et Calanques est possible : précisez-le à la réservation.",
  seasonNote: "La carte change avec les saisons et l’arrivage : les plats présentés sont un exemple.",
  /** Message sanitaire obligatoire accompagnant toute mention d'alcool (loi Évin) — à faire valider. */
  alcoholWarning: "L’abus d’alcool est dangereux pour la santé, à consommer avec modération.",
};

// ─── Galerie ──────────────────────────────────────────────────────────────

export const gallery: GalleryItem[] = [
  { src: `${SITE_BASE}/images/galerie/salle.jpg`, alt: "Salle aux tables nappées de blanc, chaises en bois et mur de pierre", caption: "La salle, 28 couverts", wide: true },
  { src: `${SITE_BASE}/images/galerie/saumon.jpg`, alt: "Pavé de saumon, fenouil, agrumes et fleurs comestibles sur une assiette blanche, verre de vin et bouquet en fond" },
  { src: `${SITE_BASE}/images/galerie/dressage.jpg`, alt: "Mains nappant une sauce sur une assiette dressée, fond sombre" },
  { src: `${SITE_BASE}/images/galerie/dessert.jpg`, alt: "Dessert de sorbets, fruits rouges, crumble et fleurs comestibles" },
  { src: `${SITE_BASE}/images/galerie/vin.jpg`, alt: "Verres à vin sur une table nappée de blanc, en noir et blanc" },
  { src: `${SITE_BASE}/images/galerie/vallon.jpg`, alt: "Le Vallon des Auffes à Marseille : barques de pêche et pont en arches", caption: "Le Vallon des Auffes, à deux pas", wide: true },
];

// ─── Avis (exemples) ──────────────────────────────────────────────────────

export const reviewsMeta = {
  title: "Ils sont venus à table",
  badge: "Avis exemples",
  disclaimer: "Ces avis sont des exemples rédigés pour la démonstration : ils ne proviennent pas de vrais clients.",
};

export const reviews: Review[] = [
  {
    author: "Claire M.",
    context: "Menu Calanques, dîner",
    rating: 5,
    date: "Septembre 2026",
    text: "Une daurade d’une justesse rare et un service attentif sans être guindé. On sent la mer dans chaque assiette.",
    isExample: true,
  },
  {
    author: "Antoine R.",
    context: "Menu Rade, déjeuner",
    rating: 5,
    date: "Août 2026",
    text: "Le meilleur rapport qualité-prix du quartier pour un déjeuner. Trois plats, une heure et quart, et l’envie de revenir le soir.",
    isExample: true,
  },
  {
    author: "Nadia et Paul",
    context: "Menu Le Havre, anniversaire",
    rating: 5,
    date: "Juin 2026",
    text: "Nous avions signalé une allergie aux fruits à coque : chaque plat a été adapté, et on nous l’a expliqué à table. Merci.",
    isExample: true,
  },
];

// ─── FAQ générale ─────────────────────────────────────────────────────────

export const faq: Faq[] = [
  {
    question: "Comment réserver une table ?",
    answer:
      "En ligne via le formulaire de réservation, ou par téléphone pendant les heures d’ouverture. Les réservations sont ouvertes jusqu’à 60 jours à l’avance. Pour le jour même, appelez-nous.",
  },
  {
    question: "Pouvez-vous adapter le menu à une allergie ou un régime ?",
    answer:
      "Oui, à condition de le savoir à l’avance : indiquez-le dans le formulaire de réservation. Les 14 allergènes réglementaires sont signalés sur la carte, et notre équipe vous renseigne à table.",
  },
  {
    question: "Proposez-vous un menu végétarien ?",
    answer: "Les menus Rade et Calanques existent en version végétarienne, sur demande à la réservation.",
  },
  {
    question: "Les enfants sont-ils les bienvenus ?",
    answer:
      "Oui. Le menu Le Havre étant long, nous conseillons plutôt le déjeuner aux familles avec de jeunes enfants. Une assiette adaptée peut être préparée sur demande.",
  },
  {
    question: "Le restaurant est-il accessible en fauteuil roulant ?",
    answer: "La salle est de plain-pied et les toilettes sont adaptées. Signalez-le à la réservation pour que nous préparions une table facile d’accès.",
  },
  {
    question: "Que se passe-t-il si je dois annuler ?",
    answer: "Prévenez-nous au moins 24 h à l’avance par téléphone ou par e-mail : la table pourra profiter à quelqu’un d’autre. Aucune empreinte bancaire n’est demandée.",
  },
];

// ─── Pages ────────────────────────────────────────────────────────────────

export const pages = {
  home: {
    seo: {
      title: "Le Havre – Restaurant gastronomique à Marseille, cuisine de la mer",
      description:
        "Le Havre, restaurant gastronomique à Marseille (7e) : cuisine méditerranéenne de saison, pêche du jour, menus de 3 à 7 temps. Réservation en ligne.",
    },
    sections: ["hero", "chef", "marquee", "menus", "gallery", "reviews", "practical", "faq", "finalCta"] as HomeSection[],
    marquee: {
      label: "L’esprit de la maison",
      items: ["Pêche du jour", "Marché de saison", "Cuisine de la Méditerranée", "Vallon des Auffes", "28 couverts"],
    },
    /** Sur-titres des sections, numérotés automatiquement (I, II, III…) dans l'ordre d'affichage. */
    kickers: {
      chef: "La maison",
      menus: "La carte",
      gallery: "Le lieu",
      reviews: "À table",
      practical: "Nous trouver",
      faq: "Questions",
    } as Partial<Record<HomeSection, string>>,
    hero: {
      /** "split" : côte à côte (demo1) · "immersive" : plein écran centré · "editorial" : plein écran, nom géant · "horizon" : la photo se resserre en tableau au défilement. */
      variant: "horizon" as "split" | "immersive" | "editorial" | "horizon",
      scrollCue: "Défiler",
      eyebrow: "Restaurant gastronomique · Marseille 7e",
      title: "La mer de Marseille, à votre table",
      /** Mot clé du titre mis en valeur (doit figurer dans `title`). */
      highlight: "à votre table",
      subtitle:
        "Une cuisine méditerranéenne écrite chaque jour selon la pêche et le marché, servie dans une salle de 28 couverts à deux pas du Vallon des Auffes.",
      primaryCta: ctas.primaryLong,
      secondaryCta: ctas.menu,
      image: { src: `${SITE_BASE}/images/hero-bouillon.jpg`, alt: "Filet de poisson et coquillages dans un bouillon safrané, grande assiette blanche entre couteau et fourchette, verres de vin blanc" },
      reassurance: "Réservation en ligne · Menus dès 48 € · Allergies prises en compte",
    },
    highlights: [
      { value: "28", label: "couverts seulement" },
      { value: "3", label: "menus de saison" },
      { value: "7", label: "temps au menu Le Havre" },
      { value: "4", label: "cartes par an" },
    ],
    chef: {
      title: "Une cuisine de pêcheur, écrite avec précision",
      text: "Camille Ferrand a grandi à Endoume, entre les barques du Vallon et les cuisines familiales. Au Havre, le chef cuisine ce que la mer donne le matin même, sans artifice.",
      linkLabel: "Rencontrer le chef",
    },
    menusSection: {
      /** Texte gravé sur le bord de la table tournante (décoratif). */
      ringText: "Menu Rade · Menu Calanques · Menu Le Havre · Pêche du jour ·",
      /** Assiettes de la table tournante (décoratives). */
      plates: [
        { src: `${SITE_BASE}/images/galerie/saumon.jpg`, alt: "" },
        { src: `${SITE_BASE}/images/galerie/dressage.jpg`, alt: "" },
        { src: `${SITE_BASE}/images/galerie/dessert.jpg`, alt: "" },
        { src: `${SITE_BASE}/images/chef.jpg`, alt: "" },
      ],
      title: "Trois menus, une seule exigence",
      subtitle: "Du déjeuner en trois temps au grand menu du soir, tout est préparé sur place le jour même.",
      linkLabel: "Voir la carte complète",
    },
    gallerySection: { title: "Le lieu et les assiettes", subtitle: "Photos d’illustration pour la démonstration." },
    reviewsSection: { count: 3 },
    practicalSection: { title: "Infos pratiques", linkLabel: "Accès, parking et accessibilité" },
    faqSection: { title: "Questions fréquentes", subtitle: "Réservation, allergies, enfants, accessibilité : l’essentiel avant de venir." },
    finalCta: {
      title: "Une table vous attend",
      text: "Réservez en ligne en deux minutes, ou appelez-nous pendant les heures d’ouverture.",
      primaryCta: ctas.primaryLong,
      secondaryCta: ctas.callLong,
    },
  },

  menu: {
    seo: {
      title: "La carte – Menus dégustation à Marseille | Le Havre",
      description:
        "Menus Rade (48 €), Calanques (95 €) et Le Havre (135 €) : cuisine de la mer et du marché à Marseille, allergènes indiqués, accords mets et vins.",
    },
    h1: "La carte du moment",
    /** Sur-titre au centre de la table tournante (hero de la page). */
    eyebrow: "Le Havre · Marseille 7e",
    intro: "Trois menus qui suivent la saison et l’arrivage. Les allergènes sont indiqués pour chaque plat.",
    perPerson: "par personne",
    pairingLabel: "En option",
    vegetarianLabel: "Végétarien",
    vegetarianOnRequestLabel: "Version végétarienne sur demande",
    allergensLabel: "Allergènes",
    noAllergens: "Aucun des 14 allergènes réglementaires",
    cta: { title: "Envie de goûter ?", text: "Réservez votre table en ligne, ou appelez-nous pour toute question sur la carte." },
  },

  chef: {
    seo: {
      title: "Le chef Camille Ferrand – Cuisine de la mer | Le Havre Marseille",
      description:
        "Camille Ferrand, chef du Havre à Marseille : une cuisine méditerranéenne de saison, la pêche locale et le marché. Parcours, engagements et philosophie.",
    },
    h1: "Camille Ferrand, chef du Havre",
    intro: "Une cuisine de bord de mer, précise et sans détour, qui commence chaque matin sur le port.",
    photo: { src: `${SITE_BASE}/images/chef.jpg`, alt: "Mains du chef assaisonnant une assiette de poisson et de jeunes pousses en cuisine" },
    storyTitle: "Un parcours entre mer et cuisine",
    quote: "Je ne décide pas de la carte : c’est la mer qui le fait. Mon travail, c’est de ne pas la trahir.",
    bio: [
      "Camille Ferrand a grandi à Endoume, à quelques rues du restaurant. Les premiers souvenirs de cuisine sont ceux des dimanches en famille, entre poissons de roche et panisses.",
      "Après une formation hôtelière, quinze années en cuisine dans des maisons de la Côte d’Azur et de Lyon ont forgé une technique rigoureuse, toujours au service du produit.",
      "En 2019, retour à Marseille pour ouvrir Le Havre : une petite salle, une brigade de quatre personnes, et une carte qui change dès que l’arrivage l’exige.",
    ],
    note: "Chef et parcours fictifs, à titre d’exemple pour la démonstration.",
    commitments: {
      title: "Nos engagements",
      items: [
        { icon: "fish", title: "Pêche locale", text: "Les poissons viennent de petits pêcheurs de la rade, achetés le matin même." },
        { icon: "leaf", title: "Saison avant tout", text: "Légumes et fruits du marché et de maraîchers de Provence, au rythme des saisons." },
        { icon: "sprout", title: "Rien ne se perd", text: "Arêtes, parures et fanes deviennent fumets, jus et condiments." },
        { icon: "handshake", title: "Une salle à taille humaine", text: "28 couverts pour prendre le temps d’expliquer chaque assiette." },
      ],
    },
    cta: { title: "Goûter la cuisine du chef", text: "Le menu Le Havre, en sept temps, est servi chaque soir du mardi au samedi." },
  },

  reservation: {
    seo: {
      title: "Réserver une table – Restaurant Le Havre à Marseille",
      description:
        "Réservez votre table au Havre, restaurant gastronomique à Marseille : déjeuner du mercredi au samedi, dîner du mardi au samedi. Allergies prises en compte.",
    },
    h1: "Réserver une table",
    intro: "Choisissez votre date, le service et l’heure d’arrivée. Nous confirmons chaque réservation par téléphone ou par e-mail.",
    form: {
      id: "reservation",
      title: "Votre réservation",
      fields: {
        date: { label: "Date" },
        service: { label: "Service" },
        time: { label: "Heure d’arrivée", placeholder: "Choisissez…" },
        guests: { label: "Nombre de personnes", placeholder: "Choisissez…", unitOne: "personne", unitMany: "personnes" },
        name: { label: "Nom", placeholder: "Votre nom" },
        phone: { label: "Téléphone", placeholder: "06 12 34 56 78", error: "Indiquez un numéro de téléphone valide." },
        email: { label: "E-mail", placeholder: "vous@exemple.fr" },
        occasion: {
          label: "Occasion (facultatif)",
          placeholder: "Aucune en particulier",
          options: ["Anniversaire", "Repas d’affaires", "Demande en mariage", "Autre"],
        },
        notes: {
          label: "Allergies, régime ou précisions (facultatif)",
          placeholder: "Ex. : allergie aux fruits à coque, une personne végétarienne.",
          help: "N’indiquez que ce qui est utile à la cuisine et au service.",
        },
        consent: {
          label:
            "J’accepte que ces informations, y compris les allergies ou régimes que j’indique, soient utilisées pour gérer ma réservation.",
          linkLabel: "Politique de confidentialité",
          linkHref: `${SITE_BASE}/confidentialite`,
        },
      },
      chooseDateFirst: "Choisissez d’abord une date.",
      largeGroup: "Plus de 8 personnes ? Découvrez la privatisation",
      largeGroupHref: `${SITE_BASE}/privatisation`,
      submit: "Envoyer ma demande de réservation",
      sending: "Envoi en cours…",
      success: {
        title: "Demande reçue, merci !",
        text: "Nous confirmons votre table par téléphone ou par e-mail dans la journée.",
        summary: "{guests} — {date} à {time}",
      },
      simulated: "Site de démonstration : aucune réservation n’a été transmise et aucune donnée n’a été conservée.",
      error: "L’envoi a échoué. Réessayez ou appelez-nous au " + business.phone + ".",
    },
    asideTitle: "Bon à savoir",
    asideItems: [
      "Pour le jour même, appelez-nous directement.",
      "Annulation : merci de prévenir au moins 24 h à l’avance.",
      "Le menu Le Havre est servi pour toute la table, au dîner.",
    ],
    hoursTitle: "Horaires",
  },

  privatisation: {
    seo: {
      title: "Privatisation et groupes – Restaurant à Marseille | Le Havre",
      description:
        "Privatisez Le Havre à Marseille pour un dîner d’entreprise, un anniversaire ou un mariage intime : jusqu’à 28 convives assis, menu sur mesure.",
    },
    h1: "Privatiser Le Havre",
    intro: "Pour un repas d’entreprise, un anniversaire ou une célébration intime, la salle entière peut être réservée pour vous.",
    highlights: [
      { value: "28", label: "convives assis" },
      { value: "1", label: "menu composé pour vous" },
      { value: "3", label: "semaines de délai conseillé" },
    ],
    sections: [
      {
        title: "Pour quelles occasions ?",
        paragraphs: ["Repas d’affaires, séminaire en petit comité, anniversaire, fiançailles, repas de famille après une cérémonie."],
      },
      {
        title: "Comment ça se passe ?",
        paragraphs: [
          "Nous échangeons sur vos envies et votre budget, puis le chef compose un menu sur mesure. Un devis détaillé vous est envoyé sous 48 h.",
        ],
        list: ["Salle entière à partir de 16 convives", "Menu et accords composés pour l’occasion", "Possibilité de déjeuner le lundi, jour de fermeture"],
      },
    ] as TextSection[],
    contactTitle: "Parlons de votre projet",
    contactText: "Appelez-nous ou écrivez-nous en précisant la date, le nombre de convives et l’occasion.",
    emailSubject: "Demande de privatisation",
    emailLabel: "Écrire un e-mail",
  },

  practical: {
    seo: {
      title: "Infos pratiques – Accès, horaires, parking | Le Havre Marseille",
      description:
        "Horaires, adresse, accès en bus et à pied, stationnement et accessibilité du Havre, restaurant gastronomique à Marseille 7e, près du Vallon des Auffes.",
    },
    h1: "Infos pratiques",
    intro: "Horaires, accès et tout ce qu’il faut savoir avant de venir.",
    addressTitle: "Adresse",
    hoursTitle: "Horaires",
    accessTitle: "Venir au Havre",
    access: [
      { title: "À pied", text: "À 5 minutes de la Corniche et du Vallon des Auffes, par les ruelles d’Endoume." },
      { title: "En bus", text: "Plusieurs lignes desservent la Corniche. Itinéraire à vérifier sur le site de la RTM (rtm.fr)." },
      { title: "En voiture", text: "Stationnement difficile dans le quartier, surtout l’été : privilégiez les parkings publics du centre puis le bus." },
      { title: "Accessibilité", text: "Salle de plain-pied et toilettes adaptées. Prévenez-nous à la réservation." },
    ],
    paymentTitle: "Moyens de paiement",
    payment: "Cartes bancaires et espèces. Les chèques ne sont pas acceptés.",
    note: "Adresse fictive : ce restaurant n’existe pas.",
    mapAlt: "Plan stylisé du quartier d’Endoume, à Marseille",
  },

  legal: {
    seo: {
      title: "Mentions légales | Le Havre, restaurant à Marseille",
      description: "Mentions légales du site de démonstration Le Havre, restaurant gastronomique fictif à Marseille.",
    },
    h1: "Mentions légales",
    updated: "Dernière mise à jour : 2 octobre 2026",
    sections: [
      {
        title: "Site de démonstration",
        paragraphs: [
          "Ce site est une démonstration réalisée à titre de portfolio. Le restaurant Le Havre, son chef, ses coordonnées, ses prix, ses plats et les avis présentés sont fictifs.",
        ],
      },
      {
        title: "Éditeur du site",
        paragraphs: [
          `${business.legalName}, société au capital de 10 000 € (fictif).`,
          `Siège social : ${business.address.full}.`,
          `SIRET : ${business.siret} — ${business.rcs} — TVA intracommunautaire : ${business.vat}.`,
          `Téléphone : ${business.phone} — E-mail : ${business.email}.`,
          "Directeur de la publication : Camille Ferrand, président (fictif).",
        ],
      },
      {
        title: "Hébergement",
        paragraphs: ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com."],
      },
      {
        title: "Médiation de la consommation",
        paragraphs: [
          "Conformément aux articles L.612-1 et suivants du Code de la consommation, en cas de litige non résolu avec nous, vous pouvez recourir gratuitement au médiateur de la consommation : Médiateur Exemple (fictif), www.mediateur-exemple.fr.",
        ],
      },
      {
        title: "Propriété intellectuelle",
        paragraphs: [
          "L’ensemble des contenus de ce site (textes, mise en page, logo) est protégé par le droit d’auteur. Toute reproduction sans autorisation est interdite. Les photographies proviennent de banques d’images libres de droits (Unsplash) ; elles sont illustratives.",
        ],
      },
      {
        title: "Alcool",
        paragraphs: [`La vente d’alcool aux mineurs est interdite. ${menuNotes.alcoholWarning}`],
      },
    ] as TextSection[],
  },

  privacy: {
    seo: {
      title: "Politique de confidentialité | Le Havre, restaurant à Marseille",
      description: "Comment Le Havre collecte, utilise et protège les données de vos réservations.",
    },
    h1: "Politique de confidentialité",
    updated: "Dernière mise à jour : 2 octobre 2026",
    sections: [
      {
        title: "Responsable du traitement",
        paragraphs: [`${business.legalName}, ${business.address.full}. Contact : ${business.email}.`],
      },
      {
        title: "Données collectées",
        paragraphs: ["Nous collectons uniquement les données que vous saisissez dans le formulaire de réservation :"],
        list: [
          "Nom, téléphone et e-mail",
          "Date, service, heure et nombre de personnes",
          "L’occasion, si vous la précisez",
          "Les allergies, régimes ou précisions que vous choisissez d’indiquer",
        ],
      },
      {
        title: "Informations d’allergie",
        paragraphs: [
          "Une allergie ou une intolérance peut constituer une donnée de santé. Nous ne la collectons qu’avec votre accord explicite (case à cocher du formulaire), uniquement pour préparer votre repas en toute sécurité, et elle n’est communiquée qu’à l’équipe de cuisine et de salle.",
        ],
      },
      {
        title: "Finalité et base légale",
        paragraphs: [
          "Ces données servent uniquement à gérer votre réservation et à vous contacter à son sujet. Le traitement repose sur votre consentement (articles 6.1.a et 9.2.a du RGPD) et sur les mesures précontractuelles prises à votre demande (article 6.1.b).",
          "Vos données ne sont jamais vendues ni utilisées à des fins publicitaires.",
        ],
      },
      {
        title: "Destinataires et sous-traitants",
        paragraphs: ["Vos données sont destinées uniquement à l’équipe du Havre. Pour fonctionner, le site fait appel aux prestataires suivants :"],
        list: ["Vercel Inc. (hébergement du site)", "Resend (acheminement des e-mails de réservation, lorsque l’envoi réel est activé)"],
      },
      {
        title: "Transferts hors de l’Union européenne",
        paragraphs: [
          "Ces prestataires peuvent traiter des données aux États-Unis. Ces transferts sont encadrés par le Data Privacy Framework UE–États-Unis et/ou les clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: ["Les données de réservation sont supprimées au plus tard 3 mois après la date du repas. Les informations d’allergie sont supprimées dès le lendemain du repas."],
      },
      {
        title: "Vos droits",
        paragraphs: [
          `Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données, et vous pouvez retirer votre consentement à tout moment. Pour exercer ces droits, écrivez à ${business.email}. Nous répondons sous un mois.`,
          "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (www.cnil.fr).",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "Ce site n’utilise aucun cookie publicitaire ni de suivi. Seuls des éléments techniques strictement nécessaires au fonctionnement du site peuvent être déposés ; ils ne nécessitent pas votre consentement. C’est pourquoi aucun bandeau cookies ne vous est présenté.",
        ],
      },
      {
        title: "Site de démonstration",
        paragraphs: ["Sur ce site de démonstration, le formulaire fonctionne en mode simulation : aucune réservation n’est transmise et aucune donnée n’est conservée."],
      },
    ] as TextSection[],
  },

  notFound: {
    seo: { title: "Page introuvable | Le Havre", description: "Cette page n’existe pas ou a été déplacée." },
    title: "Cette page a pris le large",
    text: "La page que vous cherchez n’existe pas ou a été déplacée.",
    cta: "Retour à l’accueil",
  },
};

// ─── Images à préparer (référence) ────────────────────────────────────────

export const imageChecklist = [
  "/images/hero-bouillon.jpg — poisson et coquillages au bouillon safrané, 1920×1080 (fait)",
  "/images/chef.jpg — mains du chef en dressage, 4:5 (fait)",
  "/images/galerie/{saumon,dressage,dessert,vin}.jpg — 4:5 (faits) ; {salle,vallon}.jpg — 16:9 (faits)",
  "/images/plan-endoume.svg — plan stylisé du quartier (SVG maison, schéma indicatif)",
];

// ─── Paramètres techniques et libellés d'interface ────────────────────────

export const settings = {
  country: "FR" as "FR" | "CH" | "BE",
  locale: "fr-FR",
  currency: "EUR" as "EUR" | "CHF",
  /** Affiche le bandeau « site de démonstration ». */
  isDemo: true,
  /** false = noindex (meta robots + X-Robots-Tag). Passer à true pour un site client. */
  indexable: false,
  /** Sous-type schema.org du LocalBusiness (Restaurant, Plumber, Electrician…). */
  schemaType: "Restaurant",
  /** Formulaire : "simulation" (démo, rien n'est transmis) ou "email" (envoi réel, à brancher). */
  formMode: "simulation" as "simulation" | "email",
  /** schema.org : cuisine servie et gamme de prix. */
  servesCuisine: ["Méditerranéenne", "Poissons et fruits de mer"],
  priceRange: "€€€",
};

export const uiLabels = {
  skipLink: "Aller au contenu",
  home: "Accueil",
  breadcrumb: "Fil d’Ariane",
  mainNav: "Navigation principale",
  menu: "Menu",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  mobileBar: "Actions rapides",
  logoAria: `${business.name} – retour à l’accueil`,
  ratingLabel: "Note : {rating} sur 5",
  exampleTag: "Exemple",
  /** Bouton pause des animations en boucle (table tournante, bandeau) : WCAG 2.2.2. */
  motion: { pause: "Mettre l’animation en pause", play: "Relancer l’animation" },
  contact: {
    title: "Contact",
    phone: "Téléphone",
    email: "E-mail",
    address: "Adresse",
  },
  form: {
    required: "Ce champ est obligatoire.",
    requiredMark: "obligatoire",
    honeypotLabel: "Ne pas remplir ce champ",
    nameError: "Indiquez votre nom (2 caractères minimum).",
    emailError: "Indiquez une adresse e-mail valide.",
    consentError: "Vous devez accepter pour envoyer votre demande.",
    notesError: "500 caractères maximum.",
    guestsError: "Choisissez le nombre de personnes.",
    occasionError: "Choisissez une occasion dans la liste.",
    serviceError: "Choisissez un service ouvert ce jour-là.",
    timeError: "Choisissez une heure d’arrivée.",
    dateErrors: {
      "invalid-date": "Choisissez une date.",
      past: "Cette date est passée.",
      "too-far": "Les réservations sont ouvertes jusqu’à 60 jours à l’avance.",
      closed: "Le restaurant est fermé ce jour-là ou pour ce service.",
      "too-soon": "Pour une arrivée dans moins de 2 heures, appelez-nous directement.",
    },
  },
};

const siteConfig = {
  business,
  settings,
  uiLabels,
  theme,
  booking,
  hoursLabels,
  demoBanner,
  navigation,
  ctas,
  mobileBar,
  footer,
  allergenLabels,
  menus,
  menuNotes,
  gallery,
  reviewsMeta,
  reviews,
  faq,
  pages,
};

export default siteConfig;
