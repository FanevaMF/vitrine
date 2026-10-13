/**
 * Contenu FRANÇAIS (langue de référence). Le type `Content` est déduit de ce fichier : en.ts et de.ts doivent avoir
 * exactement la même forme, sinon TypeScript refuse de compiler (aucune traduction oubliée).
 * Les données neutres (noms propres, numéros, couleurs, images) restent dans site.config.ts.
 */
import type { ProjectId, RuleId, ServiceId, quoteOptions } from "@/sites/paysagiste-lausanne/site.config";
import type { QuoteErrorCode } from "@/sites/paysagiste-lausanne/lib/quote";
import type { Faq, Seo, Step, TextSection } from "@/sites/paysagiste-lausanne/lib/types";

type SizeKey = (typeof quoteOptions.sizes)[number];
type TimingKey = (typeof quoteOptions.timings)[number];
type ServiceDetail = { seoTitle: string; seoDescription: string; intro: string[]; includes: string[]; tips: string[]; rules: RuleId[]; faq: Faq[] };
type SeoPair = { seoTitle: string; seoDescription: string };
type RulesBlock = { title: string; intro: string; checked: string; items: Record<RuleId, { title: string; text: string; source: string }> };
type ProjectText = { slug: string; imageAlt: string; title: string; text: string; challenge: string; solution: string; materials: string[] };

type ServiceText = { slug: string; imageAlt: string; name: string; summary: string };
type LegalPage = { seo: Seo; h1: string; intro: string; updated: string; sections: TextSection[] };

export const fr = {
  tagline: "Paysagiste à Lausanne",
  trade: "Paysagiste",
  demoBanner: { text: "Site de démonstration — entreprise, projets, prix et coordonnées fictifs.", linkLabel: "Vous voulez le même ?" },

  /** Libellés de navigation, par page (clés = i18n/routes.ts). */
  nav: { home: "Accueil", services: "Prestations", projects: "Réalisations", seasons: "Saisons", area: "Secteur", about: "L’atelier", quote: "Devis", contact: "Contact", legal: "Impressum", privacy: "Protection des données" },
  ctas: { call: "Appeler", quote: "Devis gratuit", quoteLong: "Demander un devis gratuit", services: "Découvrir nos prestations" },

  ui: {
    skipLink: "Aller au contenu",
    logoAria: "Atelier Molasse — retour à l’accueil",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    breadcrumb: "Fil d’Ariane",
    languageLabel: "Langue du site",
    exampleTag: "Exemple illustratif",
    plate: "Planche",
    mobileBar: "Actions rapides",
    vat: { incl: "TVA incl.", excl: "hors TVA" },
    units: { area: "m²", length: "m", day: { one: "jour", other: "jours" }, week: { one: "semaine", other: "semaines" } },
    motion: { pause: "Mettre l’animation en pause", play: "Relancer l’animation" },
    contact: { title: "Contact", phone: "Téléphone", email: "E-mail", address: "Adresse" },
    fictionalPhone: {
      title: "Numéro fictif",
      text: "Ce site est une démonstration : le numéro de téléphone affiché est volontairement incomplet afin de n’appartenir à personne. Sur le site d’un vrai client, ce bouton lance l’appel.",
    },
  },

  footer: {
    about: "Création, pierre sèche, plantation et entretien de jardins à Lausanne et dans les communes voisines.",
    badge: "Entreprise fictive — site de démonstration",
    linksTitle: "Plan du site",
    columns: { services: "Prestations", studio: "L’atelier", info: "Informations" },
    zone: { title: "Zone d’intervention", text: "Lausanne et les communes voisines." },
    bottom: "Atelier Molasse — site de démonstration. Tous droits réservés.",
  },

  home: {
    seo: {
      title: "Paysagiste à Lausanne — création et entretien de jardins",
      description: "Atelier Molasse, paysagiste à Lausanne : création de jardins, murs en pierre sèche, plantations indigènes et entretien. Visite et devis gratuits.",
    } satisfies Seo,
    hero: {
      eyebrow: "Paysagiste à Lausanne",
      title: "Des jardins qui tiennent la pente.",
      highlight: "tiennent la pente",
      subtitle: "Création, pierre sèche, plantation et entretien : nous aménageons les terrasses de Lausanne et des communes voisines avec des végétaux adaptés au lac et à la bise.",
      primaryCta: "Demander un devis gratuit",
      secondaryCta: "Découvrir nos prestations",
      reassurance: "Visite et devis gratuits · Lausanne et alentours · Végétaux indigènes",
      imageAlt: "Vignes en terrasses de Lavaux au bord du lac Léman, avec les Alpes enneigées au loin",
      specimen: { caption: "Planche n° 1", latin: "Salvia pratensis", common: "Sauge des prés", details: [{ label: "Exposition", value: "Soleil" }, { label: "Floraison", value: "Mai → août" }] },
      badge: "Création · Entretien · Pierre sèche · ",
    },
    proof: ["Visite et devis gratuits", "Lausanne et communes voisines", "Végétaux indigènes", "Suivi après chantier"],
    servicesSection: { title: "Les planches de l’atelier", subtitle: "Six façons de travailler la terre, du premier croquis à l’entretien de l’année.", linkLabel: "Toutes les prestations" },
    kickers: { services: "Les prestations", seasons: "Le jardin au fil de l’année", projects: "Réalisations", faq: "Questions" },
    seasons: {
      title: "Chaque saison a son chantier",
      subtitle: "Le calendrier du jardin à Lausanne, en bref.",
      tablistLabel: "Saisons",
      cta: "Planifier mon entretien",
      items: {
        spring: { imageAlt: "Jeunes semis alignés dans une plate-bande fraîchement préparée", name: "Printemps", period: "Mars → mai", intro: "Tout redémarre : on plante, on sème et on réveille la pelouse.", tasks: ["Plantation des vivaces et des arbustes", "Semis et regarnissage de la pelouse", "Paillage des massifs"] },
        summer: { imageAlt: "Arrosoir versant de l’eau sur un massif de jeunes plantes", name: "Été", period: "Juin → août", intro: "Le jardin est en pleine vie : on l’arrose juste ce qu’il faut et on le laisse respirer.", tasks: ["Arrosage raisonné et goutte-à-goutte", "Taille légère des haies, hors période de nidification", "Tonte et désherbage doux"] },
        autumn: { imageAlt: "Brouette remplie de feuilles mortes devant une haie", name: "Automne", period: "Septembre → novembre", intro: "La meilleure saison pour planter : le sol est encore chaud et la pluie revient.", tasks: ["Plantation d’arbres et d’arbustes", "Ramassage et compostage des feuilles", "Division des vivaces"] },
        winter: { imageAlt: "Mains gantées taillant des branches nues au sécateur", name: "Hiver", period: "Décembre → février", intro: "On construit : murets, escaliers et allées, quand le jardin dort.", tasks: ["Pierre sèche et maçonnerie de jardin", "Taille des arbres fruitiers", "Conception du projet de printemps"] },
      },
    },
    projects: { title: "Des projets, du lac aux hauteurs", subtitle: "Quatre projets types, présentés comme exemples illustratifs.", linkLabel: "Toutes les réalisations" },
    faqSection: { title: "Questions fréquentes", subtitle: "L’essentiel avant de nous contacter." },
    finalCta: { title: "Parlons de votre pente.", text: "Décrivez-nous votre jardin : nous revenons vers vous avec une proposition et un devis gratuit.", primaryCta: "Demander un devis gratuit", secondaryCta: "Appeler" },
  },

  faq: [
    { question: "La visite et le devis sont-ils gratuits ?", answer: "Oui, dans notre zone d’intervention. Nous venons voir le jardin, puis nous vous remettons une proposition détaillée." },
    { question: "Quelle est la meilleure saison pour planter ?", answer: "L’automne convient à la plupart des arbres et arbustes : le sol est encore chaud et la pluie revient. Le printemps est le bon moment pour les vivaces et les semis." },
    { question: "Travaillez-vous sur des terrains en pente ?", answer: "C’est notre quotidien à Lausanne : terrasses, murets de soutènement, escaliers, drainage et accès difficiles font partie de nos chantiers." },
    { question: "Proposez-vous l’entretien à l’année ?", answer: "Oui : un passage par saison, ou à la demande. Nous convenons ensemble du rythme et des travaux." },
    { question: "Faut-il une autorisation pour abattre un arbre ?", answer: "Souvent, oui. À Lausanne, un arbre protégé ne peut être abattu qu’avec l’autorisation de la Ville. Les règles changent d’une commune à l’autre : nous les vérifions avec vous." },
    { question: "Peut-on encore planter du laurier-cerise ?", answer: "Il ne peut plus être vendu, donné ni importé en Suisse depuis le 1er septembre 2024. Nous proposons des haies d’essences indigènes, tout aussi denses et bien plus utiles à la faune." },
    { question: "Travaillez-vous en hiver ?", answer: "Oui : c’est la bonne saison pour la pierre sèche, les maçonneries de jardin, la taille des fruitiers et la préparation des projets de printemps." },
    { question: "Utilisez-vous des herbicides ?", answer: "Non. Nous désherbons à la main ou à la machine. Sur les chemins, terrasses et toits, les herbicides sont d’ailleurs interdits en Suisse, aussi pour les particuliers." },
  ] satisfies Faq[],

  services: {
    seo: {
      title: "Prestations de paysagiste à Lausanne | Atelier Molasse",
      description: "Création de jardin, entretien, pierre sèche, toitures végétalisées, arbres et haies, arrosage : les six prestations d’Atelier Molasse à Lausanne.",
    } satisfies Seo,
    h1: "Nos prestations",
    intro: "Six métiers, un seul interlocuteur : de l’esquisse à l’entretien.",
    items: {
      creation: { slug: "creation-de-jardin", imageAlt: "Massif de vivaces fleuries bordant une allée de jardin", name: "Création de jardin", summary: "De l’esquisse à la dernière plantation, pensée pour votre pente, votre exposition et votre budget." },
      maintenance: { slug: "entretien-de-jardin", imageAlt: "Main tenant un sécateur vert devant un feuillage", name: "Entretien à l’année", summary: "Un passage par saison pour tailler, planter, pailler et garder le jardin en bonne santé." },
      drystone: { slug: "pierre-seche", imageAlt: "Marches de pierre dans un jardin, entourées de plantes", name: "Pierre sèche et murets", summary: "Soutènements, escaliers et murets, dans la tradition des murs de vigne." },
      greenroof: { slug: "toitures-vegetalisees", imageAlt: "Sedums aux fleurs roses sur un sol rocailleux", name: "Toitures végétalisées", summary: "Sedums et prairies fleuries sur toits plats et terrasses." },
      trees: { slug: "arbres-et-haies", imageAlt: "Haies taillées de part et d’autre d’une allée de jardin", name: "Arbres et haies indigènes", summary: "Plantation, taille et remplacement de haies par des essences indigènes." },
      water: { slug: "arrosage-et-eau", imageAlt: "Jet d’eau en gouttelettes devant un feuillage", name: "Arrosage et gestion de l’eau", summary: "Arrosage économe, récupération de l’eau de pluie et drainage." },
    } satisfies Record<ServiceId, ServiceText>,
  },

  contact: {
    seo: { title: "Contact et adresse — Atelier Molasse, paysagiste à Lausanne", description: "Contactez Atelier Molasse, paysagiste à Lausanne : adresse, e-mail et téléphone (numéro fictif dans cette démonstration). Réponse sous trois jours ouvrés." } satisfies Seo,
    h1: "Contact",
    intro: "Écrivez-nous ou passez à l’atelier : nous répondons sous trois jours ouvrés.",
  },

  legal: {
    seo: { title: "Impressum — Atelier Molasse, paysagiste à Lausanne", description: "Impressum d’Atelier Molasse (entreprise fictive) : éditeur, identifiants, responsabilité et propriété intellectuelle. Base juridique à faire valider." },
    h1: "Impressum",
    intro: "Informations légales du site. Document de démonstration : base à faire valider par un juriste avant tout usage réel.",
    updated: "Dernière mise à jour : 5 octobre 2026",
    sections: [
      { title: "Éditeur du site", paragraphs: ["Atelier Molasse Sàrl (entreprise fictive), Rue de la Démo 12, 1003 Lausanne (VD), Suisse.", "Numéro d’identification des entreprises (IDE) : CHE-000.000.000 (fictif). Numéro de TVA : CHE-000.000.000 TVA (fictif)."] },
      { title: "Contact", paragraphs: ["E-mail : contact@votredomaine.ch. Le numéro de téléphone affiché est fictif et incomplet."] },
      { title: "Nature du site", paragraphs: ["Ce site est une démonstration. L’entreprise, les projets, les prix et les coordonnées sont fictifs ; les photographies sont libres de droits et indiquées dans les crédits."] },
      { title: "Responsabilité", paragraphs: ["Le contenu est fourni à titre informatif. Les liens vers des sites tiers n’engagent pas la responsabilité de l’éditeur."] },
      { title: "Propriété intellectuelle", paragraphs: ["Les textes, la mise en page et les éléments graphiques sont protégés. Toute reproduction sans accord écrit est interdite, sauf exceptions prévues par la loi."] },
    ],
  } satisfies LegalPage,

  privacy: {
    seo: { title: "Protection des données (nLPD) — Atelier Molasse, Lausanne", description: "Politique de protection des données d’Atelier Molasse (nLPD) : données collectées, finalités, durée, destinataires et vos droits. Base à faire valider." },
    h1: "Protection des données",
    intro: "Comment sont traitées vos données personnelles (loi fédérale sur la protection des données, nLPD). Document de démonstration : base à faire valider par un juriste.",
    updated: "Dernière mise à jour : 5 octobre 2026",
    sections: [
      { title: "Responsable", paragraphs: ["Atelier Molasse Sàrl (entreprise fictive), Rue de la Démo 12, 1003 Lausanne (VD). Contact : contact@votredomaine.ch."] },
      { title: "Données traitées", paragraphs: ["Si vous demandez un devis : nom, e-mail, téléphone, commune, description du projet et photos que vous joignez. Aucune autre donnée n’est demandée."] },
      { title: "Finalité et durée", paragraphs: ["Vos données servent uniquement à répondre à votre demande. Durée de conservation proposée : 12 mois après le dernier échange (à valider)."] },
      { title: "Destinataires et transferts", paragraphs: ["L’hébergeur du site et le service d’envoi d’e-mails peuvent traiter ces données pour notre compte. Certains se trouvent hors de Suisse (par exemple aux États-Unis) : le transfert se fait avec des garanties appropriées (à compléter avec les fournisseurs retenus)."] },
      { title: "Cookies et mesure d’audience", paragraphs: ["Ce site n’utilise aucun cookie non essentiel et aucune mesure d’audience. Les polices sont hébergées par le site lui-même."] },
      { title: "Vos droits", paragraphs: ["Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement en écrivant à l’adresse ci-dessus. Vous pouvez aussi vous adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT)."] },
    ],
  } satisfies LegalPage,

  projects: {
    seo: { title: "Réalisations de paysagiste à Lausanne | Atelier Molasse", description: "Quatre projets types d’Atelier Molasse à Lausanne : jardin en terrasses, jardin de ville, jardin sec près du lac, haie indigène. Exemples illustratifs." } satisfies Seo,
    h1: "Nos réalisations",
    intro: "Quatre projets types, du lac aux hauteurs de Lausanne. Ce sont des exemples illustratifs : projets fictifs, sans adresse ni client réel.",
    labels: { challenge: "Le défi", solution: "Notre intervention", materials: "Végétaux et matériaux", place: "Quartier ou commune", size: "Dimension", duration: "Durée", season: "Saison du chantier", all: "Toutes les réalisations", view: "Voir le projet" },
    seasonNames: { spring: "Printemps", summer: "Été", autumn: "Automne", winter: "Hiver" },
    items: {
      terraces: { slug: "jardin-en-terrasses", imageAlt: "Mur de pierre et marches menant à une terrasse engazonnée", title: "Jardin en terrasses", text: "Une pente soutenue par quatre terrasses, des murets et un escalier.", challenge: "Une pente d’environ 30 %, un sol qui glisse à chaque forte pluie et un accès étroit pour les machines.", solution: "Quatre terrasses soutenues par des murets en pierre sèche, un escalier central, un drainage derrière chaque mur et des vivaces robustes pour fixer le sol.", materials: ["Pierre calcaire", "Vivaces et graminées", "Drainage en gravier", "Arbustes indigènes"] },
      cityGarden: { slug: "petit-jardin-de-ville", imageAlt: "Frondes de fougères vertes en gros plan", title: "Petit jardin de ville", text: "Un jardin d’ombre et de fraîcheur dans un petit espace.", challenge: "Un jardin de 85 m² à l’ombre des immeubles, un sol compact et très peu de lumière.", solution: "Un sol décompacté et amendé, des plantes d’ombre, un petit bassin et des assises en bois pour profiter du lieu.", materials: ["Fougères et hellébores", "Bois non traité", "Compost", "Gravier clair"] },
      dryGarden: { slug: "jardin-sec-pres-du-lac", imageAlt: "Touffes de graminées dans un lit de gravier clair", title: "Jardin sec près du lac", text: "Des vivaces méditerranéennes et des graviers, peu d’eau.", challenge: "Un sol pauvre et caillouteux, plein soleil, et l’envie d’arroser le moins possible.", solution: "Des vivaces méditerranéennes et des graminées sur un lit de graviers, un paillage minéral et un arrosage goutte-à-goutte les deux premiers étés.", materials: ["Lavandes et sauges", "Graminées", "Gravier et paillage minéral", "Goutte-à-goutte"] },
      hedge: { slug: "haie-indigene", imageAlt: "Allée entre deux haies vertes et des arbres", title: "Haie indigène", text: "Une haie de laurier remplacée par des essences indigènes.", challenge: "Une haie de laurier-cerise vieillissante, très dense, qui n’offre presque rien à la faune.", solution: "Arrachage de l’ancienne haie, préparation du sol et plantation d’une haie mixte, plus variée et plus utile aux oiseaux et aux insectes.", materials: ["Charme et cornouiller", "Viorne lantane", "Troène commun", "Paillage de copeaux"] },
    } satisfies Record<ProjectId, ProjectText>,
  },

  seasonsPage: {
    seo: { title: "Calendrier du jardin à Lausanne : que faire chaque saison ?", description: "Le calendrier du jardin à Lausanne : plantation, taille, arrosage et travaux de pierre, saison par saison, avec les conseils d’Atelier Molasse." } satisfies Seo,
    h1: "Le calendrier du jardin",
    intro: "Ce qu’il faut faire, et quand, dans un jardin lausannois : de la plantation d’automne à la pierre sèche d’hiver.",
    glanceTitle: "Les quatre saisons en un coup d’œil",
    note: "Les périodes sont indicatives : elles varient avec l’altitude, l’exposition et la météo de l’année.",
  },

  area: {
    seo: { title: "Zone d’intervention : paysagiste à Lausanne et alentours", description: "Atelier Molasse intervient à Lausanne, Pully, Lutry, Prilly, Renens, Épalinges, Le Mont-sur-Lausanne, Belmont-sur-Lausanne et Morges. Visite gratuite." } satisfies Seo,
    h1: "Notre zone d’intervention",
    intro: "Nous travaillons à Lausanne et dans les communes voisines, du lac aux hauteurs.",
    listTitle: "Communes desservies",
    text: ["La visite et le devis sont gratuits dans toute cette zone.", "Les accès difficiles (ruelles étroites, escaliers, pentes fortes) ne nous arrêtent pas : nous adaptons les machines et l’organisation du chantier."],
    travel: "Votre commune n’est pas dans la liste ? Écrivez-nous : nous étudions chaque demande.",
    mapLabel: "Schéma décoratif : la zone s’étend du lac aux hauteurs de Lausanne.",
  },

  about: {
    seo: { title: "L’atelier — paysagiste à Lausanne | Atelier Molasse", description: "La méthode d’Atelier Molasse, paysagiste à Lausanne : visite, esquisse, chantier et suivi, avec des végétaux indigènes et de la pierre sèche." } satisfies Seo,
    h1: "L’atelier",
    intro: "Nous concevons, construisons et entretenons des jardins faits pour la pente, le lac et la bise.",
    imageAlt: "Mains gantées qui plantent de jeunes plants dans la terre",
    storyTitle: "Pourquoi « Molasse » ?",
    story: ["La molasse est le grès tendre sur lequel une grande partie de Lausanne est bâtie : on le retrouve dans les murs, les escaliers et les soubassements de la ville.", "Nous avons pris son nom parce que notre métier commence là : dans le sol, la pente et la pierre. Avant de choisir une plante, nous regardons d’où vient l’eau, où tombe l’ombre et ce que le terrain peut porter.", "Atelier Molasse est une entreprise fictive, créée pour montrer ce que peut être le site d’un paysagiste lausannois."],
    audienceTitle: "Pour qui nous travaillons",
    audience: [{ title: "Particuliers", text: "Jardins de villas et de maisons, en pente ou à plat, de la création à l’entretien." }, { title: "Copropriétés et régies", text: "Espaces verts d’immeubles : entretien à l’année, haies, arbres et pieds d’immeubles plus favorables à la nature." }, { title: "Architectes", text: "Aménagements extérieurs et toitures végétalisées, en coordination avec le projet et l’ingénieur." }],
    methodTitle: "Notre méthode",
    steps: [
      { title: "Visite", text: "Nous relevons la pente, le sol, l’ombre et vos envies, sur place." },
      { title: "Esquisse", text: "Un plan, une liste de végétaux et un devis détaillé, à discuter ensemble." },
      { title: "Chantier", text: "Terrassement, pierre, plantation : le chantier est conduit par une équipe, sans sous-traitance cachée." },
      { title: "Suivi", text: "Un plan d’entretien simple et un passage de contrôle la première année." },
    ] satisfies Step[],
    valuesTitle: "Ce qui nous guide",
    values: [
      { title: "Des végétaux adaptés", text: "Nous privilégions les essences indigènes et celles qui supportent bien le climat lausannois : moins d’eau, moins de soins, plus de vie." },
      { title: "Un seul interlocuteur", text: "Du premier rendez-vous au suivi, vous parlez à la même personne." },
      { title: "Des conseils clairs", text: "Nous remettons un plan d’entretien simple, saison par saison." },
    ],
  },

  quote: {
    seo: { title: "Demander un devis gratuit — paysagiste à Lausanne (VD)", description: "Décrivez votre jardin à Atelier Molasse, paysagiste à Lausanne : projet, commune, surface, budget indicatif et photos. Réponse sous trois jours ouvrés." } satisfies Seo,
    h1: "Demander un devis gratuit",
    intro: "Décrivez votre projet : nous revenons vers vous sous trois jours ouvrés pour convenir d’une visite.",
    sideTitle: "Comment ça se passe",
    sidePoints: ["Nous lisons votre demande et vous répondons sous trois jours ouvrés.", "Nous venons voir le jardin : visite gratuite et sans engagement.", "Vous recevez une proposition détaillée, avec un devis."],
    form: {
      requiredMark: "Champs obligatoires",
      choose: "Choisir…",
      fields: {
        projectType: { label: "Type de projet", options: { creation: "Création de jardin", maintenance: "Entretien à l’année", drystone: "Pierre sèche et murets", greenroof: "Toiture végétalisée", trees: "Arbres et haies", water: "Arrosage et eau", other: "Autre, ou je ne sais pas encore" } satisfies Record<ServiceId | "other", string> },
        commune: { label: "Commune du projet", other: "Une autre commune" },
        size: { label: "Surface approximative", options: { xs: "Moins de 100 m²", s: "100 à 300 m²", m: "300 à 1 000 m²", l: "Plus de 1 000 m²", unknown: "Je ne sais pas" } satisfies Record<SizeKey, string> },
        budget: { label: "Budget indicatif (hors TVA)", lt: "Moins de {max}", range: "{min} à {max}", gt: "Plus de {min}", unknown: "Je ne sais pas encore" },
        timing: { label: "Quand souhaitez-vous commencer ?", options: { asap: "Dès que possible", m3: "Dans les 3 mois", m6: "Dans les 6 mois", flexible: "Je suis flexible" } satisfies Record<TimingKey, string> },
        description: { label: "Décrivez votre projet", placeholder: "La pente, l’exposition, ce que vous aimeriez changer…" },
        photos: { label: "Photos du jardin (facultatif)", help: "Jusqu’à 5 photos (JPEG, PNG ou WebP). Elles sont réduites automatiquement avant l’envoi.", add: "Ajouter des photos", selectedOne: "1 photo prête", selectedOther: "{n} photos prêtes", remove: "Retirer la photo" },
        name: { label: "Nom", placeholder: "Prénom Nom" },
        email: { label: "E-mail", placeholder: "vous@exemple.ch" },
        phone: { label: "Téléphone (facultatif)", placeholder: "079 000 00 00" },
        consent: { label: "J’accepte que ces informations servent à répondre à ma demande, selon la", linkLabel: "politique de protection des données" },
      },
      honeypot: "Ne pas remplir ce champ",
      submit: "Envoyer ma demande",
      sending: "Envoi en cours…",
      success: { title: "Demande bien reçue", text: "Merci ! Nous revenons vers vous sous trois jours ouvrés." },
      simulation: "Démonstration : aucune donnée n’a été transmise ni conservée.",
      error: "L’envoi a échoué. Réessayez dans un instant ou écrivez-nous par e-mail.",
      errors: {
        required: "Veuillez faire un choix.",
        name: "Indiquez votre nom (2 caractères minimum).",
        email: "Indiquez une adresse e-mail valide.",
        phone: "Indiquez un numéro suisse valide, par exemple 079 123 45 67.",
        description: "Décrivez votre projet en quelques phrases (10 caractères minimum).",
        consent: "Vous devez accepter pour envoyer votre demande.",
        photoType: "Seuls les fichiers JPEG, PNG ou WebP sont acceptés.",
        photoSize: "Les photos sont trop lourdes : choisissez-en moins ou des fichiers plus petits.",
        photoCount: "5 photos au maximum.",
      } satisfies Record<QuoteErrorCode, string>,
    },
  },

  serviceLabels: {
    "includes": "Ce que nous faisons",
    "tips": "Bon à savoir",
    "faq": "Questions sur cette prestation",
    "rules": "Règles à connaître",
    "source": "Source",
    "others": "Nos autres prestations"
  },

  rules: ({
    "title": "Règles à connaître",
    "intro": "Quelques règles suisses et lausannoises qui concernent votre jardin. Résumés établis à partir des sources officielles indiquées ; en cas de doute, renseignez-vous auprès de votre commune.",
    "checked": "Sources consultées le 5 octobre 2026.",
    "items": {
      "laurel": {
        "title": "Laurier-cerise : vente interdite depuis 2024",
        "text": "Depuis le 1er septembre 2024, le laurier-cerise (laurelle) fait partie des plantes exotiques envahissantes qui ne peuvent plus être vendues, données ni importées en Suisse (ordonnance sur la dissémination dans l’environnement, annexe 2.2). Les haies existantes peuvent rester, avec le devoir d’éviter qu’elles se propagent.",
        "source": "OFEV — réglementation sur les plantes exotiques envahissantes"
      },
      "felling": {
        "title": "Abattre un arbre : autorisation à Lausanne",
        "text": "À Lausanne, l’abattage d’un arbre protégé doit être autorisé par la Ville avant les travaux, et une plantation compensatoire peut être exigée. Chaque commune a ses propres règles : nous les vérifions avec vous avant d’intervenir.",
        "source": "Ville de Lausanne — demande d’abattage d’un arbre"
      },
      "nesting": {
        "title": "Haies et nids d’oiseaux",
        "text": "Les oiseaux nicheurs sont protégés. BirdLife Suisse recommande de ne pas tailler haies et arbustes d’avril à juillet, sauf les branches qui gênent le passage, et de réserver les tailles importantes à la période d’octobre à mars.",
        "source": "BirdLife Suisse"
      },
      "herbicides": {
        "title": "Pas d’herbicides sur les surfaces dures",
        "text": "En Suisse, les herbicides sont interdits sur les routes, chemins, places, terrasses et toits, y compris pour les particuliers (ordonnance sur la réduction des risques liés aux produits chimiques, annexe 2.5). Ces surfaces se désherbent à la main ou à la machine.",
        "source": "OFEV — fiche sur l’interdiction des herbicides"
      },
      "lavaux": {
        "title": "Lavaux, patrimoine mondial",
        "text": "Les terrasses viticoles de Lavaux, entre Lausanne et le château de Chillon, sont inscrites au patrimoine mondial de l’UNESCO depuis 2007 : un paysage de murs et de terrasses façonné pendant des siècles pour cultiver une pente raide.",
        "source": "UNESCO — Lavaux, vignoble en terrasses"
      },
      "subsidy": {
        "title": "Des subventions pour la nature au jardin",
        "text": "La Ville de Lausanne propose des subventions pour des aménagements favorables à la nature dans les jardins privés et au pied des immeubles. Les conditions et les montants sont fixés par la Ville : consultez sa page avant de lancer le projet.",
        "source": "Ville de Lausanne — subventions pour les aménagements nature"
      }
    }
  }) satisfies RulesBlock as RulesBlock,

  serviceDetails: ({
    "creation": {
      "seoTitle": "Création de jardin à Lausanne, en pente ou en ville",
      "seoDescription": "Création de jardin à Lausanne : relevé du terrain, plan, terrassement, allées, plantations indigènes et engazonnement, du croquis à l’entretien. Devis gratuit.",
      "intro": [
        "Un jardin réussi commence par une bonne lecture du terrain : la pente, l’exposition, le sol et la vue sur le lac. Nous partons de là, et de la façon dont vous voulez vivre dehors.",
        "Nous dessinons un plan simple, choisissons des végétaux adaptés au climat lausannois et réalisons tout le chantier, des terrassements à la dernière plantation."
      ],
      "includes": [
        "Relevé du terrain et esquisse",
        "Plan de plantation et choix des végétaux",
        "Terrassement, drainage et apport de terre",
        "Allées, escaliers et petites maçonneries",
        "Plantation, engazonnement et paillage"
      ],
      "tips": [
        "L’automne est la meilleure saison pour planter arbres et arbustes ; le chantier peut toutefois se préparer toute l’année.",
        "Un plan d’entretien simple vous est remis à la fin du chantier."
      ],
      "rules": [
        "subsidy",
        "laurel"
      ],
      "faq": [
        {
          "question": "Combien de temps dure la création d’un jardin ?",
          "answer": "Pour un petit jardin, comptez une à deux semaines de chantier ; pour un jardin en pente avec murets, plutôt trois à six semaines. Le devis précise le planning."
        },
        {
          "question": "Peut-on garder certaines plantes existantes ?",
          "answer": "Oui. Nous repérons à la visite ce qui mérite d’être conservé ou déplacé, et nous l’intégrons au plan."
        }
      ]
    },
    "maintenance": {
      "seoTitle": "Entretien de jardin à Lausanne, à l’année ou ponctuel",
      "seoDescription": "Entretien de jardin à Lausanne : taille des haies hors nidification, désherbage sans herbicide, paillage, tonte et suivi à chaque saison, à l’année ou ponctuel.",
      "intro": [
        "Un jardin bien suivi demande moins de travail sur la durée. Nous passons à chaque saison pour tailler, désherber, pailler, planter et vérifier que tout se porte bien.",
        "Le rythme est convenu avec vous : un passage par saison, un suivi à l’année ou des interventions ponctuelles."
      ],
      "includes": [
        "Taille des arbustes et des haies",
        "Désherbage manuel et paillage",
        "Tonte et soin de la pelouse",
        "Ramassage des feuilles et compostage",
        "Contrôle de l’arrosage"
      ],
      "tips": [
        "Nous taillons les haies en dehors de la période de nidification.",
        "Pas d’herbicides sur les allées et les terrasses : nous désherbons à la main ou à la machine."
      ],
      "rules": [
        "nesting",
        "herbicides"
      ],
      "faq": [
        {
          "question": "Faut-il un contrat à l’année ?",
          "answer": "Non. Vous pouvez demander un passage ponctuel ; un suivi régulier permet toutefois de faire chaque travail au bon moment."
        },
        {
          "question": "Emportez-vous les déchets verts ?",
          "answer": "Oui, nous les évacuons vers une filière de compostage. Les déchets de plantes envahissantes sont traités à part pour ne pas les disséminer."
        }
      ]
    },
    "drystone": {
      "seoTitle": "Murs en pierre sèche et escaliers de jardin à Lausanne",
      "seoDescription": "Murs en pierre sèche, murets de soutènement et escaliers de jardin à Lausanne et en Lavaux : construction, restauration et drainage pour tenir la pente.",
      "intro": [
        "Sur une pente, le mur est la colonne vertébrale du jardin. Un mur en pierre sèche, monté sans mortier, laisse passer l’eau et accueille plantes et petite faune.",
        "Nous construisons et restaurons murets, escaliers et soutènements, en pierre sèche ou maçonnés selon la hauteur et les charges."
      ],
      "includes": [
        "Murets et murs de soutènement",
        "Escaliers et marches en pierre",
        "Restauration de murs existants",
        "Drainage derrière les murs",
        "Plantes de rocaille dans les joints"
      ],
      "tips": [
        "Au-delà d’une certaine hauteur, un mur de soutènement peut demander un calcul d’ingénieur et une autorisation : nous le vérifions avant le devis."
      ],
      "rules": [
        "lavaux"
      ],
      "faq": [
        {
          "question": "Un mur en pierre sèche est-il solide ?",
          "answer": "Oui, s’il est bien fondé, légèrement incliné vers la pente et drainé. Bien construit, il dure des décennies et se répare pierre par pierre."
        },
        {
          "question": "Peut-on planter dans un mur ?",
          "answer": "Oui : les joints d’un mur en pierre sèche accueillent des plantes de rocaille qui aiment le soleil et les sols pauvres."
        }
      ]
    },
    "greenroof": {
      "seoTitle": "Toiture végétalisée à Lausanne : sedums et prairie",
      "seoDescription": "Toitures végétalisées à Lausanne : sedums et prairies sèches sur toits plats et terrasses, après vérification de la charge. Entretien sans herbicide.",
      "intro": [
        "Une toiture végétalisée retient une partie de l’eau de pluie, rafraîchit le toit en été et offre un refuge aux insectes.",
        "Nous posons des toitures extensives (sedums, prairie sèche) sur toits plats et terrasses, une fois la charge admissible et l’étanchéité vérifiées."
      ],
      "includes": [
        "Faisabilité avec votre architecte ou ingénieur",
        "Couches drainantes et substrat",
        "Sedums, vivaces et prairies sèches",
        "Entretien annuel"
      ],
      "tips": [
        "La charge du toit doit être validée par un professionnel avant toute pose.",
        "Sur un toit, les herbicides sont interdits : l’entretien se fait à la main."
      ],
      "rules": [
        "herbicides"
      ],
      "faq": [
        {
          "question": "Mon toit peut-il porter une toiture végétalisée ?",
          "answer": "Cela dépend de la structure. Une toiture extensive est légère, mais la charge doit toujours être validée par un ingénieur ou un architecte avant les travaux."
        },
        {
          "question": "Quel entretien faut-il prévoir ?",
          "answer": "Peu : un à deux passages par an pour retirer les plantes indésirables, contrôler les évacuations d’eau et regarnir les zones clairsemées."
        }
      ]
    },
    "trees": {
      "seoTitle": "Arbres et haies indigènes à Lausanne : plantation, taille",
      "seoDescription": "Plantation et taille d’arbres et de haies indigènes à Lausanne, remplacement des haies de laurier-cerise, conseils sur les autorisations d’abattage.",
      "intro": [
        "Arbres et haies structurent le jardin, donnent de l’ombre et abritent la faune. Nous les plantons, les taillons et les remplaçons quand il le faut.",
        "Nous privilégions les essences indigènes (charme, cornouiller, viorne, troène commun, érable champêtre) pour des haies variées et vivantes."
      ],
      "includes": [
        "Plantation d’arbres et de haies",
        "Taille de formation et d’entretien",
        "Remplacement des haies de laurier-cerise",
        "Aide pour les demandes d’autorisation"
      ],
      "tips": [
        "Avant d’abattre un arbre, renseignez-vous auprès de votre commune : à Lausanne, les arbres protégés ne s’abattent qu’avec une autorisation."
      ],
      "rules": [
        "felling",
        "laurel",
        "nesting",
        "subsidy"
      ],
      "faq": [
        {
          "question": "Faut-il une autorisation pour abattre un arbre ?",
          "answer": "Souvent, oui. À Lausanne, l’abattage d’un arbre protégé doit être autorisé par la Ville. Nous vous aidons à préparer la demande."
        },
        {
          "question": "Dois-je arracher ma haie de laurier-cerise ?",
          "answer": "Non, les haies existantes peuvent rester. Mais le laurier-cerise ne peut plus être vendu en Suisse depuis 2024 : c’est une bonne occasion de passer à une haie indigène."
        }
      ]
    },
    "water": {
      "seoTitle": "Arrosage goutte-à-goutte et eau de pluie à Lausanne",
      "seoDescription": "Arrosage économe à Lausanne : goutte-à-goutte, programmateurs, récupération de l’eau de pluie et drainage des terrains humides, avec des plantes peu gourmandes.",
      "intro": [
        "Arroser juste ce qu’il faut, au bon endroit : c’est bon pour les plantes et pour la facture d’eau.",
        "Nous installons des arrosages goutte-à-goutte, des récupérateurs d’eau de pluie et des drainages pour les terrains qui gardent trop l’eau."
      ],
      "includes": [
        "Goutte-à-goutte et programmateurs",
        "Récupération de l’eau de pluie",
        "Drainage et eaux de surface",
        "Plantes peu gourmandes en eau"
      ],
      "tips": [
        "Un paillage épais limite beaucoup l’évaporation en été."
      ],
      "rules": [],
      "faq": [
        {
          "question": "Le goutte-à-goutte convient-il à tout le jardin ?",
          "answer": "Il convient très bien aux massifs, aux haies et aux potagers. Pour une pelouse, un arrosage par aspersion reste plus adapté."
        },
        {
          "question": "Peut-on arroser avec l’eau de pluie ?",
          "answer": "Oui, c’est même idéal pour les plantes. Une cuve enterrée ou un récupérateur relié aux descentes de toit suffit souvent."
        }
      ]
    }
  }) satisfies Record<ServiceId, ServiceDetail> as Record<ServiceId, ServiceDetail>,

  projectSeo: ({
    "terraces": {
      "seoTitle": "Jardin en terrasses à Chailly — exemple de réalisation",
      "seoDescription": "Exemple illustratif : une pente d’environ 30 % à Lausanne soutenue par quatre terrasses en pierre sèche, un escalier, un drainage et des vivaces robustes."
    },
    "cityGarden": {
      "seoTitle": "Petit jardin de ville à Lausanne — exemple de réalisation",
      "seoDescription": "Exemple illustratif : un jardin de 85 m² à l’ombre des immeubles de Sous-Gare, avec sol décompacté, plantes d’ombre, petit bassin et assises en bois."
    },
    "dryGarden": {
      "seoTitle": "Jardin sec près du lac à Pully — exemple de réalisation",
      "seoDescription": "Exemple illustratif : un jardin sec en plein soleil à Pully, vivaces méditerranéennes et graminées sur gravier, goutte-à-goutte les deux premiers étés."
    },
    "hedge": {
      "seoTitle": "Haie indigène à Épalinges — exemple de réalisation",
      "seoDescription": "Exemple illustratif : une haie de laurier-cerise remplacée à Épalinges par une haie mixte d’essences indigènes, plus variée et utile aux oiseaux."
    }
  }) satisfies Record<ProjectId, SeoPair> as Record<ProjectId, SeoPair>,

  notFound: { seo: { title: "Page introuvable — Atelier Molasse", description: "Cette page n’existe pas ou a été déplacée." } satisfies Seo, title: "Page introuvable", text: "Cette page n’existe pas ou a été déplacée.", back: "Retour à l’accueil" },
};

export type Content = typeof fr;
