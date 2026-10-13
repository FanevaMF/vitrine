import { SITE_BASE, SITE_SLUG } from "@/sites/plombier-lyon/base";
import { ficheHref } from "@/sites/registry";
/**
 * Martin Plomberie — contenu complet du site de démonstration.
 * Tout le texte du site vit ici : les composants ne contiennent aucun texte en dur.
 * Entreprise, personnes, numéros et avis sont FICTIFS (site de démonstration).
 */

// ─── Types ────────────────────────────────────────────────────────────────

export type Seo = { title: string; description: string };
export type Img = { src: string; alt: string };
export type Faq = { question: string; answer: string };
export type Step = { title: string; text: string };
export type TextSection = { title: string; paragraphs: string[]; list?: string[] };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: "droplet" | "pipe" | "flame" | "wrench" | "bath";
  summary: string;
  priceFrom: string;
  priceNote: string;
  delay: string;
  image: Img;
  page: {
    seo: Seo;
    h1: string;
    intro: string;
    whenToCall: { title: string; items: string[] };
    included: { title: string; items: string[] };
    process: Step[];
    pricing: { label: string; price: string }[];
    pricingNote: string;
    guarantee: string;
    faq: Faq[];
    cta: { title: string; text: string };
  };
};

export type Review = {
  author: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  service: string;
  date: string;
  text: string;
  isExample: true;
};

export type Project = {
  slug: string;
  title: string;
  city: string;
  service: string;
  duration: string;
  description: string;
  before: Img;
  after: Img;
};

// ─── Entreprise ───────────────────────────────────────────────────────────

export const business = {
  name: "Martin Plomberie",
  legalName: "Martin Plomberie SARL (fictive)",
  tagline: "Plombier à Lyon, dépannage en 2 h",
  trade: "Plombier",
  city: "Lyon",
  url: "https://plombier.votredomaine.fr",
  // Plage de numéros réservée par l'ARCEP aux fictions : 04 65 71 xx xx
  phone: "04 65 71 23 45",
  phoneHref: "tel:+33465712345",
  email: "contact@votredomaine.fr",
  address: {
    street: "12 rue de la Démo",
    postalCode: "69003",
    city: "Lyon",
    full: "12 rue de la Démo, 69003 Lyon",
  },
  hours: [
    { days: "Lundi – vendredi", hours: "8 h – 19 h" },
    { days: "Samedi", hours: "9 h – 17 h" },
    { days: "Urgences", hours: "7 j/7, 7 h – 22 h" },
  ],
  foundedYear: 2011,
  yearsOfExperience: 15,
  siret: "000 000 000 00000 (fictif)",
  rcs: "RCS Lyon 000 000 000 (fictif)",
  vat: "FR00 000000000 (fictif)",
  insurance: {
    type: "Assurance responsabilité civile décennale",
    insurer: "Assureur Exemple SA (fictif)",
    policy: "Contrat n° 0000000 (fictif)",
    area: "France métropolitaine",
  },
  social: { google: "#", facebook: "#" },
} as const;

export const theme = {
  /**
   * Jeu de rôles standard (REGLES_DE_DESIGN § 2.2), exposé en variables CSS (--brand, --accent…).
   * Contrastes calculés (WCAG) : blanc/accent 5,18 ; blanc/accentHover 5,65 ; brand/accentOnDark 6,80 ;
   * brand600/bg 8,32 ; text/bg 14,44 ; textMuted/bg 5,98 (alt 5,52) ; danger/bg 6,47 ; onDarkMuted/brand 10,17.
   */
  colors: {
    brand: "#0B2545",
    brand600: "#1E4E8C",
    accent: "#C2410C",
    accentHover: "#B93C0A",
    accentOnDark: "#FB923C",
    accentSoft: "#FFEDD5",
    bg: "#FFFFFF",
    surface: "#FFFFFF",
    bgAlt: "#F4F6F8",
    text: "#1F2A3C",
    textMuted: "#5B6472",
    border: "#D9DEE5",
    danger: "#B91C1C",
    onDarkMuted: "#C9D3E0",
  },
  fonts: { heading: "Montserrat", body: "Inter" },
} as const;

// ─── Éléments globaux ─────────────────────────────────────────────────────

export const demoBanner = {
  text: "Site de démonstration — entreprise, avis et coordonnées fictifs.",
  linkLabel: "Vous voulez le même ?",
  linkHref: ficheHref(SITE_SLUG),
};

export const navigation = [
  { label: "Accueil", href: SITE_BASE },
  { label: "Services", href: `${SITE_BASE}/services` },
  { label: "Réalisations", href: `${SITE_BASE}/realisations` },
  { label: "À propos", href: `${SITE_BASE}/a-propos` },
  { label: "Contact", href: `${SITE_BASE}/contact` },
];

export const ctas = {
  call: "Appeler",
  callLong: `Appeler le ${business.phone}`,
  quote: "Devis gratuit",
  quoteLong: "Demander un devis gratuit",
  quoteHref: `${SITE_BASE}/contact#devis`,
};

export const mobileBar = {
  call: { label: "Appeler", href: business.phoneHref },
  quote: { label: "Devis", href: `${SITE_BASE}/contact#devis` },
};

export const footer = {
  about:
    "Artisan plombier à Lyon depuis 2011. Dépannage en 2 h, installation et rénovation dans toute la métropole de Lyon.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Dépannage fuite d’eau", href: `${SITE_BASE}/services/depannage-fuite-lyon` },
        { label: "Débouchage", href: `${SITE_BASE}/services/debouchage-lyon` },
        { label: "Chauffe-eau", href: `${SITE_BASE}/services/chauffe-eau-lyon` },
        { label: "WC et robinetterie", href: `${SITE_BASE}/services/wc-robinetterie-lyon` },
        { label: "Salle de bain", href: `${SITE_BASE}/services/renovation-salle-de-bain-lyon` },
      ],
    },
    {
      title: "Entreprise",
      links: [
        { label: "À propos", href: `${SITE_BASE}/a-propos` },
        { label: "Réalisations", href: `${SITE_BASE}/realisations` },
        { label: "Contact et devis", href: `${SITE_BASE}/contact` },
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
  bottom: `© ${new Date().getFullYear()} Martin Plomberie — site de démonstration. Tous droits réservés.`,
};

// ─── Zone d'intervention ──────────────────────────────────────────────────

export const serviceArea = {
  title: "Zone d’intervention",
  intro:
    "Nous intervenons dans les 9 arrondissements de Lyon et dans un rayon de 20 km autour de notre atelier (Lyon 3e). Hors zone ? Appelez-nous, on trouve souvent une solution.",
  map: { src: `${SITE_BASE}/images/carte-lyon.svg`, alt: "Carte de la métropole de Lyon et des communes desservies par Martin Plomberie" },
  note: "Déplacement offert dans Lyon intra-muros pour tout chantier réalisé.",
  communes: [
    { name: "Lyon 1er", postalCode: "69001" },
    { name: "Lyon 2e", postalCode: "69002" },
    { name: "Lyon 3e", postalCode: "69003" },
    { name: "Lyon 4e", postalCode: "69004" },
    { name: "Lyon 5e", postalCode: "69005" },
    { name: "Lyon 6e", postalCode: "69006" },
    { name: "Lyon 7e", postalCode: "69007" },
    { name: "Lyon 8e", postalCode: "69008" },
    { name: "Lyon 9e", postalCode: "69009" },
    { name: "Villeurbanne", postalCode: "69100" },
    { name: "Caluire-et-Cuire", postalCode: "69300" },
    { name: "Bron", postalCode: "69500" },
    { name: "Vénissieux", postalCode: "69200" },
    { name: "Vaulx-en-Velin", postalCode: "69120" },
    { name: "Saint-Fons", postalCode: "69190" },
    { name: "Oullins-Pierre-Bénite", postalCode: "69600" },
    { name: "Sainte-Foy-lès-Lyon", postalCode: "69110" },
    { name: "Tassin-la-Demi-Lune", postalCode: "69160" },
    { name: "Écully", postalCode: "69130" },
    { name: "Champagne-au-Mont-d’Or", postalCode: "69410" },
    { name: "Rillieux-la-Pape", postalCode: "69140" },
    { name: "Décines-Charpieu", postalCode: "69150" },
    { name: "Saint-Priest", postalCode: "69800" },
    { name: "Francheville", postalCode: "69340" },
  ],
};

// ─── Services ─────────────────────────────────────────────────────────────

export const services: Service[] = [
  {
    slug: "depannage-fuite-lyon",
    name: "Dépannage et recherche de fuite",
    shortName: "Fuite d’eau",
    icon: "droplet",
    summary: "Fuite sous l’évier, tuyau percé, dégât des eaux : on localise et on répare, sans casser inutilement.",
    priceFrom: "89 € TTC",
    priceNote: "déplacement et 30 min de main-d’œuvre inclus",
    delay: "Intervention en 2 h",
    image: { src: `${SITE_BASE}/images/services/fuite.jpg`, alt: "Plombier réparant une fuite sous un évier à Lyon" },
    page: {
      seo: {
        title: "Plombier fuite d’eau à Lyon – Intervention en 2 h | Martin Plomberie",
        description:
          "Fuite d’eau à Lyon ? Martin Plomberie intervient en 2 h, 7j/7. Recherche de fuite non destructive, réparation, prix annoncé avant travaux. Dès 89 € TTC.",
      },
      h1: "Fuite d’eau à Lyon : dépannage en 2 h",
      intro:
        "Une fuite ne s’arrange jamais toute seule : chaque heure compte pour limiter les dégâts chez vous et chez le voisin du dessous. Nous intervenons en 2 h en moyenne à Lyon et dans la métropole, 7 jours sur 7, avec le matériel pour localiser la fuite sans démolir.",
      whenToCall: {
        title: "Appelez-nous si vous constatez…",
        items: [
          "Une flaque sous l’évier, le lavabo ou le chauffe-eau",
          "Une tache d’humidité au plafond ou sur un mur",
          "Un compteur d’eau qui tourne alors que tout est fermé",
          "Une facture d’eau anormalement élevée",
          "Un bruit d’écoulement permanent dans les murs",
        ],
      },
      included: {
        title: "Ce que comprend l’intervention",
        items: [
          "Mise en sécurité : coupure d’eau et protection de vos sols",
          "Recherche de fuite (caméra thermique, gaz traceur, test de pression)",
          "Réparation immédiate dans 9 cas sur 10 (pièces courantes dans le camion)",
          "Rapport de recherche de fuite pour votre assurance",
          "Nettoyage du chantier avant de partir",
        ],
      },
      process: [
        { title: "Vous appelez", text: "On pose 3 questions, on vous indique comment couper l’eau et on vous donne une heure d’arrivée." },
        { title: "On localise la fuite", text: "Diagnostic sur place et prix ferme annoncé avant toute réparation." },
        { title: "On répare", text: "Réparation, remise en eau, test d’étanchéité et rapport pour l’assurance." },
      ],
      pricing: [
        { label: "Déplacement + 30 min de main-d’œuvre", price: "89 € TTC" },
        { label: "Remplacement d’un joint ou raccord", price: "à partir de 110 € TTC" },
        { label: "Recherche de fuite non destructive avec rapport", price: "à partir de 290 € TTC" },
        { label: "Majoration dimanche et jours fériés", price: "+ 50 %" },
      ],
      pricingNote: "Prix indicatifs, pièces comprises pour les réparations courantes. Le prix définitif est toujours annoncé avant l’intervention.",
      guarantee: "Réparations garanties 2 ans, pièces et main-d’œuvre.",
      faq: [
        {
          question: "Que faire en attendant votre arrivée ?",
          answer:
            "Fermez le robinet d’arrivée d’eau générale (souvent près du compteur ou sous l’évier), coupez l’électricité si l’eau approche des prises, et épongez ce que vous pouvez. On vous guide par téléphone si besoin.",
        },
        {
          question: "Mon assurance prend-elle en charge la recherche de fuite ?",
          answer:
            "Dans la plupart des contrats multirisque habitation, oui : la recherche de fuite est couverte en cas de dégât des eaux. Nous vous remettons un rapport détaillé avec photos à transmettre à votre assureur.",
        },
        {
          question: "Allez-vous casser mon carrelage ?",
          answer:
            "Non, sauf si c’est inévitable. La caméra thermique et le gaz traceur permettent de trouver la fuite au centimètre près. Si une ouverture est nécessaire, elle est la plus petite possible et on vous prévient avant.",
        },
      ],
      cta: { title: "Une fuite en ce moment ?", text: "Appelez-nous : un plombier peut être chez vous dans 2 h." },
    },
  },
  {
    slug: "debouchage-lyon",
    name: "Débouchage de canalisations",
    shortName: "Débouchage",
    icon: "pipe",
    summary: "Évier, WC, douche ou colonne bouchés : débouchage mécanique ou hydrocurage, sans produit agressif.",
    priceFrom: "99 € TTC",
    priceNote: "débouchage simple, déplacement inclus",
    delay: "Intervention en 2 h",
    image: { src: `${SITE_BASE}/images/services/debouchage.jpg`, alt: "Débouchage d’une canalisation d’évier à Lyon" },
    page: {
      seo: {
        title: "Débouchage à Lyon – WC, évier, canalisation en 2 h | Martin Plomberie",
        description:
          "Débouchage de WC, évier, douche et canalisations à Lyon. Intervention en 2 h, furet électrique et hydrocurage, prix fixe annoncé. À partir de 99 € TTC.",
      },
      h1: "Débouchage à Lyon : WC, évier, douche et canalisations",
      intro:
        "Un WC qui déborde ou un évier qui ne s’écoule plus, ça ne peut pas attendre. Nous débouchons toutes les canalisations de la maison et de l’immeuble avec un furet électrique ou un hydrocureur haute pression, sans produits chimiques qui abîment vos tuyaux.",
      whenToCall: {
        title: "Signes d’une canalisation bouchée",
        items: [
          "L’eau s’écoule lentement ou stagne dans l’évier, la douche ou la baignoire",
          "Le WC déborde ou se vide mal",
          "Des gargouillis dans les canalisations",
          "Des odeurs d’égout qui remontent",
          "L’eau remonte dans un autre appareil quand vous en utilisez un",
        ],
      },
      included: {
        title: "Ce que comprend l’intervention",
        items: [
          "Diagnostic de l’origine du bouchon",
          "Débouchage au furet manuel ou électrique",
          "Hydrocurage haute pression si nécessaire",
          "Inspection caméra pour les bouchons récurrents",
          "Conseils pour éviter que ça recommence",
        ],
      },
      process: [
        { title: "Vous appelez", text: "On vous donne un prix fixe selon l’appareil bouché et une heure d’arrivée." },
        { title: "On débouche", text: "Furet ou hydrocurage selon la situation, avec protection des sols." },
        { title: "On vérifie", text: "Test d’écoulement complet, nettoyage et conseils d’entretien." },
      ],
      pricing: [
        { label: "Débouchage évier, lavabo ou douche", price: "à partir de 99 € TTC" },
        { label: "Débouchage WC", price: "à partir de 119 € TTC" },
        { label: "Hydrocurage de canalisation", price: "à partir de 290 € TTC" },
        { label: "Inspection caméra avec rapport vidéo", price: "à partir de 190 € TTC" },
      ],
      pricingNote: "Prix fixes : si le débouchage prend plus de temps que prévu, vous ne payez pas plus.",
      guarantee: "Débouchage garanti 1 mois : si ça se rebouche, on revient gratuitement.",
      faq: [
        {
          question: "Puis-je utiliser un produit déboucheur en attendant ?",
          answer:
            "Évitez : ces produits à base de soude sont corrosifs pour les tuyaux et dangereux pour le plombier qui intervient ensuite. Si vous en avez versé, dites-le-nous à l’appel.",
        },
        {
          question: "Qui paie le débouchage dans un immeuble ?",
          answer:
            "Si le bouchon est dans votre canalisation privative, c’est à votre charge (ou à celle du locataire). S’il se situe dans la colonne commune, c’est à la copropriété. Nous vous indiquons précisément où se trouve le bouchon.",
        },
        {
          question: "Pourquoi mon évier se bouche-t-il souvent ?",
          answer:
            "Graisses de cuisson, pente insuffisante ou canalisation entartrée sont les causes les plus fréquentes. Une inspection caméra permet de trouver la cause et d’éviter les interventions à répétition.",
        },
      ],
      cta: { title: "Canalisation bouchée ?", text: "Prix fixe annoncé au téléphone, intervention en 2 h." },
    },
  },
  {
    slug: "chauffe-eau-lyon",
    name: "Chauffe-eau et ballon d’eau chaude",
    shortName: "Chauffe-eau",
    icon: "flame",
    summary: "Panne, remplacement ou passage au thermodynamique : plus d’eau chaude dès le lendemain.",
    priceFrom: "890 € TTC",
    priceNote: "ballon électrique 200 L fourni et posé",
    delay: "Remplacement sous 24 à 48 h",
    image: { src: `${SITE_BASE}/images/services/chauffe-eau.jpg`, alt: "Installation d’un chauffe-eau thermodynamique à Lyon" },
    page: {
      seo: {
        title: "Chauffe-eau à Lyon – Dépannage et remplacement 48 h | Martin Plomberie",
        description:
          "Plus d’eau chaude ? Dépannage et remplacement de chauffe-eau à Lyon sous 48 h. Artisan RGE : chauffe-eau thermodynamique éligible MaPrimeRénov’. Dès 890 € TTC posé.",
      },
      h1: "Chauffe-eau à Lyon : dépannage et remplacement sous 48 h",
      intro:
        "Plus d’eau chaude, un ballon qui fuit ou une facture d’électricité qui grimpe ? Nous réparons votre chauffe-eau quand c’est possible, et le remplaçons sous 24 à 48 h quand il ne l’est plus. Artisan RGE, nous installons aussi les chauffe-eau thermodynamiques éligibles aux aides de l’État.",
      whenToCall: {
        title: "Quand faire appel à nous",
        items: [
          "Vous n’avez plus d’eau chaude, ou elle est tiède",
          "Le groupe de sécurité goutte en permanence",
          "Le ballon fuit par le bas",
          "Le disjoncteur saute quand le chauffe-eau chauffe",
          "Votre ballon a plus de 10 ans et consomme beaucoup",
        ],
      },
      included: {
        title: "Ce que comprend un remplacement",
        items: [
          "Visite et conseil sur la capacité adaptée à votre foyer",
          "Fourniture du chauffe-eau (marques françaises : Atlantic, Thermor…)",
          "Dépose et évacuation de l’ancien ballon en déchetterie",
          "Pose avec groupe de sécurité et raccords neufs",
          "Mise en service, réglage et explication du fonctionnement",
          "Montage du dossier d’aides pour un thermodynamique",
        ],
      },
      process: [
        { title: "Diagnostic", text: "On vérifie résistance, thermostat et anode : si c’est réparable, on répare." },
        { title: "Devis ferme", text: "Sinon, devis détaillé sous 24 h avec plusieurs options de ballon." },
        { title: "Installation", text: "Pose en une demi-journée, ancien ballon évacué, eau chaude le soir même." },
      ],
      pricing: [
        { label: "Dépannage (résistance, thermostat, groupe de sécurité)", price: "à partir de 149 € TTC" },
        { label: "Chauffe-eau électrique 200 L fourni et posé", price: "à partir de 890 € TTC" },
        { label: "Chauffe-eau thermodynamique 200 L fourni et posé", price: "à partir de 2 900 € TTC avant aides" },
        { label: "Détartrage et entretien", price: "à partir de 129 € TTC" },
      ],
      pricingNote:
        "TVA à 10 % ou 5,5 % selon les travaux, pour les logements de plus de 2 ans. Le montant des aides dépend de vos revenus : nous le calculons avec vous avant de signer.",
      guarantee: "Pose garantie 2 ans, cuve garantie jusqu’à 5 ans selon le fabricant.",
      faq: [
        {
          question: "Quelle capacité choisir ?",
          answer:
            "Comptez environ 50 L par personne : 100 L pour 1 à 2 personnes, 200 L pour 3 à 4 personnes, 250 à 300 L au-delà. Nous affinons selon vos habitudes (bains, douches) lors de la visite.",
        },
        {
          question: "Le chauffe-eau thermodynamique est-il éligible à MaPrimeRénov’ ?",
          answer:
            "Oui, s’il est installé par un artisan RGE, ce qui est notre cas. Le montant dépend des revenus du foyer et peut se cumuler avec les primes CEE. Nous vérifions votre éligibilité et montons le dossier avec vous.",
        },
        {
          question: "Combien de temps dure un chauffe-eau ?",
          answer:
            "10 à 15 ans en moyenne. À Lyon, l’eau est assez calcaire : un entretien tous les 2 à 3 ans (vidange, détartrage, anode) prolonge nettement sa durée de vie.",
        },
      ],
      cta: { title: "Plus d’eau chaude ?", text: "Diagnostic rapide, et un ballon neuf posé sous 48 h si besoin." },
    },
  },
  {
    slug: "wc-robinetterie-lyon",
    name: "WC, robinetterie et sanitaires",
    shortName: "WC et robinets",
    icon: "wrench",
    summary: "Chasse d’eau qui coule, robinet qui goutte, WC suspendu : réparation ou remplacement en une visite.",
    priceFrom: "79 € TTC",
    priceNote: "réparation de chasse d’eau, hors pièces spécifiques",
    delay: "Intervention sous 24 h",
    image: { src: `${SITE_BASE}/images/services/wc-robinetterie.jpg`, alt: "Pose d’un mitigeur dans une salle de bain à Lyon" },
    page: {
      seo: {
        title: "Réparation WC et robinet à Lyon – Sous 24 h | Martin Plomberie",
        description:
          "Chasse d’eau qui fuit, robinet qui goutte, pose de WC suspendu ou de mitigeur à Lyon. Intervention sous 24 h, prix annoncé à l’avance. Dès 79 € TTC.",
      },
      h1: "WC et robinetterie à Lyon : réparation et remplacement",
      intro:
        "Une chasse d’eau qui coule en continu peut gaspiller plus de 200 litres par jour. Nous réparons ou remplaçons WC, mécanismes, robinets, mitigeurs et éviers en une seule visite, avec les pièces courantes toujours dans le camion.",
      whenToCall: {
        title: "Les problèmes que nous réglons tous les jours",
        items: [
          "Chasse d’eau qui coule sans arrêt ou qui ne se remplit plus",
          "Robinet ou mitigeur qui goutte",
          "WC qui bouge ou fuit au pied",
          "Envie de remplacer un WC classique par un WC suspendu",
          "Remplacement d’un évier, d’un lavabo ou d’une vasque",
        ],
      },
      included: {
        title: "Ce que comprend l’intervention",
        items: [
          "Diagnostic et prix annoncé avant de commencer",
          "Pièces de rechange standard (mécanisme, joints, flexibles)",
          "Conseil sur des modèles économes en eau",
          "Évacuation de l’ancien matériel",
          "Nettoyage après intervention",
        ],
      },
      process: [
        { title: "Vous décrivez le problème", text: "Par téléphone ou avec une photo via le formulaire de devis." },
        { title: "On fixe un rendez-vous", text: "Sous 24 h, sur un créneau de 2 h qui vous convient." },
        { title: "On répare ou on remplace", text: "En une seule visite dans la grande majorité des cas." },
      ],
      pricing: [
        { label: "Réparation de chasse d’eau", price: "à partir de 79 € TTC" },
        { label: "Remplacement de mécanisme de chasse", price: "à partir de 129 € TTC" },
        { label: "Pose de mitigeur (fourni par vous ou par nous)", price: "à partir de 119 € TTC" },
        { label: "Pose de WC suspendu avec bâti-support", price: "à partir de 990 € TTC" },
      ],
      pricingNote: "Prix indicatifs. Pour le matériel, vous choisissez : nous le fournissons ou nous posons le vôtre.",
      guarantee: "Pose et réparations garanties 2 ans.",
      faq: [
        {
          question: "Puis-je acheter mon robinet moi-même ?",
          answer:
            "Bien sûr. Nous posons le matériel que vous achetez. Nous vous conseillons simplement de nous envoyer la référence avant, pour vérifier qu’elle est compatible avec votre installation.",
        },
        {
          question: "Combien de temps pour poser un WC suspendu ?",
          answer:
            "Une journée en moyenne, habillage du bâti compris. Il faut compter un deuxième passage si vous souhaitez faire poser la faïence par un carreleur.",
        },
        {
          question: "Ma chasse d’eau coule un peu : est-ce grave ?",
          answer:
            "Pas dangereux, mais coûteux : une petite fuite de chasse représente souvent plus de 100 € par an sur la facture d’eau. La réparation est rapide et vite rentabilisée.",
        },
      ],
      cta: { title: "Un robinet qui goutte, une chasse qui coule ?", text: "Rendez-vous sous 24 h, réparation en une visite." },
    },
  },
  {
    slug: "renovation-salle-de-bain-lyon",
    name: "Rénovation de salle de bain",
    shortName: "Salle de bain",
    icon: "bath",
    summary: "Douche à l’italienne, remplacement de baignoire, salle de bain complète : un seul interlocuteur du devis à la finition.",
    priceFrom: "6 900 € TTC",
    priceNote: "salle de bain de 4 m², clé en main",
    delay: "Devis sous 72 h, travaux en 5 à 10 jours",
    image: { src: `${SITE_BASE}/images/services/salle-de-bain.jpg`, alt: "Salle de bain rénovée avec douche à l’italienne à Lyon" },
    page: {
      seo: {
        title: "Rénovation salle de bain à Lyon – Devis sous 72 h | Martin Plomberie",
        description:
          "Rénovation de salle de bain clé en main à Lyon : douche à l’italienne, baignoire, meuble vasque. Un seul interlocuteur, devis détaillé sous 72 h. Dès 6 900 € TTC.",
      },
      h1: "Rénovation de salle de bain à Lyon, clé en main",
      intro:
        "Remplacer une baignoire par une douche à l’italienne, moderniser une salle de bain des années 80 ou l’adapter à une personne âgée : nous coordonnons tout le chantier, de la plomberie à la faïence, avec un seul interlocuteur et un planning tenu.",
      whenToCall: {
        title: "Nos projets les plus fréquents",
        items: [
          "Remplacement d’une baignoire par une douche à l’italienne",
          "Rénovation complète d’une salle de bain",
          "Salle de bain adaptée aux seniors ou aux personnes à mobilité réduite",
          "Création d’une salle d’eau dans un grenier ou une chambre",
          "Remplacement du meuble vasque et de la robinetterie",
        ],
      },
      included: {
        title: "Ce que comprend un projet clé en main",
        items: [
          "Visite, prise de mesures et plan 3D de votre future salle de bain",
          "Devis détaillé poste par poste",
          "Dépose et évacuation de l’existant",
          "Plomberie, électricité, étanchéité, carrelage et faïence",
          "Pose des sanitaires, meubles et accessoires",
          "Nettoyage de fin de chantier et réception des travaux avec vous",
        ],
      },
      process: [
        { title: "Visite et conseil", text: "On mesure, on écoute vos envies et votre budget, on propose un plan 3D." },
        { title: "Devis détaillé sous 72 h", text: "Chaque poste chiffré, un planning précis, aucune surprise." },
        { title: "Travaux et réception", text: "5 à 10 jours de chantier, un point chaque soir, réception ensemble." },
      ],
      pricing: [
        { label: "Remplacement baignoire par douche à l’italienne", price: "à partir de 4 500 € TTC" },
        { label: "Salle de bain complète 4 m²", price: "à partir de 6 900 € TTC" },
        { label: "Salle de bain adaptée PMR", price: "à partir de 7 900 € TTC avant aides" },
        { label: "Remplacement meuble vasque et robinetterie", price: "à partir de 890 € TTC" },
      ],
      pricingNote:
        "TVA à 10 % pour les logements de plus de 2 ans. Les travaux d’adaptation au vieillissement peuvent être financés en partie par MaPrimeAdapt’ selon vos revenus.",
      guarantee: "Garantie décennale sur l’étanchéité et garantie de parfait achèvement d’un an.",
      faq: [
        {
          question: "Combien de temps serai-je sans salle de bain ?",
          answer:
            "5 jours pour un remplacement de baignoire par une douche, 8 à 10 jours pour une rénovation complète. Nous faisons en sorte que les WC restent utilisables pendant le chantier.",
        },
        {
          question: "Existe-t-il des aides pour une salle de bain adaptée ?",
          answer:
            "Oui : MaPrimeAdapt’ finance une partie des travaux d’adaptation (douche de plain-pied, barres d’appui, WC surélevé) pour les personnes âgées ou en situation de handicap, sous conditions de revenus. Nous vous aidons à monter le dossier.",
        },
        {
          question: "Travaillez-vous avec d’autres artisans ?",
          answer:
            "Nous réalisons nous-mêmes la plomberie et l’étanchéité. Pour le carrelage et l’électricité, nous travaillons depuis des années avec les mêmes partenaires lyonnais, et restons votre seul interlocuteur.",
        },
      ],
      cta: { title: "Un projet de salle de bain ?", text: "Visite et devis gratuits, plan 3D offert." },
    },
  },
];

// ─── Avis (exemples) ──────────────────────────────────────────────────────

export const reviewsMeta = {
  title: "Ce que disent nos clients",
  badge: "Avis exemples",
  disclaimer: "Ces avis sont des exemples rédigés pour la démonstration : ils ne proviennent pas de vrais clients.",
  average: "4,9/5",
  count: "exemple",
};

export const reviews: Review[] = [
  {
    author: "Sophie L.",
    city: "Lyon 6e",
    rating: 5,
    service: "Fuite d’eau",
    date: "Août 2026",
    text: "Fuite sous l’évier un samedi matin. Arrivé en 1 h 30, fuite réparée en 20 minutes, prix exactement celui annoncé au téléphone. Je recommande sans hésiter.",
    isExample: true,
  },
  {
    author: "Karim B.",
    city: "Villeurbanne",
    rating: 5,
    service: "Chauffe-eau",
    date: "Juillet 2026",
    text: "Chauffe-eau thermodynamique posé en une matinée. Julien s’est occupé du dossier MaPrimeRénov’ de A à Z, je n’ai eu qu’à signer.",
    isExample: true,
  },
  {
    author: "Hélène M.",
    city: "Caluire-et-Cuire",
    rating: 5,
    service: "Salle de bain",
    date: "Juin 2026",
    text: "Baignoire remplacée par une douche à l’italienne pour ma mère. Chantier propre, planning respecté au jour près, et un résultat magnifique.",
    isExample: true,
  },
  {
    author: "Thomas R.",
    city: "Lyon 3e",
    rating: 5,
    service: "Débouchage",
    date: "Mai 2026",
    text: "WC bouché un dimanche soir. Prix annoncé d’avance, travail rapide et soigné. Enfin un plombier honnête à Lyon.",
    isExample: true,
  },
  {
    author: "Nadia F.",
    city: "Bron",
    rating: 4,
    service: "WC et robinets",
    date: "Avril 2026",
    text: "Pose d’un WC suspendu et d’un mitigeur. Très bon travail, juste un petit décalage sur l’horaire d’arrivée, mais on m’a prévenue.",
    isExample: true,
  },
  {
    author: "Pierre D.",
    city: "Lyon 7e",
    rating: 5,
    service: "Fuite d’eau",
    date: "Mars 2026",
    text: "Recherche de fuite sans casser le carrelage, rapport envoyé le jour même à mon assurance. Très professionnel.",
    isExample: true,
  },
];

// ─── Réalisations ─────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "douche-italienne-croix-rousse",
    title: "Baignoire remplacée par une douche à l’italienne",
    city: "Lyon 4e (Croix-Rousse)",
    service: "Salle de bain",
    duration: "5 jours",
    description: "Dépose de la baignoire, receveur extra-plat, paroi fixe de 120 cm et mitigeur thermostatique pour une propriétaire de 78 ans.",
    before: { src: `${SITE_BASE}/images/realisations/01-avant.jpg`, alt: "Salle de bain avec ancienne baignoire avant travaux" },
    after: { src: `${SITE_BASE}/images/realisations/01-apres.jpg`, alt: "Douche à l’italienne avec paroi vitrée après travaux" },
  },
  {
    slug: "salle-de-bain-complete-villeurbanne",
    title: "Rénovation complète d’une salle de bain de 5 m²",
    city: "Villeurbanne",
    service: "Salle de bain",
    duration: "9 jours",
    description: "Salle de bain des années 80 entièrement refaite : faïence grand format, meuble double vasque, WC suspendu et sèche-serviettes.",
    before: { src: `${SITE_BASE}/images/realisations/02-avant.jpg`, alt: "Salle de bain des années 80 avant rénovation" },
    after: { src: `${SITE_BASE}/images/realisations/02-apres.jpg`, alt: "Salle de bain moderne avec double vasque après rénovation" },
  },
  {
    slug: "chauffe-eau-thermodynamique-caluire",
    title: "Chauffe-eau thermodynamique 200 L",
    city: "Caluire-et-Cuire",
    service: "Chauffe-eau",
    duration: "1 demi-journée",
    description: "Remplacement d’un ballon électrique de 15 ans par un thermodynamique. Dossier MaPrimeRénov’ monté pour le client.",
    before: { src: `${SITE_BASE}/images/realisations/03-avant.jpg`, alt: "Ancien ballon d’eau chaude électrique entartré" },
    after: { src: `${SITE_BASE}/images/realisations/03-apres.jpg`, alt: "Chauffe-eau thermodynamique neuf installé dans un cellier" },
  },
  {
    slug: "wc-suspendu-lyon-6",
    title: "WC classique remplacé par un WC suspendu",
    city: "Lyon 6e",
    service: "WC et robinets",
    duration: "1 journée",
    description: "Pose d’un bâti-support, habillage en placo hydrofuge et faïence, WC suspendu sans bride plus facile à nettoyer.",
    before: { src: `${SITE_BASE}/images/realisations/04-avant.jpg`, alt: "WC au sol ancien avant remplacement" },
    after: { src: `${SITE_BASE}/images/realisations/04-apres.jpg`, alt: "WC suspendu moderne après travaux" },
  },
  {
    slug: "evier-cuisine-bron",
    title: "Évier et mitigeur de cuisine",
    city: "Bron",
    service: "WC et robinets",
    duration: "3 heures",
    description: "Remplacement d’un évier inox abîmé par un évier en granit, nouveau mitigeur douchette et siphon neuf.",
    before: { src: `${SITE_BASE}/images/realisations/05-avant.jpg`, alt: "Évier de cuisine inox abîmé avant remplacement" },
    after: { src: `${SITE_BASE}/images/realisations/05-apres.jpg`, alt: "Évier en granit et mitigeur douchette après remplacement" },
  },
  {
    slug: "tuyauterie-cave-lyon-3",
    title: "Remplacement de tuyauterie en cave",
    city: "Lyon 3e",
    service: "Fuite d’eau",
    duration: "2 jours",
    description: "Anciennes canalisations en acier galvanisé corrodées, remplacées par du multicouche avec nourrice et vannes d’isolement par logement.",
    before: { src: `${SITE_BASE}/images/realisations/06-avant.jpg`, alt: "Canalisations anciennes corrodées dans une cave" },
    after: { src: `${SITE_BASE}/images/realisations/06-apres.jpg`, alt: "Canalisations neuves en multicouche avec vannes d’isolement" },
  },
  {
    slug: "fuite-sous-evier-venissieux",
    title: "Fuite sous évier et meuble abîmé",
    city: "Vénissieux",
    service: "Fuite d’eau",
    duration: "2 heures",
    description: "Fuite sur un raccord de flexible. Réparation, remplacement des flexibles et du fond de meuble gonflé par l’eau.",
    before: { src: `${SITE_BASE}/images/realisations/07-avant.jpg`, alt: "Dessous d’évier avec fuite et fond de meuble abîmé" },
    after: { src: `${SITE_BASE}/images/realisations/07-apres.jpg`, alt: "Dessous d’évier propre avec flexibles neufs" },
  },
  {
    slug: "salle-eau-combles-ecully",
    title: "Création d’une salle d’eau sous combles",
    city: "Écully",
    service: "Salle de bain",
    duration: "8 jours",
    description: "Création complète : évacuations avec pompe de relevage, douche sous rampant, vasque suspendue et WC broyeur silencieux.",
    before: { src: `${SITE_BASE}/images/realisations/08-avant.jpg`, alt: "Combles vides avant création de la salle d’eau" },
    after: { src: `${SITE_BASE}/images/realisations/08-apres.jpg`, alt: "Salle d’eau sous combles terminée avec douche et vasque" },
  },
];

// ─── FAQ générale (accueil) ───────────────────────────────────────────────

export const faq: Faq[] = [
  {
    question: "Combien coûte l’intervention d’un plombier à Lyon ?",
    answer:
      "Un dépannage simple démarre à 89 € TTC, déplacement et 30 minutes de main-d’œuvre inclus. Pour chaque intervention, nous annonçons le prix avant de commencer : vous acceptez ou non, sans frais cachés.",
  },
  {
    question: "En combien de temps pouvez-vous intervenir ?",
    answer:
      "En urgence (fuite, débouchage, plus d’eau chaude), nous intervenons en 2 h en moyenne à Lyon et dans la proche métropole, 7j/7 de 7 h à 22 h. Pour les travaux programmés, nous proposons un rendez-vous sous 24 à 48 h.",
  },
  {
    question: "Le devis est-il gratuit ?",
    answer:
      "Oui, les devis pour les travaux (chauffe-eau, salle de bain, remplacement de sanitaires) sont gratuits et sans engagement. Pour un dépannage, le prix est annoncé au téléphone puis confirmé sur place avant de commencer.",
  },
  {
    question: "Quelles garanties offrez-vous ?",
    answer:
      "Toutes nos réparations et poses sont garanties 2 ans. Les travaux de rénovation sont couverts par notre assurance décennale, et le matériel par la garantie du fabricant (jusqu’à 5 ans selon les marques).",
  },
  {
    question: "Puis-je bénéficier de MaPrimeRénov’ ?",
    answer:
      "Oui pour l’installation d’un chauffe-eau thermodynamique ou solaire, car nous sommes artisan RGE. Le montant dépend des revenus du foyer et peut se cumuler avec les primes CEE. Pour une salle de bain adaptée aux seniors, c’est MaPrimeAdapt’ qui s’applique. Nous vous aidons à monter le dossier.",
  },
  {
    question: "Intervenez-vous le week-end et les jours fériés ?",
    answer:
      "Oui, pour les urgences, 7 jours sur 7 de 7 h à 22 h. Une majoration de 50 % s’applique le dimanche et les jours fériés ; elle vous est toujours annoncée avant le déplacement.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Carte bancaire (terminal dans le camion), virement, chèque et espèces. Pour les travaux de plus de 3 000 €, un paiement en 3 fois sans frais est possible.",
  },
];

// ─── Pages ────────────────────────────────────────────────────────────────

export const pages = {
  home: {
    seo: {
      title: "Plombier à Lyon – Dépannage en 2 h, devis gratuit | Martin Plomberie",
      description:
        "Martin Plomberie, artisan plombier à Lyon depuis 15 ans : fuite, débouchage, chauffe-eau, salle de bain. Intervention en 2 h, 7j/7, prix annoncé avant travaux.",
    },
    hero: {
      eyebrow: "Artisan plombier depuis 2011",
      title: "Plombier à Lyon, dépannage en 2 h",
      /** Mot clé du titre mis en surbrillance (doit figurer dans `title`). */
      highlight: "en 2 h",
      subtitle:
        "Fuite, canalisation bouchée, plus d’eau chaude ? Un plombier qualifié chez vous en 2 h, 7j/7, avec un prix annoncé avant de commencer.",
      primaryCta: ctas.callLong,
      secondaryCta: ctas.quoteLong,
      image: { src: `${SITE_BASE}/images/hero-plombier.jpg`, alt: "Plombier de Martin Plomberie au travail dans une cuisine lyonnaise" },
      reassurance: "Devis gratuit · Sans engagement · Réponse immédiate",
    },
    trustBadges: [
      { value: "15 ans", label: "d’expérience à Lyon" },
      { value: "2 h", label: "délai moyen d’intervention" },
      { value: "RGE", label: "artisan certifié" },
      { value: "4,9/5", label: "note moyenne (avis exemples)" },
    ],
    servicesSection: {
      title: "Nos services de plomberie",
      subtitle: "De l’urgence à la rénovation, un seul artisan pour toute votre plomberie.",
      linkLabel: "Voir le détail et les prix",
    },
    commitments: {
      title: "Nos engagements",
      items: [
        { icon: "clock", title: "Intervention en 2 h", text: "7 jours sur 7, de 7 h à 22 h, à Lyon et dans la métropole." },
        { icon: "tag", title: "Prix annoncé avant", text: "Vous connaissez le prix avant qu’on commence. Pas de mauvaise surprise sur la facture." },
        { icon: "sparkles", title: "Chantier propre", text: "Surchaussures, bâche de protection et nettoyage complet avant de partir." },
        { icon: "shield", title: "Travail garanti", text: "Réparations garanties 2 ans, rénovations couvertes par la garantie décennale." },
      ],
    },
    steps: {
      title: "Comment ça se passe ?",
      items: [
        { title: "Vous nous contactez", text: "Par téléphone ou via le formulaire, avec une photo si possible. On vous répond immédiatement." },
        { title: "On vous annonce le prix", text: "Prix ferme au téléphone pour un dépannage, devis détaillé pour des travaux." },
        { title: "On intervient", text: "À l’heure convenue, avec les pièces nécessaires. Chantier propre et travail garanti." },
      ] as Step[],
    },
    beforeAfter: {
      title: "Avant / après",
      subtitle: "Glissez pour comparer. Exemples illustratifs de chantiers à Lyon et alentours.",
      projectSlugs: ["douche-italienne-croix-rousse", "chauffe-eau-thermodynamique-caluire"],
      linkLabel: "Voir toutes nos réalisations",
    },
    reviewsSection: { title: reviewsMeta.title, count: 3 },
    faqSection: { title: "Questions fréquentes", subtitle: "Prix, délais, garanties, aides : les réponses aux questions qu’on nous pose le plus." },
    finalCta: {
      title: "Un problème de plomberie ?",
      text: "Appelez-nous maintenant : un plombier peut être chez vous dans 2 h. Ou demandez un devis gratuit, réponse sous 24 h.",
      primaryCta: ctas.callLong,
      secondaryCta: ctas.quoteLong,
    },
  },

  services: {
    seo: {
      title: "Services de plomberie à Lyon et tarifs | Martin Plomberie",
      description:
        "Dépannage de fuite, débouchage, chauffe-eau, WC et robinetterie, rénovation de salle de bain à Lyon. Prix « à partir de » et délais d’intervention affichés.",
    },
    h1: "Nos services de plomberie à Lyon",
    intro:
      "Des prix clairs et des délais tenus : voici nos 5 domaines d’intervention, avec un prix de départ et un délai pour chacun. Le prix exact vous est toujours annoncé avant de commencer.",
    priceLabel: "À partir de",
    delayLabel: "Délai",
    linkLabel: "En savoir plus",
    note: "Tous nos prix s’entendent TTC. Majoration de 50 % le dimanche et les jours fériés, toujours annoncée à l’avance.",
  },

  projects: {
    seo: {
      title: "Réalisations plomberie à Lyon – Avant / après | Martin Plomberie",
      description:
        "Salles de bain, douches à l’italienne, chauffe-eau, WC suspendus : découvrez nos chantiers avant / après à Lyon et dans la métropole.",
    },
    h1: "Nos réalisations",
    intro:
      "Faites glisser le curseur pour comparer l’avant et l’après. Les photos de cette démonstration sont des exemples illustratifs, pas de vrais chantiers.",
    filterAll: "Tous",
    durationLabel: "Durée",
    cta: { title: "Un projet similaire ?", text: "Visite et devis gratuits sous 72 h." },
  },

  about: {
    seo: {
      title: "À propos – Artisan plombier à Lyon depuis 2011 | Martin Plomberie",
      description:
        "Julien Martin, artisan plombier à Lyon depuis 15 ans. Entreprise certifiée RGE, assurée en décennale, 3 personnes au service de la métropole lyonnaise.",
    },
    h1: "Un artisan lyonnais, pas une plateforme",
    intro:
      "Quand vous appelez Martin Plomberie, vous parlez à un plombier, pas à un centre d’appels. Et c’est l’un de nous qui vient chez vous.",
    manager: {
      name: "Julien Martin",
      role: "Gérant et plombier-chauffagiste",
      photo: { src: `${SITE_BASE}/images/gerant.jpg`, alt: "Portrait de Julien Martin, gérant de Martin Plomberie" },
      quote: "Je veux que mes clients m’appellent parce que leur voisin leur a donné mon numéro. Ça ne marche que si le travail est bien fait et le prix honnête.",
      bio: [
        "Né à Lyon, Julien a commencé par un CAP d’installateur sanitaire en 2009, suivi d’un Brevet professionnel en génie climatique.",
        "Après 6 ans chez un chauffagiste lyonnais, il a créé Martin Plomberie en 2011, avec une idée simple : annoncer le prix avant de commencer, et arriver à l’heure.",
        "Quinze ans plus tard, l’entreprise compte 3 personnes et a réalisé plus de 6 000 interventions dans la métropole.",
      ],
    },
    stats: [
      { value: "15 ans", label: "d’expérience" },
      { value: "6 000+", label: "interventions" },
      { value: "3", label: "personnes dans l’équipe" },
      { value: "24", label: "communes desservies" },
    ],
    team: [
      { name: "Julien Martin", role: "Gérant, plombier-chauffagiste" },
      { name: "Mehdi A.", role: "Plombier, 8 ans d’expérience" },
      { name: "Lucas P.", role: "Apprenti en BP plomberie" },
    ],
    certificationsTitle: "Certifications et assurances",
    certificationsNote: "Certifications fictives, à titre d’exemple pour la démonstration.",
    certifications: [
      { name: "RGE QualiPAC", text: "Reconnu Garant de l’Environnement : vos travaux de chauffe-eau thermodynamique ouvrent droit à MaPrimeRénov’ et aux primes CEE." },
      { name: "Qualibat", text: "Qualification des entreprises du bâtiment, contrôlée chaque année sur nos chantiers et nos assurances." },
      { name: "PG – Professionnel du Gaz", text: "Habilitation pour les installations et raccordements gaz." },
      { name: "Assurance décennale", text: "Tous nos travaux de rénovation sont couverts 10 ans." },
      { name: "Artisan – Chambre de Métiers", text: "Inscrit à la CMA Auvergne-Rhône-Alpes." },
    ],
    values: {
      title: "Nos valeurs",
      items: [
        { title: "Transparence", text: "Le prix est annoncé avant l’intervention. Toujours." },
        { title: "Ponctualité", text: "On arrive dans le créneau annoncé, ou on vous appelle avant." },
        { title: "Transmission", text: "Nous formons un apprenti chaque année : le métier se transmet sur le terrain." },
      ],
    },
    cta: { title: "Travaillons ensemble", text: "Une question, un devis, une urgence : on vous répond tout de suite." },
  },

  contact: {
    seo: {
      title: "Contact et devis gratuit – Plombier à Lyon | Martin Plomberie",
      description:
        "Demandez un devis gratuit à Martin Plomberie, plombier à Lyon : formulaire avec photo, téléphone, horaires. Réponse sous 24 h, urgences en 2 h.",
    },
    h1: "Contact et devis gratuit",
    intro: "Une urgence ? Appelez-nous directement. Pour un devis, remplissez le formulaire : nous vous répondons sous 24 h ouvrées.",
    urgent: {
      title: "Urgence ?",
      text: "Fuite, WC bouché, plus d’eau chaude : appelez, c’est plus rapide.",
      cta: ctas.callLong,
    },
    form: {
      id: "devis",
      title: "Demande de devis",
      fields: {
        workType: {
          label: "Type de travaux",
          placeholder: "Choisissez…",
          options: [
            "Fuite d’eau",
            "Débouchage",
            "Chauffe-eau",
            "WC et robinetterie",
            "Rénovation de salle de bain",
            "Autre",
          ],
        },
        urgency: {
          label: "Urgence",
          options: [
            { value: "urgent", label: "Urgent (aujourd’hui)" },
            { value: "week", label: "Dans la semaine" },
            { value: "project", label: "Projet, pas pressé" },
          ],
        },
        description: { label: "Décrivez votre besoin", placeholder: "Ex. : le ballon d’eau chaude fuit par le bas, il a environ 12 ans." },
        photo: { label: "Photo (facultatif)", help: "JPG ou PNG, 5 Mo maximum. Une photo nous aide à estimer le prix." },
        name: { label: "Nom", placeholder: "Votre nom" },
        postalCode: { label: "Code postal", placeholder: "69003", error: "Indiquez un code postal à 5 chiffres." },
        phone: { label: "Téléphone", placeholder: "06 12 34 56 78", error: "Indiquez un numéro de téléphone valide." },
        email: { label: "Email (facultatif)", placeholder: "vous@exemple.fr" },
        consent: {
          label: "J’accepte que mes données soient utilisées pour traiter ma demande de devis.",
          linkLabel: "Politique de confidentialité",
          linkHref: `${SITE_BASE}/confidentialite`,
        },
      },
      submit: "Envoyer ma demande",
      sending: "Envoi en cours…",
      success: {
        title: "Demande envoyée, merci !",
        text: "Nous vous rappelons sous 24 h ouvrées. En cas d’urgence, appelez-nous directement.",
      },
      error: "L’envoi a échoué. Réessayez ou appelez-nous au " + business.phone + ".",
      outOfArea: "Ce code postal semble hors de notre zone habituelle. Envoyez quand même : on vous dira si on peut venir.",
      emailSubject: "Nouvelle demande de devis – {workType} – {postalCode}",
    },
    infoTitle: "Nos coordonnées",
    hoursTitle: "Horaires",
    mapTitle: "Où nous trouver",
    map: { src: `${SITE_BASE}/images/carte-lyon.svg`, alt: "Carte de Lyon indiquant l’atelier de Martin Plomberie dans le 3e arrondissement" },
  },

  legal: {
    seo: {
      title: "Mentions légales | Martin Plomberie",
      description: "Mentions légales du site de démonstration Martin Plomberie, plombier à Lyon.",
    },
    h1: "Mentions légales",
    updated: "Dernière mise à jour : 29 septembre 2026",
    sections: [
      {
        title: "Site de démonstration",
        paragraphs: [
          "Ce site est une démonstration réalisée à titre de portfolio. L’entreprise Martin Plomberie, ses salariés, ses coordonnées, ses certifications et les avis clients présentés sont fictifs.",
        ],
      },
      {
        title: "Éditeur du site",
        paragraphs: [
          `${business.legalName}, société au capital de 10 000 € (fictif).`,
          `Siège social : ${business.address.full}.`,
          `SIRET : ${business.siret} — ${business.rcs} — TVA intracommunautaire : ${business.vat}.`,
          `Téléphone : ${business.phone} — Email : ${business.email}.`,
          "Directeur de la publication : Julien Martin, gérant.",
        ],
      },
      {
        title: "Hébergement",
        paragraphs: [
          "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.",
        ],
      },
      {
        title: "Assurance professionnelle",
        paragraphs: [
          `${business.insurance.type} souscrite auprès de ${business.insurance.insurer}, ${business.insurance.policy}. Couverture géographique : ${business.insurance.area}.`,
        ],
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
          "L’ensemble des contenus de ce site (textes, mise en page, logo) est protégé par le droit d’auteur. Toute reproduction sans autorisation est interdite. Les photographies proviennent de banques d’images libres de droits (Unsplash, Pexels) ou ont été générées par intelligence artificielle ; elles sont illustratives.",
        ],
      },
      {
        title: "Responsabilité",
        paragraphs: [
          "Les prix et délais indiqués sur ce site sont donnés à titre indicatif. Seul le devis signé ou le prix annoncé avant intervention fait foi.",
        ],
      },
    ] as TextSection[],
  },

  privacy: {
    seo: {
      title: "Politique de confidentialité | Martin Plomberie",
      description: "Comment Martin Plomberie collecte, utilise et protège vos données personnelles.",
    },
    h1: "Politique de confidentialité",
    updated: "Dernière mise à jour : 29 septembre 2026",
    sections: [
      {
        title: "Responsable du traitement",
        paragraphs: [
          `${business.legalName}, ${business.address.full}. Contact : ${business.email}.`,
        ],
      },
      {
        title: "Données collectées",
        paragraphs: ["Nous collectons uniquement les données que vous nous transmettez via le formulaire de devis :"],
        list: [
          "Nom, téléphone, code postal et, si vous le souhaitez, email",
          "Type de travaux, niveau d’urgence et description de votre besoin",
          "La photo que vous choisissez de joindre",
        ],
      },
      {
        title: "Finalité et base légale",
        paragraphs: [
          "Ces données servent uniquement à répondre à votre demande de devis et à organiser l’intervention. Le traitement repose sur votre consentement et sur les mesures précontractuelles prises à votre demande (article 6.1.a et 6.1.b du RGPD).",
          "Vos données ne sont jamais vendues ni utilisées à des fins publicitaires.",
        ],
      },
      {
        title: "Destinataires et sous-traitants",
        paragraphs: [
          "Vos données sont destinées uniquement à l’équipe de Martin Plomberie. Pour fonctionner, le site fait appel aux prestataires suivants :",
        ],
        list: [
          "Vercel Inc. (hébergement du site)",
          "Resend (acheminement des emails du formulaire)",
        ],
      },
      {
        title: "Transferts hors de l’Union européenne",
        paragraphs: [
          "Ces prestataires peuvent traiter des données aux États-Unis. Ces transferts sont encadrés par le Data Privacy Framework UE–États-Unis et/ou les clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: [
          "Les demandes de devis non suivies de travaux sont supprimées après 3 ans sans contact. Les données des clients sont conservées pendant la durée de la relation commerciale, puis archivées pendant les durées légales (10 ans pour les factures).",
        ],
      },
      {
        title: "Vos droits",
        paragraphs: [
          `Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour les exercer, écrivez à ${business.email}. Nous répondons sous un mois.`,
          "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (www.cnil.fr).",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "Ce site n’utilise aucun cookie publicitaire ni de suivi. Seuls des éléments techniques strictement nécessaires au fonctionnement du site peuvent être déposés ; ils ne nécessitent pas votre consentement. C’est pourquoi aucun bandeau cookies ne vous est présenté.",
        ],
      },
    ] as TextSection[],
  },

  notFound: {
    seo: { title: "Page introuvable | Martin Plomberie", description: "Cette page n’existe pas ou a été déplacée." },
    title: "Oups, cette page a pris la fuite",
    text: "La page que vous cherchez n’existe pas ou a été déplacée.",
    cta: "Retour à l’accueil",
  },
};

// ─── Images à préparer (référence) ────────────────────────────────────────

export const imageChecklist = [
  "/images/hero-plombier.jpg — plombier au travail, format paysage 1920×1080",
  "/images/gerant.jpg — portrait du gérant, format 4:5",
  "/images/carte-lyon.svg — carte de la métropole de Lyon (SVG généré, schéma indicatif)",
  "/images/services/{fuite,debouchage,chauffe-eau,wc-robinetterie,salle-de-bain}.jpg — 5 visuels 4:3",
  "/images/realisations/01..08-{avant,apres}.jpg — 8 paires cadrées à l’identique, 4:3",
];

// ─── Paramètres techniques et libellés d'interface (ajoutés phase 1) ───────

export const settings = {
  country: "FR" as "FR" | "CH" | "BE",
  locale: "fr-FR",
  currency: "EUR" as "EUR" | "CHF",
  /** Affiche le bandeau « site de démonstration ». */
  isDemo: true,
  /** false = noindex (meta robots + robots.txt). Passer à true pour un site client. */
  indexable: false,
  /** Sous-type schema.org du LocalBusiness (Plumber, Electrician, HVACBusiness…). */
  schemaType: "Plumber",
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
  contact: {
    title: "Contact",
    phone: "Téléphone",
    email: "Email",
    address: "Adresse",
  },
  servicePage: {
    processTitle: "Comment ça se passe",
    pricingTitle: "Tarifs indicatifs",
    guaranteeTitle: "Notre garantie",
    faqTitle: "Questions sur ce service",
    otherServicesTitle: "Nos autres services",
  },
  projects: {
    before: "Avant",
    after: "Après",
    compare: "Comparer l’avant et l’après",
    hint: "Glissez",
    filterLabel: "Filtrer par service",
    count: "{count} réalisation(s) affichée(s)",
    /** Démo : chaque carte avant/après est marquée comme illustration (décision V9). */
    exampleBadge: "Exemple illustratif",
  },
  form: {
    required: "Ce champ est obligatoire.",
    nameError: "Indiquez votre nom (2 caractères minimum).",
    emailError: "Indiquez une adresse email valide.",
    descriptionError: "Décrivez votre besoin en quelques mots (10 caractères minimum).",
    consentError: "Vous devez accepter pour envoyer votre demande.",
    photoTypeError: "Format de photo non accepté (JPG, PNG ou WebP).",
    photoSizeError: "La photo dépasse 5 Mo.",
    requiredMark: "obligatoire",
    honeypotLabel: "Ne pas remplir ce champ",
  },
};

const siteConfig = {
  business,
  settings,
  uiLabels,
  theme,
  demoBanner,
  navigation,
  ctas,
  mobileBar,
  footer,
  serviceArea,
  services,
  reviewsMeta,
  reviews,
  projects,
  faq,
  pages,
};

export default siteConfig;
