/**
 * Contenu FRANÇAIS (langue de référence). Le type `Content` est déduit de ce fichier : de.ts et en.ts doivent avoir
 * exactement la même forme, sinon TypeScript refuse de compiler (aucune traduction oubliée).
 * Les données neutres (noms propres, numéros, couleurs, images, prix, horaires) restent dans site.config.ts.
 *
 * Démo fictive (PLAN.md § 1.1) : aucun avis client, aucune marque de drapier, aucune date de fondation inventée,
 * aucun visage présenté comme le tailleur ; prix et durées donnés « à titre d'exemple ».
 */
import type { AppointmentPiece, ClothId, PieceId } from "@/sites/tailleur-luxembourg/site.config";
import type { ErrorCode, occasions } from "@/sites/tailleur-luxembourg/lib/appointment";
import type { Faq, Seo, TextSection } from "@/sites/tailleur-luxembourg/lib/types";

type Occasion = (typeof occasions)[number];
type PieceText = {
  slug: string;
  name: string;
  /** Une ligne, sous le nom (carte de la collection). */
  summary: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  /** Ce que vous choisissez (coupe, détails…). */
  choices: string[];
  /** Ce qui est compris. */
  included: string[];
  faq: Faq[];
};
/** `jacket` : texte alternatif de la veste du nuancier habillée de cette étoffe. */
type ClothText = { name: string; season: string; text: string; use: string; origin: string; jacket: string };
type LegalPage = { seo: Seo; h1: string; intro: string; updated: string; sections: TextSection[] };

export const fr = {
  tagline: "Tailleur sur mesure à Luxembourg",
  demoBanner: { text: "Site de démonstration — atelier, prix, horaires et coordonnées fictifs.", linkLabel: "Vous voulez le même ?" },

  /** Libellés de navigation, par page (clés = i18n/routes.ts). */
  nav: {
    home: "Accueil",
    bespoke: "Collection",
    craft: "Savoir-faire",
    cloths: "Étoffes",
    wedding: "Mariage",
    alterations: "Retouches",
    appointment: "Rendez-vous",
    contact: "Contact",
    legal: "Mentions légales",
    privacy: "Confidentialité",
  },
  ctas: {
    appointment: "Réserver une séance de mesures",
    appointmentShort: "Rendez-vous",
    collection: "Voir la collection",
    collectionShort: "Collection",
    write: "Nous écrire",
  },

  ui: {
    skipLink: "Aller au contenu",
    logoAria: "Atelier Pétrusse, tailleur sur mesure — retour à l’accueil",
    logoSub: "Tailleur · Luxembourg",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    breadcrumb: "Fil d’Ariane",
    languageLabel: "Langue du site",
    mobileBar: "Actions rapides",
    motion: { pause: "Mettre les animations en pause", play: "Relancer les animations", pauseShort: "Pause", playShort: "Reprendre" },
    contact: { title: "L’atelier", phone: "Téléphone", email: "E-mail", address: "Adresse", hours: "Horaires" },
    fictionalPhone: {
      title: "Numéro fictif",
      text: "Ce site est une démonstration : le numéro de l’atelier est volontairement incomplet afin de n’appartenir à personne. Sur le site d’un vrai tailleur, ce bouton lance l’appel.",
    },
    example: "exemple",
    from: "à partir de",
    onQuote: "sur devis",
    weeks: "{min} à {max} semaines",
    fittings: { one: "1 essayage", many: "{n} essayages" },
    priceNote: "Prix indiqués à titre d’exemple (site de démonstration), TVA luxembourgeoise comprise.",
    readMore: "Découvrir",
    pieceNumber: "Pièce n° {n}",
    hotspot: "Détail : {name}",
    prev: "Précédent",
    next: "Suivant",
    days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    hours: { closed: "Fermé", range: " – ", and: " et ", lowercase: true, note: "Horaires d’exemple, sur rendez-vous" },
    sealText: "Fait main · à Luxembourg · Sur mesure ·",
  },

  footer: {
    about: "Costumes, vestes, manteaux et chemises sur mesure, pour elle et pour lui, dans la ville basse de Luxembourg.",
    badge: "Atelier fictif — site de démonstration",
    columns: { collection: "Collection", house: "L’atelier", info: "Informations" },
    ids: "RCS {rcs} · TVA {vat} · autorisation d’établissement {permit} (numéros fictifs)",
    credits: "Photos d’illustration : Unsplash",
    bottom: "Atelier Pétrusse — site de démonstration.",
  },

  home: {
    seo: {
      title: "Tailleur sur mesure à Luxembourg — Atelier Pétrusse",
      description: "Costumes, vestes, manteaux et chemises sur mesure à Luxembourg-Grund, pour femmes et hommes. Étoffes choisies, essayages, accueil en FR, DE et EN.",
    } satisfies Seo,
    hero: {
      kicker: "Costumes sur mesure · Luxembourg",
      lines: ["Un costume", "qui n’existe", "qu’une fois."],
      lead: "Costumes, vestes, manteaux et chemises coupés à vos mesures, dans l’étoffe que vous avez choisie. Pour elle comme pour lui.",
      imageAlt: "Mains qui ferment la veste d’un smoking noir, nœud papillon, chemise plissée et montre, en noir et blanc",
      chipsLabel: "Les pièces",
      hotspots: [
        { name: "le revers", title: "Revers roulé main", text: "Il garde sa courbe sans repassage, porté ouvert comme fermé." },
        { name: "la boutonnière", title: "Boutonnière cousue main", text: "Au fil de soie, point par point : le bouton se ferme sans tirer." },
        { name: "la manche", title: "La juste longueur", text: "La manche laisse paraître un centimètre de poignet, montre comprise." },
      ],
    },
    marquee: ["Le costume", "La veste", "Le manteau", "La chemise", "Le smoking", "Le tailleur"],
    collection: { kicker: "La collection", title: "Six pièces,", highlight: "à votre mesure.", link: "Toute la collection" },
    details: {
      kicker: "Les détails",
      title: "Ce qui signe",
      highlight: "une pièce sur mesure.",
      label: "Détails des pièces, défilement horizontal",
      items: [
        { title: "Boutonnières de manche", text: "Fonctionnelles, cousues main au fil de soie.", alt: "Manche de veste bleue et ses trois boutons" },
        { title: "La pochette", text: "Assortie à la doublure, ou en contrepoint.", alt: "Revers d’une veste bleu-vert et pochette blanche" },
        { title: "Le poignet mousquetaire", text: "Pour les chemises de cérémonie et de soirée.", alt: "Poignet de chemise blanche et bouton de manchette" },
        { title: "Le tombé", text: "Une veste qui se ferme sans tirer, assis comme debout.", alt: "Mains qui boutonnent une veste noire" },
        { title: "Sur le buste", text: "Chaque pièce est montée et ajustée à l’atelier.", alt: "Vestes en cours de confection sur des bustes d’atelier" },
      ],
    },
    lookbook: {
      kicker: "Lookbook",
      title: "Pour elle,",
      highlight: "pour lui.",
      text: "Le sur-mesure n’a pas de genre : chaque patron part de votre silhouette, pas d’un modèle.",
      link: "Prendre rendez-vous",
      alts: {
        lookWomanCheck: "Veste prince-de-galles grise portée sur un chemisier blanc",
        lookWomanBlack: "Veste noire cintrée pour femme, dans la pénombre",
        lookManBlue: "Costume bleu roi porté avec une cravate fine",
        lookFormBlack: "Costume noir sur un buste, devant un mur de briques",
      },
    },
    cloths: { kicker: "Les étoffes", title: "Le nuancier,", highlight: "à toucher du doigt.", text: "Choisissez une étoffe pour voir son usage et sa saison. À l’atelier, vous les touchez toutes.", groupLabel: "Échantillons d’étoffes", link: "Voir toutes les étoffes" },
    steps: { kicker: "Comment ça se passe", title: "Trois rendez-vous,", highlight: "une pièce unique.", link: "Le savoir-faire en détail" },
    wedding: { kicker: "Mariage et cérémonie", title: "Le jour J mérite", highlight: "une pièce à vous.", text: "Smoking, jaquette, costume de marié ou tailleur de cérémonie : à commander environ quatre mois avant la date.", link: "Préparer mon mariage" },
    faq: { kicker: "Questions fréquentes", title: "Avant de", highlight: "pousser la porte." },
    final: { kicker: "Premier rendez-vous", title: "Votre première pièce", highlight: "commence ici.", text: "Une heure trente à l’atelier, sans engagement, en français, en allemand ou en anglais." },
  },

  /** Les trois rendez-vous (accueil et savoir-faire). */
  steps: [
    { title: "Les mesures", text: "Une trentaine de mesures, votre posture, puis le choix de l’étoffe, de la coupe et des détails.", when: "1 h 30" },
    { title: "L’essayage", text: "La pièce, montée en toile à grands points de bâti, est ajustée sur vous.", when: "3 à 4 semaines plus tard" },
    { title: "La livraison", text: "Finitions main, dernier pressage ; votre patron reste à l’atelier pour les pièces suivantes.", when: "6 à 8 semaines au total (exemple)" },
  ],

  pieces: {
    seo: {
      title: "Costumes, vestes et manteaux sur mesure — Luxembourg",
      description: "La collection sur mesure de l’Atelier Pétrusse à Luxembourg : costume, veste, tailleur femme, manteau, chemise et trois-pièces. Prix d’exemple et délais.",
    } satisfies Seo,
    h1: "La collection sur mesure",
    intro: "Six pièces, chacune coupée sur un patron dessiné pour vous. Les prix sont des exemples « à partir de » ; le devis exact suit le choix de l’étoffe.",
    labels: { choices: "Ce que vous choisissez", included: "Ce qui est compris", timing: "Délai indicatif", fittings: "Essayages", price: "Prix", faq: "Questions sur cette pièce", others: "Les autres pièces" },
    items: {
      suit: {
        slug: "costume",
        name: "Le costume",
        summary: "Deux pièces, droit ou croisé, entièrement entoilé.",
        imageAlt: "Costume bleu marine boutonné sur une chemise blanche",
        seoTitle: "Costume sur mesure à Luxembourg — Atelier Pétrusse",
        seoDescription: "Costume sur mesure à Luxembourg : veste entoilée, pantalon ajusté, deux essayages, étoffe choisie parmi plus de deux cents. Exemple de prix et de délai.",
        intro: [
          "Le costume est la pièce par laquelle la plupart de nos clients commencent. Droit ou croisé, à un, deux ou trois boutons, il est coupé sur un patron dessiné à vos mesures.",
          "La veste est entièrement entoilée : la toile, cousue à la main, lui donne sa forme et la garde avec les années.",
        ],
        choices: ["Droit ou croisé, nombre de boutons", "Revers cranté, en pointe ou châle", "Poches à rabat, passepoilées ou plaquées", "Pantalon à pinces ou à plat, revers ou non", "Doublure, boutons et monogramme"],
        included: ["Prise de mesures et conseil de coupe", "Deux essayages", "Boutonnières de manche fonctionnelles", "Patron conservé à l’atelier"],
        faq: [
          { question: "Combien de temps faut-il compter ?", answer: "Six à huit semaines en général (exemple), entre la prise de mesures et la livraison, avec deux essayages." },
          { question: "Puis-je commander un second pantalon ?", answer: "Oui, et c’est conseillé : le pantalon s’use plus vite que la veste. Il est coupé dans la même pièce d’étoffe." },
        ],
      },
      jacket: {
        slug: "veste",
        name: "La veste",
        summary: "Blazer, tweed ou lin ; construite ou déstructurée.",
        imageAlt: "Veste gris clair à revers cranté, cravate rayée et pochette",
        seoTitle: "Veste sur mesure à Luxembourg — blazer, tweed, lin",
        seoDescription: "Veste sur mesure à Luxembourg : blazer, veste de tweed ou de lin, construite ou déstructurée, coupée sur votre patron. Exemple de prix et de délai indicatif.",
        intro: [
          "Une veste seule se porte avec un pantalon de flanelle, un chino ou un jean. Elle peut être construite, avec épaulettes et toile, ou déstructurée, plus souple et plus légère.",
          "C’est aussi la pièce idéale pour essayer une étoffe plus marquée : tweed, chevron, prince-de-galles.",
        ],
        choices: ["Construite ou déstructurée", "Épaule naturelle ou structurée", "Poches plaquées ou à rabat", "Boutons en corne ou en métal", "Doublure complète ou demi-doublure"],
        included: ["Prise de mesures et conseil", "Deux essayages", "Patron conservé à l’atelier"],
        faq: [
          { question: "Une veste déstructurée tient-elle dans le temps ?", answer: "Oui : elle garde une toile légère dans le devant. Elle est simplement plus souple qu’une veste construite." },
          { question: "Peut-on assortir un pantalon plus tard ?", answer: "Si la même étoffe est encore disponible chez le drapier, oui. Sinon, nous proposons une étoffe qui s’accorde." },
        ],
      },
      womensSuit: {
        slug: "tailleur-femme",
        name: "Le tailleur femme",
        summary: "Veste et pantalon ou jupe, coupés sur votre silhouette.",
        imageAlt: "Tailleur-pantalon noir, veste croisée cintrée, porté par une femme",
        seoTitle: "Tailleur femme sur mesure à Luxembourg — Atelier Pétrusse",
        seoDescription: "Tailleur femme sur mesure à Luxembourg : veste cintrée, pantalon ou jupe, coupés sur votre silhouette et non sur un modèle. Exemple de prix et de délai.",
        intro: [
          "Un tailleur sur mesure ne part pas d’un modèle d’homme retouché : le patron est dessiné pour votre silhouette, avec ses propres mesures et ses propres aplombs.",
          "Pantalon droit ou large, jupe droite ou plissée : l’ensemble est pensé comme une seule pièce.",
        ],
        choices: ["Veste droite ou croisée, cintrée ou ample", "Pantalon droit, large ou à pinces", "Jupe droite, crayon ou plissée", "Doublure, boutons et détails"],
        included: ["Prise de mesures et conseil de coupe", "Deux essayages", "Patron conservé à l’atelier"],
        faq: [
          { question: "Peut-on commander la veste et la jupe et le pantalon ?", answer: "Oui : trois pièces dans la même étoffe, la veste servant pour les deux tenues." },
          { question: "Travaillez-vous les étoffes plus légères ?", answer: "Oui : laine froide, crêpe de laine, lin, selon la saison et l’usage." },
        ],
      },
      coat: {
        slug: "manteau",
        name: "Le manteau",
        summary: "Pardessus, caban ou croisé, dans un drap épais.",
        imageAlt: "Manteau camel long porté sur un pantalon sombre",
        seoTitle: "Manteau sur mesure à Luxembourg — pardessus, caban",
        seoDescription: "Manteau sur mesure à Luxembourg : pardessus, caban ou manteau croisé dans un drap de laine ou de cachemire, coupé à vos mesures. Exemple de prix et de délai.",
        intro: [
          "Un manteau sur mesure se coupe au-dessus de vos vestes : il tombe juste, même porté sur un costume.",
          "Laine épaisse, mélange laine et cachemire, poil de chameau : l’étoffe se choisit selon l’hiver que vous traversez.",
        ],
        choices: ["Pardessus droit, croisé ou caban", "Longueur au genou ou mi-mollet", "Col tailleur, col cheminée ou à revers en pointe", "Doublure matelassée ou non"],
        included: ["Prise de mesures sur votre veste habituelle", "Deux essayages", "Patron conservé à l’atelier"],
        faq: [
          { question: "Quand commander un manteau ?", answer: "Idéalement en septembre, pour une livraison avant les premiers froids (délai indicatif de sept à neuf semaines)." },
          { question: "Le manteau doit-il être porté sur une veste ?", answer: "Nous le coupons pour l’usage que vous en avez : sur un costume, sur un pull, ou les deux." },
        ],
      },
      shirt: {
        slug: "chemise",
        name: "La chemise",
        summary: "Col, poignets et coton choisis ; quatre chemises la première fois.",
        imageAlt: "Chemise blanche et cravate à pois",
        seoTitle: "Chemise sur mesure à Luxembourg — Atelier Pétrusse",
        seoDescription: "Chemise sur mesure à Luxembourg : col, poignets, coupe et coton choisis, une chemise d’essai puis la série. Exemple de prix et délai de trois semaines.",
        intro: [
          "La première commande compte quatre chemises : une première est coupée et portée, puis le patron est ajusté avant de couper les suivantes.",
          "Popeline, oxford, twill ou lin : le coton se choisit selon l’usage, du bureau à la cérémonie.",
        ],
        choices: ["Col italien, anglais, cutaway ou boutonné", "Poignets simples, mousquetaires ou mixtes", "Coton : popeline, oxford, twill, lin", "Monogramme brodé"],
        included: ["Prise de mesures", "Une chemise d’essai", "Patron conservé à l’atelier"],
        faq: [
          { question: "Pourquoi quatre chemises au minimum ?", answer: "La première sert d’essai : le patron est corrigé après quelques lavages, avant de couper les autres." },
          { question: "Peut-on recommander une seule chemise ensuite ?", answer: "Oui : une fois le patron validé, à partir d’une chemise." },
        ],
      },
      threePiece: {
        slug: "trois-pieces",
        name: "Le trois-pièces",
        summary: "Veste, gilet et pantalon dans la même étoffe.",
        imageAlt: "Costume trois-pièces gris anthracite et cravate rayée",
        seoTitle: "Costume trois-pièces sur mesure à Luxembourg — Pétrusse",
        seoDescription: "Costume trois-pièces sur mesure à Luxembourg : veste, gilet et pantalon coupés dans la même étoffe, pour le bureau ou la cérémonie. Exemple de prix et délai.",
        intro: [
          "Le gilet change l’allure d’un costume : plus formel, il permet aussi de retirer la veste en gardant une tenue habillée.",
          "Il se porte au bureau en hiver, et c’est un classique des mariages.",
        ],
        choices: ["Gilet droit ou croisé, avec ou sans revers", "Veste et pantalon comme pour le costume", "Dos du gilet dans l’étoffe ou en doublure"],
        included: ["Prise de mesures et conseil", "Deux essayages", "Patron conservé à l’atelier"],
        faq: [
          { question: "Peut-on porter le gilet seul ?", answer: "Oui, avec un pantalon de la même étoffe ou un pantalon uni." },
          { question: "Le trois-pièces convient-il à un mariage ?", answer: "Oui, c’est une option classique pour le marié comme pour les témoins. Voir la page Mariage." },
        ],
      },
    } satisfies Record<PieceId, PieceText>,
  },

  cloths: {
    seo: {
      title: "Étoffes pour costumes sur mesure — Atelier Pétrusse",
      description: "Les étoffes de l’Atelier Pétrusse à Luxembourg : flanelle, tweed, prince-de-galles, rayure craie, chevron et lin. Saison, grammage et usage de chacune.",
    } satisfies Seo,
    h1: "Les étoffes",
    intro: "Plus de deux cents échantillons attendent à l’atelier. Voici les six familles que l’on choisit le plus souvent, avec leur saison et leur usage.",
    labels: { weight: "Grammage", use: "Usage", origin: "Origine", season: "Saison" },
    adviceTitle: "Bien choisir son étoffe",
    advice: [
      "Plus le grammage est élevé, plus l’étoffe est chaude et tient ses plis ; en dessous de 260 g/m², elle est faite pour l’été.",
      "Une étoffe unie ou à motif discret se porte plus souvent : c’est un bon choix pour un premier costume.",
      "Vous pouvez apporter votre propre étoffe : nous vérifions ensemble qu’elle convient à la pièce.",
    ],
    items: {
      flannel: { name: "Flanelle", season: "Hiver", text: "Douce, chaude et légèrement duveteuse : la laine des costumes d’hiver et des pantalons gris.", use: "Costume, pantalon", origin: "Drap anglais", jacket: "Veste de costume en flanelle grise" },
      tweed: { name: "Tweed", season: "Automne", text: "Une laine robuste aux fils mêlés, pour les vestes de week-end et les manteaux courts.", use: "Veste seule, manteau", origin: "Écosse ou Irlande", jacket: "Veste de costume en tweed vert olive" },
      glen: { name: "Prince-de-galles", season: "Toute saison", text: "Le carreau le plus élégant du vestiaire masculin, discret de loin, riche de près. Idéal pour une veste seule ou un costume de bureau.", use: "Costume, veste seule", origin: "Drap anglais ou italien", jacket: "Veste de costume en prince-de-galles gris" },
      chalk: { name: "Rayure craie", season: "Toute saison", text: "Une fine rayure claire sur fond sombre, l’étoffe classique du costume d’affaires.", use: "Costume deux ou trois pièces", origin: "Laine italienne", jacket: "Veste de costume à rayure craie, bleu nuit" },
      herringbone: { name: "Chevron", season: "Automne", text: "Un tissage en arêtes de poisson qui donne du relief sans motif voyant.", use: "Veste, manteau", origin: "Drap anglais", jacket: "Veste de costume en chevron brun" },
      linen: { name: "Lin", season: "Été", text: "Léger et respirant, il se froisse avec élégance : pour les mariages d’été et les vestes déstructurées.", use: "Veste, costume d’été", origin: "Lin d’Europe", jacket: "Veste de costume en lin naturel" },
    } satisfies Record<ClothId, ClothText>,
  },

  craft: {
    seo: {
      title: "Savoir-faire du sur-mesure à Luxembourg — Pétrusse",
      description: "Comment naît une pièce sur mesure à l’Atelier Pétrusse : trois rendez-vous, une trentaine de mesures, un patron unique, la toile cousue main et les finitions.",
    } satisfies Seo,
    h1: "Le savoir-faire",
    intro: "Pas de taille standard ni de patron retouché : nous dessinons le vôtre, puis nous l’ajustons sur vous jusqu’à ce qu’il tombe juste.",
    stepsTitle: "Trois rendez-vous",
    layersTitle: "Ce qui ne se voit pas",
    layers: [
      { title: "L’étoffe", text: "Choisie au premier rendez-vous parmi plus de deux cents échantillons." },
      { title: "La toile", text: "Lin et laine, cousue à la main point par point : elle donne la forme et la garde." },
      { title: "Le crin", text: "Glissé dans la poitrine et les épaules, il fait tomber la veste sans la rigidifier." },
      { title: "La doublure", text: "Cupro, soie ou coton imprimé : la seule couche que vous choisissez pour vous seul." },
    ],
    numbers: [
      { value: "≈ 50 h", label: "de travail main pour un costume (indicatif)" },
      { value: "30", label: "mesures environ au premier rendez-vous" },
      { value: "200+", label: "échantillons d’étoffes à l’atelier" },
      { value: "3", label: "langues d’accueil : français, allemand, anglais" },
    ],
    faqTitle: "Questions sur le sur-mesure",
  },

  wedding: {
    seo: {
      title: "Costume de mariage sur mesure à Luxembourg — Pétrusse",
      description: "Costume de marié, smoking, jaquette ou tailleur de cérémonie sur mesure à Luxembourg. Calendrier conseillé, essayages et tenues des témoins. Exemple de prix.",
    } satisfies Seo,
    h1: "Mariage et cérémonie",
    intro: "Smoking, jaquette, costume de marié ou tailleur de cérémonie : une pièce coupée pour ce jour-là, et que l’on reporte ensuite.",
    imageAlt: "Smoking noir, nœud papillon et chemise blanche",
    timelineTitle: "Le calendrier conseillé",
    timeline: [
      { when: "4 mois avant", what: "Premier rendez-vous : mesures, choix de la tenue et de l’étoffe." },
      { when: "2 mois avant", what: "Essayage sur toile, ajustements." },
      { when: "1 mois avant", what: "Dernier essayage, avec les chaussures et les accessoires." },
      { when: "La semaine du mariage", what: "Livraison, pressage final et conseils d’entretien." },
    ],
    sections: [
      { title: "Pour le marié et la mariée", paragraphs: ["Costume deux ou trois pièces, smoking ou jaquette : nous en parlons au premier rendez-vous, selon le lieu, l’heure et le style de la cérémonie.", "Pour la mariée qui choisit un tailleur ou un pantalon de cérémonie, le patron est dessiné pour elle."] },
      { title: "Pour les témoins et la famille", paragraphs: ["Nous pouvons habiller plusieurs personnes dans des étoffes assorties. Prévoyez un rendez-vous de mesures pour chacune, si possible quatre mois avant."] },
    ] satisfies TextSection[],
    priceTitle: "Prix d’exemple",
    prices: [
      { label: "Costume de marié", from: 2400 },
      { label: "Smoking", from: 2800 },
      { label: "Trois-pièces de cérémonie", from: 2900 },
    ],
  },

  alterations: {
    seo: {
      title: "Retouches de costumes à Luxembourg — Atelier Pétrusse",
      description: "Retouches de costumes, vestes, pantalons et manteaux à Luxembourg-Grund, y compris pour des vêtements achetés ailleurs. Exemples de prix et délais indicatifs.",
    } satisfies Seo,
    h1: "Les retouches",
    intro: "Nous ajustons aussi les vêtements de qualité achetés ailleurs, avec le même soin que nos pièces. Essayage sur rendez-vous, devis avant tout travail.",
    listTitle: "Exemples de retouches",
    items: [
      { label: "Ourlet de pantalon", from: 40 },
      { label: "Longueur de manches de veste", from: 70 },
      { label: "Reprise de taille de pantalon", from: 55 },
      { label: "Cintrage de veste", from: 110 },
      { label: "Remplacement de doublure", from: 220 },
    ],
    note: "Prix d’exemple. Délai indicatif : une à deux semaines.",
    sections: [
      { title: "Comment ça se passe", paragraphs: ["Vous venez avec le vêtement, et si possible avec les chaussures que vous portez avec. Nous épinglons sur vous, puis vous remettons un devis.", "Certaines retouches ne sont pas possibles (épaules d’une veste trop grande, par exemple) : nous vous le disons avant."] },
    ] satisfies TextSection[],
  },

  appointment: {
    seo: {
      title: "Rendez-vous chez le tailleur à Luxembourg — Pétrusse",
      description: "Réservez votre séance de mesures à l’Atelier Pétrusse à Luxembourg : choisissez la pièce, la langue, le jour et l’heure. Une heure trente, sans engagement.",
    } satisfies Seo,
    h1: "Réserver une séance de mesures",
    intro: "Choisissez la pièce envisagée, la langue, le jour et l’heure. L’atelier confirme votre rendez-vous par e-mail ou par téléphone.",
    aside: {
      title: "Bon à savoir",
      items: [
        "La séance dure environ une heure trente : mesures, conseils et choix de l’étoffe.",
        "Venez si possible avec la chemise et les chaussures que vous porterez avec la pièce.",
        "Pour un mariage, comptez environ quatre mois avant la date.",
      ],
    },
    form: {
      sections: { what: "Votre projet", when: "Le jour et l’heure", who: "Vos coordonnées" },
      piece: "Pièce envisagée",
      pieces: {
        suit: "Costume",
        jacket: "Veste",
        womensSuit: "Tailleur femme",
        coat: "Manteau",
        shirt: "Chemises",
        ceremony: "Tenue de cérémonie",
        alterations: "Retouches",
        undecided: "Je ne sais pas encore",
      } satisfies Record<AppointmentPiece, string>,
      occasion: "Pour quelle occasion ?",
      occasions: { none: "Pas d’occasion précise", work: "Le travail", wedding: "Un mariage", event: "Un autre événement" } satisfies Record<Occasion, string>,
      eventDate: "Date de l’événement (facultatif)",
      eventDateHelp: "Elle nous aide à prévoir les essayages.",
      language: "Langue du rendez-vous",
      languages: { fr: "Français", de: "Allemand", en: "Anglais" },
      date: "Date",
      time: "Heure",
      chooseDate: "Choisissez d’abord une date",
      noSlot: "Aucun créneau ce jour-là (atelier fermé). Choisissez une autre date.",
      name: "Nom et prénom",
      phone: "Téléphone",
      phoneHelp: "Numéro luxembourgeois (621 123 456) ou international (+33…, +49…)",
      email: "E-mail",
      consent: "J’accepte que mes données servent uniquement à organiser ce rendez-vous.",
      consentLink: "Politique de confidentialité",
      honeypot: "Ne pas remplir ce champ",
      required: "Champs obligatoires",
      choose: "Choisir…",
      submit: "Demander ce rendez-vous",
      sending: "Envoi…",
      error: "La demande n’a pas pu être envoyée. Réessayez dans un instant, ou écrivez à l’atelier.",
      success: { title: "Demande reçue", text: "Merci. L’atelier vous confirme le rendez-vous par e-mail ou par téléphone, en général sous un jour ouvrable." },
      simulation: "Démonstration : aucune donnée n’a été transmise ni conservée.",
      errors: {
        required: "Ce champ est obligatoire.",
        piece: "Choisissez une pièce.",
        occasion: "Choisissez une occasion.",
        eventDate: "Indiquez une date valide, postérieure au rendez-vous.",
        language: "Choisissez une langue.",
        invalidDate: "Cette date n’est pas valide.",
        past: "Cette date est passée.",
        tooFar: "Les rendez-vous en ligne sont ouverts sur 90 jours.",
        closed: "L’atelier est fermé ce jour-là.",
        time: "Choisissez une heure proposée.",
        tooSoon: "Ce créneau est trop proche : réservez au moins 24 heures à l’avance.",
        name: "Indiquez votre nom (2 caractères au moins).",
        phone: "Indiquez un numéro valide (luxembourgeois ou au format +indicatif).",
        email: "Indiquez une adresse e-mail valide.",
        consent: "Votre accord est nécessaire pour envoyer la demande.",
      } satisfies Record<ErrorCode, string>,
    },
  },

  contact: {
    seo: {
      title: "Contact et accès — Atelier Pétrusse, Luxembourg-Grund",
      description: "Adresse, horaires et accès de l’Atelier Pétrusse, tailleur sur mesure dans le quartier du Grund à Luxembourg  : ascenseur du Grund, bus, parkings.",
    } satisfies Seo,
    h1: "Contact et accès",
    intro: "L’atelier se trouve dans le Grund, la ville basse de Luxembourg, au bord de l’Alzette. Adresse et numéro fictifs : c’est une démonstration.",
    accessTitle: "Venir à l’atelier",
    access: [
      { label: "À pied", text: "Depuis la ville haute, par l’ascenseur public du Grund ou les escaliers du Bock (exemple de situation, à vérifier)." },
      { label: "Bus", text: "Plusieurs lignes desservent la vallée ; les transports publics sont gratuits au Luxembourg." },
      { label: "Voiture", text: "Parkings publics à proximité (à vérifier) ; l’atelier n’a pas de stationnement privé." },
      { label: "Accès", text: "Atelier de plain-pied (à confirmer)." },
    ],
    imageAlt: "Vestes en cours de confection sur des bustes d’atelier",
  },

  legal: {
    seo: {
      title: "Mentions légales — Atelier Pétrusse, tailleur Luxembourg",
      description: "Mentions légales de l’Atelier Pétrusse (fictif) à Luxembourg : éditeur, numéro RCS, TVA, autorisation d’établissement et hébergement. Base à faire valider.",
    },
    h1: "Mentions légales",
    intro: "Informations légales du site. Document de démonstration : base à faire valider par un juriste avant tout usage réel.",
    updated: "Dernière mise à jour : 14 octobre 2026",
    sections: [
      { title: "Éditeur du site", paragraphs: ["Atelier Pétrusse SARL (société fictive), Rue de la Démo 12, L-0000 Luxembourg-Grund, Grand-Duché de Luxembourg.", "Registre de commerce et des sociétés (RCS) : B 000000 (fictif). Numéro de TVA : LU00000000 (fictif). Autorisation d’établissement : 00000000/0 (fictive). Formats à vérifier."] },
      { title: "Contact", paragraphs: ["E-mail : atelier@votredomaine.lu. Le numéro de téléphone affiché sur le site est fictif et incomplet."] },
      { title: "Hébergement", paragraphs: ["Vercel Inc., San Francisco (États-Unis) — à confirmer lors de la mise en ligne."] },
      { title: "Nature du site", paragraphs: ["Ce site est une démonstration. L’atelier, les prix, les horaires et les coordonnées sont fictifs ; les photographies sont libres de droits, indiquées dans les crédits, et ne montrent ni l’atelier ni ses clients."] },
      { title: "Propriété intellectuelle", paragraphs: ["Les textes, la mise en page et les éléments graphiques sont protégés. Toute reproduction sans accord écrit est interdite, sauf exceptions prévues par la loi."] },
    ],
  } satisfies LegalPage,

  privacy: {
    seo: {
      title: "Confidentialité (RGPD) — Atelier Pétrusse, Luxembourg",
      description: "Confidentialité à l’Atelier Pétrusse (RGPD) : données demandées pour un rendez-vous, finalité, durée de conservation, destinataires et droits auprès de la CNPD.",
    },
    h1: "Politique de confidentialité",
    intro: "Comment sont traitées vos données personnelles (règlement général sur la protection des données, RGPD). Document de démonstration : base à faire valider par un juriste.",
    updated: "Dernière mise à jour : 14 octobre 2026",
    sections: [
      { title: "Responsable du traitement", paragraphs: ["Atelier Pétrusse SARL (société fictive), Rue de la Démo 12, L-0000 Luxembourg-Grund. Contact : atelier@votredomaine.lu."] },
      { title: "Données demandées", paragraphs: ["Pour une demande de rendez-vous : nom, téléphone, e-mail, pièce envisagée, occasion et date de l’événement si vous les indiquez, langue, date et heure souhaitées.", "Vos mesures sont prises à l’atelier et conservées avec votre patron, jamais sur le site."] },
      { title: "Finalité et durée", paragraphs: ["Ces données servent uniquement à organiser votre rendez-vous. Durée de conservation proposée : 3 mois après la date du rendez-vous (à valider)."] },
      { title: "Destinataires", paragraphs: ["L’hébergeur du site et le service d’envoi d’e-mails peuvent traiter ces données pour le compte de l’atelier. Certains se trouvent hors de l’Union européenne (par exemple aux États-Unis) : le transfert se fait avec des garanties appropriées (à compléter avec les fournisseurs retenus)."] },
      { title: "Cookies et mesure d’audience", paragraphs: ["Ce site n’utilise aucun cookie non essentiel et aucune mesure d’audience. Les polices sont hébergées par le site lui-même."] },
      { title: "Vos droits", paragraphs: ["Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement en écrivant à l’adresse ci-dessus. Vous pouvez aussi introduire une réclamation auprès de la Commission nationale pour la protection des données (CNPD)."] },
    ],
  } satisfies LegalPage,

  /** FAQ générale (accueil et savoir-faire) : aussi publiée en JSON-LD FAQPage. */
  faq: [
    { question: "Combien de temps faut-il pour un costume ?", answer: "Six à huit semaines en général (exemple), avec deux essayages. Pour un mariage, prévoyez environ quatre mois." },
    { question: "Combien coûte un costume sur mesure ?", answer: "À partir de 2 400 € dans cet exemple, selon l’étoffe et les finitions. Le devis exact vous est remis au premier rendez-vous, sans engagement." },
    { question: "Puis-je apporter ma propre étoffe ?", answer: "Oui. Nous vérifions ensemble qu’elle convient à la pièce et qu’il y en a assez." },
    { question: "Parlez-vous allemand et anglais ?", answer: "Oui. Vous choisissez la langue du rendez-vous en le réservant." },
    { question: "Faites-vous des pièces pour femmes ?", answer: "Oui : tailleurs, vestes, pantalons et manteaux, sur un patron dessiné pour votre silhouette." },
    { question: "Retouchez-vous des vêtements achetés ailleurs ?", answer: "Oui, s’ils s’y prêtent. Nous épinglons sur vous et vous remettons un devis avant tout travail." },
  ] satisfies Faq[],

  notFound: { seo: { title: "Page introuvable — Atelier Pétrusse", description: "Cette page n’existe pas ou a été déplacée." } satisfies Seo, title: "Page introuvable", text: "Cette page n’existe pas ou a été déplacée.", back: "Retour à l’accueil" },
};

export type Content = typeof fr;
