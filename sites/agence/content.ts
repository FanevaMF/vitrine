/**
 * Tout le texte du site de l'offre (français). Règles : aucune promesse non vérifiable, aucun chiffre inventé (les chiffres
 * du catalogue sont calculés), aucun tarif tant que P12 n'est pas tranchée, démos toujours présentées comme fictives.
 */
import { brand } from "@/sites/agence/site.config";

export const ui = {
  skipLink: "Aller au contenu",
  mainNav: "Navigation principale",
  menu: "Menu",
  home: "Accueil",
  cta: "Parler de mon projet",
  pending: "à compléter",
  demoBadge: "Démo · entreprise fictive",
  newTab: "(ouvre la démo)",
};

export const home = {
  seo: {
    title: "Création de sites vitrines pour artisans et cabinets",
    description:
      "Sites vitrines sur mesure pour artisans, commerces et cabinets en France, en Suisse et en Belgique : design soigné, référencement local, plusieurs langues.",
  },
  hero: {
    eyebrow: "Sites vitrines · France · Suisse · Belgique",
    titleStart: "Des sites vitrines conçus pour être",
    titleHighlight: "trouvés et appelés",
    lead: "Un design à votre image, le référencement local soigné page par page, des pages rapides et respectueuses de la vie privée, dans les langues de vos clients. Parcourez les démos : chacune est un site complet.",
    primary: { label: "Voir les exemples", href: "/exemples" },
    secondary: { label: "Parler de mon projet", href: "/contact" },
    note: "Les démos présentent des entreprises fictives.",
  },
  stats: {
    title: "Le catalogue en chiffres",
    items: { demos: "démos complètes", countries: "pays", languages: "langues", pages: "pages générées" },
  },
  catalogue: {
    eyebrow: "Catalogue",
    title: "Cinq métiers, cinq identités",
    text: "Chaque démo a sa palette, ses typographies, sa structure et ses animations. Elles servent de point de départ : votre site reprend ce qui vous ressemble, avec votre contenu et vos photos.",
    link: "Voir tout le catalogue",
  },
  included: {
    eyebrow: "Inclus dans chaque site",
    title: "Ce qui ne se voit pas compte autant",
    items: [
      { title: "Design sur mesure", text: "Une palette, deux polices et une mise en page propres à votre métier. Les animations restent discrètes et se coupent si l'appareil le demande." },
      { title: "Référencement local", text: "Une page par service et par ville quand c'est utile, titres et descriptions travaillés, données structurées, plan du site." },
      { title: "Plusieurs pays, plusieurs langues", text: "Prix, téléphone, adresse et identifiants légaux au format de votre pays ; adresses traduites pour chaque langue." },
      { title: "Formulaires protégés", text: "Devis, réservation ou rendez-vous, validés côté serveur, protégés contre les robots, sans CAPTCHA par défaut." },
      { title: "Accessibilité", text: "Navigation au clavier, contrastes calculés, textes alternatifs : nous visons le niveau WCAG 2.1 AA." },
      { title: "Vie privée", text: "Aucun cookie publicitaire par défaut, polices hébergées avec le site, pas de carte Google chargée sans clic." },
    ],
  },
  method: {
    eyebrow: "Méthode",
    title: "De la première discussion à la mise en ligne",
    link: "Voir la méthode en détail",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Les entreprises des démos existent-elles ?",
        a: "Non. Les noms, personnes, avis, prix et coordonnées des démos sont fictifs, et chaque démo l'indique dans un bandeau. Les photos viennent de banques d'images libres (Unsplash) ; leurs auteurs sont crédités.",
      },
      {
        q: "Puis-je avoir un site comme l'une des démos ?",
        a: "Oui : la démo sert de point de départ. Nous reprenons sa structure et adaptons la palette, les textes, les photos et les pages à votre métier et à votre ville.",
      },
      {
        q: "Combien coûte un site ?",
        a: "Les formules sont en cours de définition. En attendant, chaque projet fait l'objet d'un devis détaillé, établi après un premier échange.",
      },
      {
        q: "Mon site sera-t-il bien placé sur Google ?",
        a: "Nous appliquons les bonnes pratiques du référencement local. Personne ne peut garantir une position : elle dépend aussi de la concurrence, de vos avis et de votre fiche d'établissement Google.",
      },
      {
        q: "Dans quels pays et quelles langues ?",
        a: "France, Suisse, Belgique et Luxembourg aujourd'hui, en français, allemand, néerlandais ou anglais. D'autres pays européens sont prévus.",
      },
    ],
  },
  final: {
    title: "Votre métier n'est pas dans le catalogue ?",
    text: "Les démos sont des exemples. Décrivez-nous votre activité : nous vous dirons laquelle s'en rapproche le plus et ce qu'il faudrait adapter.",
    cta: "Parler de mon projet",
  },
};

export const steps = [
  { title: "Premier échange", text: "Votre métier, votre zone, vos services, ce qui vous distingue. Nous vous montrons la démo la plus proche.", detail: "Un appel ou un rendez-vous suffit. Vous repartez avec une proposition de pages et un devis." },
  { title: "Maquette", text: "Une direction visuelle à votre image : palette, typographies, structure de l'accueil.", detail: "Nous présentons des pistes et ajustons avec vous avant d'écrire la moindre ligne de code." },
  { title: "Contenu", text: "Textes, prix, zone d'intervention, photos : nous rédigeons, vous validez.", detail: "Les photos réelles de votre travail remplacent les visuels des démos." },
  { title: "Intégration", text: "Pages, formulaires reliés à votre boîte e-mail, pages légales de votre pays.", detail: "Mentions légales, confidentialité et formats (prix, téléphone, adresse) adaptés à la France, à la Suisse ou à la Belgique." },
  { title: "Recette", text: "Relecture, tests sur téléphone et ordinateur, accessibilité et performances mesurées.", detail: "Le site n'est mis en ligne qu'une fois la liste de contrôle validée avec vous." },
  { title: "Mise en ligne et suivi", text: "Nom de domaine, Search Console, fiche d'établissement, puis contrôle de l'indexation.", detail: "Nous vérifions que les pages sont bien prises en compte par Google dans les semaines qui suivent." },
] as const;

export const catalogueIndex = {
  seo: {
    title: "Exemples de sites vitrines : artisan, restaurant, santé",
    description:
      "Cinq démos de sites vitrines : plombier à Lyon, restaurant à Marseille, paysagiste à Lausanne, dentiste à Bruxelles et tailleur à Luxembourg (fictifs).",
  },
  eyebrow: "Catalogue",
  title: "Exemples de sites vitrines",
  lead: "Cinq sites complets, chacun avec son métier, son pays, ses langues et son identité visuelle. Ouvrez-les, cliquez partout : ce sont de vrais sites, pour des entreprises fictives.",
  honesty: "Entreprises, personnes, avis, prix et coordonnées fictifs. Photos issues d'Unsplash.",
  filters: {
    label: "Filtrer les exemples",
    sector: "Secteur",
    country: "Pays",
    language: "Langue",
    feature: "Fonctionnalité",
    all: "Tous",
    reset: "Tout afficher",
    count: { zero: "Aucun exemple ne correspond", one: "1 exemple", many: "{n} exemples" },
    empty: "Aucun exemple ne correspond à ces filtres pour l'instant.",
  },
  card: { open: "Voir la fiche", languages: "Langues", concept: "Concept", pages: "pages" },
};

export const fiche = {
  seoTitle: (name: string, trade: string, city: string) => `Démo ${trade.toLowerCase()} à ${city} : ${name}`,
  seoDescription: (summary: string) => summary,
  eyebrow: "Démo · entreprise fictive",
  title: (trade: string, city: string) => `Site vitrine de ${trade.toLowerCase()} à ${city}`,
  open: "Voir la démo en direct",
  want: "Je veux un site comme celui-ci",
  shows: "Ce que cette démo montre",
  identity: "Identité visuelle",
  concept: "Concept",
  palette: "Palette",
  fonts: "Typographies",
  headingFont: "Titres",
  bodyFont: "Texte",
  market: "Pays et langues",
  country: "Pays",
  languages: "Langues",
  pages: "Pages générées",
  allLanguages: "toutes langues confondues",
  tour: "Visite rapide",
  honesty:
    "Cette démo présente une entreprise fictive : noms, personnes, avis, prix et coordonnées sont inventés pour l'exemple, et le site n'est pas indexé par les moteurs de recherche. Photos : Unsplash, auteurs crédités dans le dossier du site.",
  others: "Les autres démos",
  captureDesktop: "Sur ordinateur",
  captureMobile: "Sur mobile",
};

export const methodPage = {
  seo: {
    title: "Notre méthode : de la première maquette à la mise en ligne",
    description:
      "Premier échange, maquette, contenu, intégration, recette puis mise en ligne et suivi : les étapes de création de votre site vitrine, expliquées simplement.",
  },
  eyebrow: "Méthode",
  title: "Six étapes, sans surprise",
  lead: "Vous savez à chaque étape ce qui est fait, ce que nous attendons de vous et ce qui vient ensuite.",
  durations: "Les durées dépendent surtout du contenu : un site part en ligne quand vous l'avez validé, pas avant.",
};

export const offersPage = {
  seo: {
    title: "Offres : ce que comprend la création de votre site",
    description:
      "Ce que comprend la création d'un site vitrine : design, pages, référencement local, formulaires, pages légales, mise en ligne. Devis détaillé sur demande.",
  },
  eyebrow: "Offres",
  title: "Ce que comprend votre site",
  lead: "Les formules et leurs prix sont en cours de définition. Voici ce que chaque site comprend aujourd'hui ; le devis précise le reste selon votre projet.",
  included: {
    title: "Toujours inclus",
    items: [
      "Design sur mesure à partir de la démo la plus proche",
      "Pages de services, réalisations, à propos, contact",
      "Référencement local : titres, descriptions, données structurées, plan du site",
      "Formulaire de devis, de réservation ou de rendez-vous relié à votre e-mail",
      "Mentions légales et politique de confidentialité adaptées à votre pays (bases à faire valider)",
      "Mise en ligne, Search Console et contrôle de l'indexation",
    ],
  },
  options: {
    title: "Selon votre projet",
    items: [
      "Langues supplémentaires (allemand, néerlandais, anglais)",
      "Pages « service + ville » pour les communes où vous intervenez vraiment",
      "Hébergement et maintenance : mises à jour, sauvegardes, modifications de texte",
      "Création ou optimisation de votre fiche d'établissement Google",
    ],
  },
  pricing: {
    title: "Tarifs",
    text: "Les prix seront publiés ici. En attendant, décrivez votre projet : vous recevez un devis détaillé.",
    cta: "Demander un devis",
  },
};

export const contactPage = {
  seo: {
    title: "Contact : parlons ensemble de votre futur site vitrine",
    description:
      "Décrivez votre activité et la démo qui vous plaît : nous revenons vers vous avec une proposition de pages et un devis détaillé pour votre site vitrine.",
  },
  eyebrow: "Contact",
  title: "Parlons de votre site",
  lead: "Quelques lignes suffisent : votre métier, votre ville, et ce que vous attendez de votre site.",
  emailLabel: "Ou par e-mail",
  form: {
    name: "Nom et prénom",
    email: "E-mail",
    phone: "Téléphone (facultatif)",
    business: "Métier ou entreprise (facultatif)",
    country: "Pays",
    countries: { FR: "France", CH: "Suisse", BE: "Belgique", other: "Autre pays européen" },
    demo: "Démo qui vous intéresse (facultatif)",
    demoNone: "Aucune en particulier",
    message: "Votre projet",
    messageHint: "Votre activité, votre zone, ce que vous attendez du site.",
    consent: "J'accepte que ces informations soient utilisées pour répondre à ma demande, comme le décrit la politique de confidentialité.",
    privacyLink: "Lire la politique de confidentialité",
    required: "obligatoire",
    submit: "Envoyer ma demande",
    sending: "Envoi en cours…",
    honeypot: "Ne pas remplir ce champ",
    noscript: "Le formulaire a besoin de JavaScript. Vous pouvez aussi écrire à",
    success: "Merci, votre demande est bien reçue.",
    simulated: "Mode démonstration : aucun e-mail n'est envoyé pour l'instant, votre message n'est pas conservé.",
    errorSummary: "Le formulaire contient des erreurs :",
    errors: {
      name: "Indiquez votre nom (2 caractères au moins).",
      email: "Indiquez une adresse e-mail valide.",
      phone: "Ce numéro ne semble pas valide.",
      business: "100 caractères au maximum.",
      country: "Choisissez un pays.",
      demo: "Choisissez une démo de la liste.",
      message: "Décrivez votre projet en 20 caractères au moins (2 000 au plus).",
      consent: "Votre accord est nécessaire pour que nous puissions vous répondre.",
      tooFast: "Envoi trop rapide : patientez quelques secondes puis réessayez.",
      rateLimited: "Trop de demandes depuis votre connexion. Réessayez dans quelques minutes.",
      unavailable: "L'envoi est momentanément indisponible. Réessayez plus tard ou écrivez-nous.",
      generic: "Une erreur est survenue. Réessayez.",
    },
  },
};

const pending = `[${ui.pending}]`;
export const legalPage = {
  seo: {
    title: "Mentions légales du site Vitrine : éditeur et hébergeur",
    description:
      "Mentions légales du site : éditeur, hébergeur, propriété intellectuelle et crédits des photos utilisées dans les sites de démonstration du catalogue.",
  },
  title: "Mentions légales",
  draft: "Base à compléter avec l'identité réelle de l'éditeur et à faire valider avant la mise en ligne.",
  sections: [
    {
      title: "Éditeur",
      lines: [`${brand.name} — nom commercial ${pending}`, `Forme juridique, adresse du siège et numéro d'entreprise (SIRET, IDE ou BCE selon le pays) ${pending}`, `Numéro de TVA ${pending}`, `Responsable de la publication ${pending}`, `Contact : ${brand.email} ${pending}`],
    },
    { title: "Hébergeur", lines: [`Vercel Inc. (États-Unis) — coordonnées complètes à reprendre de la page légale de l'hébergeur lors de la mise en ligne ${pending}`] },
    {
      title: "Sites de démonstration",
      lines: [
        "Les sites présentés dans le catalogue sont des démonstrations : les entreprises, personnes, avis, prix et coordonnées qui y figurent sont fictifs.",
        "Les numéros de téléphone des démos sont pris dans des plages réservées aux fictions ou volontairement incomplets.",
      ],
    },
    {
      title: "Propriété intellectuelle et crédits",
      lines: [
        "Textes, mises en page et illustrations des démos : réalisés pour ce site.",
        "Photos des démos : Unsplash, sous licence Unsplash ; les auteurs sont crédités dans le dossier de chaque site (CREDITS.md).",
        "Captures d'écran du catalogue : réalisées à partir des démos.",
      ],
    },
  ],
};

export const privacyPage = {
  seo: {
    title: "Confidentialité : vos données sur le site Vitrine (RGPD)",
    description:
      "Quelles données le formulaire de contact recueille, pourquoi, combien de temps elles sont gardées et comment exercer vos droits (RGPD, nLPD). Aucun cookie.",
  },
  title: "Politique de confidentialité",
  draft: "Base à faire valider (C2) avant la mise en ligne ; les durées et le responsable du traitement restent à confirmer.",
  sections: [
    { title: "Responsable du traitement", lines: [`${brand.name} ${pending} — ${brand.email} ${pending}`] },
    {
      title: "Données recueillies",
      lines: [
        "Formulaire de contact : nom, e-mail, téléphone (facultatif), métier ou entreprise (facultatif), pays, démo qui vous intéresse (facultatif) et message.",
        "Journaux techniques de l'hébergeur (adresse IP, date, page demandée), conservés par lui pour la sécurité du service.",
      ],
    },
    { title: "Finalité et base légale", lines: ["Répondre à votre demande et, si vous le souhaitez, établir un devis : mesures précontractuelles prises à votre demande."] },
    {
      title: "Durée de conservation",
      lines: [`Les demandes sont conservées au plus 3 ans après le dernier échange, puis supprimées ${pending}. En mode démonstration, rien n'est conservé.`],
    },
    { title: "Destinataires", lines: [`L'éditeur du site ; l'hébergeur ; le service d'envoi d'e-mails, une fois branché ${pending}.`] },
    {
      title: "Vos droits",
      lines: [
        "Accès, rectification, effacement, opposition, limitation et portabilité : écrivez à l'adresse de contact ci-dessus.",
        "Vous pouvez aussi saisir l'autorité de protection des données de votre pays : CNIL (France), PFPDT (Suisse) ou APD (Belgique).",
      ],
    },
    { title: "Cookies et mesure d'audience", lines: ["Ce site ne dépose aucun cookie et n'utilise aucun traceur. Les polices sont servies par le site lui-même."] },
  ],
};

export const notFound = {
  seo: { title: "Page introuvable", description: "Cette page n'existe pas ou a été déplacée." },
  title: "Cette page n'existe pas",
  text: "L'adresse est peut-être incomplète. Le catalogue, lui, est toujours là.",
  cta: "Voir les exemples",
};

export const footer = {
  about: "Sites vitrines sur mesure pour artisans, commerces et cabinets, en France, en Suisse et en Belgique.",
  columns: { demos: "Exemples", offer: "L'offre", legal: "Informations" },
  legalLinks: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Confidentialité", href: "/confidentialite" },
  ],
  honesty: "Les sites présentés sont des démonstrations : entreprises, personnes, avis et coordonnées fictifs.",
  bottom: "Site en préparation, non indexé.",
};
