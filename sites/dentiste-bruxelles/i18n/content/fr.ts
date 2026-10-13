/**
 * Contenu FRANÇAIS (langue de référence). Le type `Content` est déduit de ce fichier : nl.ts et en.ts doivent avoir
 * exactement la même forme, sinon TypeScript refuse de compiler (aucune traduction oubliée).
 * Les données neutres (noms propres, numéros, couleurs, images, horaires) restent dans site.config.ts.
 *
 * Ton : INFORMATION OBJECTIVE (cadre belge de la publicité des soins de santé, PLAN_DEMO4 § 1.2) — aucun superlatif,
 * aucune comparaison, aucune promotion, aucun « gratuit », aucun avis de patient, aucune promesse de résultat.
 */
import type { AppointmentReason, TreatmentId, galleryKeys } from "@/sites/dentiste-bruxelles/site.config";
import type { ErrorCode } from "@/sites/dentiste-bruxelles/lib/appointment";
import type { Faq, Seo, TextSection } from "@/sites/dentiste-bruxelles/lib/types";

type GalleryKey = (typeof galleryKeys)[number];
type TreatmentText = {
  slug: string;
  name: string;
  summary: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  how: string[];
  good: string[];
  faq: Faq[];
};
type LegalPage = { seo: Seo; h1: string; intro: string; updated: string; sections: TextSection[] };

export const fr = {
  tagline: "Cabinet dentaire à Etterbeek",
  demoBanner: { text: "Site de démonstration — cabinet, équipe, horaires et coordonnées fictifs.", linkLabel: "Vous voulez le même ?" },

  /** Libellés de navigation, par page (clés = i18n/routes.ts). */
  nav: {
    home: "Accueil",
    treatments: "Soins",
    visit: "Première visite",
    emergency: "Urgences",
    fees: "Honoraires",
    practice: "Le cabinet",
    appointment: "Rendez-vous",
    contact: "Contact et accès",
    legal: "Mentions légales",
    privacy: "Confidentialité",
  },
  ctas: { appointment: "Prendre rendez-vous", appointmentShort: "Rendez-vous", emergency: "Urgence dentaire", emergencyShort: "Urgence", call: "Appeler" },

  ui: {
    skipLink: "Aller au contenu",
    logoAria: "Émail, cabinet dentaire — retour à l’accueil",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    breadcrumb: "Fil d’Ariane",
    languageLabel: "Langue du site",
    mobileBar: "Actions rapides",
    motion: { pause: "Mettre les animations en pause", play: "Relancer les animations", pauseShort: "Pause", playShort: "Reprendre" },
    contact: { title: "Contact", phone: "Téléphone", email: "E-mail", address: "Adresse", hours: "Horaires" },
    fictionalPhone: {
      title: "Numéro fictif",
      text: "Ce site est une démonstration : le numéro du cabinet est volontairement incomplet afin de n’appartenir à personne. Sur le site d’un vrai cabinet, ce bouton lance l’appel.",
    },
    example: "exemple",
    illustration: "Photo d’illustration",
    readMore: "En savoir plus",
    minutes: "≈ {n} min",
    sessions: { one: "1 séance", range: "{min} à {max} séances" },
    days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    hours: { closed: "Fermé", range: " – ", and: " et ", lowercase: true, note: "Horaires d’exemple" },
    garde: { label: "Soir et week-end : garde dentaire bruxelloise", source: "Numéro publié par la Ville de Bruxelles — à vérifier avant mise en ligne" },
  },

  footer: {
    about: "Cabinet dentaire de quartier à Etterbeek. Consultations en français, en néerlandais et en anglais.",
    badge: "Cabinet fictif — site de démonstration",
    columns: { care: "Soins", practice: "Le cabinet", info: "Informations" },
    ids: "BCE {bce} · TVA {vat} · INAMI {inami} (numéros fictifs)",
    credits: "Photos d’illustration : Unsplash",
    bottom: "Émail — site de démonstration.",
  },

  home: {
    seo: {
      title: "Dentiste à Etterbeek — cabinet dentaire Émail, Bruxelles",
      description: "Cabinet dentaire Émail à Etterbeek : contrôles, soins, enfants, gencives et prothèses. Consultations en français, néerlandais et anglais. Rendez-vous en ligne.",
    } satisfies Seo,
    hero: {
      place: "Etterbeek",
      pill: "Cabinet dentaire · FR · NL · EN",
      lines: ["Respirez.", "On s’occupe", "du reste."],
      lead: "Un cabinet pensé pour celles et ceux qui redoutent le dentiste : chaque geste expliqué avant d’être fait, du temps, et le droit de faire une pause.",
      trust: ["Français, Nederlands, English", "Dentistes conventionnés (exemple)", "Rendez-vous en ligne"],
      slot: { label: "Prochain créneau en ligne", fallback: "Du lundi au samedi" },
      hand: { title: "Une main levée,", text: "et on fait une pause. C’est convenu dès le début." },
    },
    marquee: ["On explique avant d’agir", "On prend le temps", "Une main levée suffit", "Français · Nederlands · English", "Un plan écrit avant tout soin important"],
    commitments: { kicker: "Peur du dentiste ?", title: "Trois engagements, pour venir", highlight: "plus sereinement.", text: "Dites-le en prenant rendez-vous : la consultation est organisée en conséquence, sans avoir à vous justifier." },
    gallery: {
      kicker: "Le cabinet",
      title: "Un lieu clair et calme,",
      highlight: "à la lumière du jour.",
      text: "Peu d’attente, des rendez-vous espacés, une tasse de thé si vous arrivez en avance. Photos d’illustration : ce n’est pas le cabinet réel.",
      items: {
        room: { alt: "Salle de soins lumineuse avec un fauteuil dentaire blanc", caption: "Salle de soins" },
        waiting: { alt: "Salle d’attente aux murs bleu pâle, deux chaises et une plante", caption: "Salle d’attente" },
        tea: { alt: "Tasse blanche près d’une fenêtre et d’un petit bouquet violet", caption: "" },
        mirror: { alt: "Miroir dentaire au premier plan, fauteuil flou à l’arrière", caption: "Instruments stérilisés" },
      } satisfies Record<GalleryKey, { alt: string; caption: string }>,
    },
    visit: { kicker: "Première visite", title: "Ce qui va se passer,", highlight: "étape par étape.", text: "Savoir à l’avance enlève une bonne part de l’appréhension. Voici une première visite type, d’environ 30 minutes.", link: "Tout savoir sur la première visite" },
    treatments: { kicker: "Les soins", title: "Cinq soins courants,", highlight: "toujours expliqués.", text: "Durée indicative, nombre de séances et coût estimé vous sont donnés avant de commencer.", link: "Voir tous les soins" },
    breathe: {
      kicker: "Avant votre rendez-vous",
      title: "Une minute pour respirer.",
      text: "Un exercice simple, à faire dans la salle d’attente ou chez vous : inspirez quand le cercle grandit, expirez quand il se resserre.",
      start: "Commencer l’exercice",
      stop: "Arrêter",
      ready: "Prêt ?",
      meta: "6 respirations · 1 minute",
      inhale: "Inspirez…",
      exhale: "Expirez…",
      progress: "Respiration {n} sur 6",
      done: "C’est terminé.",
      stopped: "Exercice arrêté.",
      reduced: "Inspirez lentement pendant 5 secondes, puis expirez pendant 5 secondes. Répétez six fois.",
    },
    access: { kicker: "Accès", title: "À Etterbeek,", highlight: "près du Cinquantenaire.", imageAlt: "Arcade du Cinquantenaire à Bruxelles au coucher du soleil", credit: "Photo : arcade du Cinquantenaire (lieu réel), Alex Vasey / Unsplash", link: "Plan d’accès et transports" },
    faq: { kicker: "Questions", title: "Ce qu’on nous demande", highlight: "souvent." },
    final: { title: "Prêt", highlight: "quand vous l’êtes.", text: "Réservation en ligne en deux minutes, en français, en néerlandais ou en anglais." },
  },

  /** Les trois engagements (accueil et page « Première visite »). */
  commitments: [
    { title: "On explique avant d’agir", text: "Chaque geste est annoncé. Vous voyez ce que voit le dentiste, à l’écran ou au miroir." },
    { title: "Une main levée, on s’arrête", text: "Un signal convenu au départ, et une pause dès que vous en avez besoin." },
    { title: "Du temps en plus", text: "Des rendez-vous plus longs si vous le souhaitez, pour avancer à votre rythme." },
  ],

  /** Les cinq étapes d'une première visite (accueil et page « Première visite » ; photos dans site.config.ts). */
  visitSteps: [
    { time: "2 min", title: "On vous accueille", text: "Dans votre langue : français, néerlandais ou anglais. Si vous êtes en avance, il y a du thé.", imageAlt: "Tasse de thé près d’une fenêtre" },
    { time: "5 min", title: "Quelques questions, au calme", text: "Vos antécédents, vos médicaments, vos craintes éventuelles. On convient du signal pour faire une pause.", imageAlt: "Salle d’attente calme aux murs bleu pâle" },
    { time: "10 min", title: "L’examen, commenté", text: "Le dentiste regarde et vous dit ce qu’il voit, au fur et à mesure. Rien n’est fait sans être annoncé.", imageAlt: "Miroir dentaire" },
    { time: "10 min", title: "Le plan, expliqué et écrit", text: "Les soins proposés, les options, le nombre de séances et le coût estimé, remis par écrit. Vous décidez ensuite.", imageAlt: "Modèle de dent en coupe tenu par des mains gantées" },
    { time: "3 min", title: "La suite, sans pression", text: "Un prochain rendez-vous si vous le souhaitez, ou plus tard en ligne. Un rappel la veille, si vous voulez.", imageAlt: "Théière et tasses sur une table blanche" },
  ],

  treatments: {
    seo: { title: "Soins dentaires à Etterbeek — contrôles, enfants, gencives", description: "Les soins du cabinet Émail à Etterbeek : contrôle et détartrage, caries, dentisterie pour enfants, gencives, couronnes et prothèses. Durées et séances données." } satisfies Seo,
    h1: "Les soins du cabinet",
    intro: "Pour chaque soin : ce qui se passe, combien de temps ça dure, combien de séances prévoir. Le plan de traitement et son coût estimé vous sont remis par écrit avant tout soin important.",
    labels: { duration: "Durée indicative", sessions: "Séances", how: "Comment ça se passe", good: "Bon à savoir", faq: "Questions fréquentes", others: "Les autres soins", ctaTitle: "Une question sur ce soin ?", ctaText: "Prenez rendez-vous pour en parler : la première consultation sert d’abord à comprendre et à expliquer." },
    items: {
      checkup: {
        slug: "controle-detartrage",
        name: "Contrôle et détartrage",
        summary: "L’examen de base, une à deux fois par an, avec le nettoyage du tartre.",
        imageAlt: "Miroir dentaire au premier plan",
        seoTitle: "Contrôle dentaire et détartrage à Etterbeek — Émail",
        seoDescription: "Contrôle dentaire et détartrage au cabinet Émail à Etterbeek : examen complet, nettoyage du tartre, conseils d’hygiène. Environ 30 minutes, expliqué pas à pas.",
        intro: [
          "Le contrôle permet de repérer tôt une carie, un problème de gencive ou une dent fragilisée, avant qu’ils ne fassent mal.",
          "Le détartrage retire le tartre, que la brosse à dents ne peut pas enlever. Il se fait le plus souvent pendant la même séance.",
        ],
        how: ["Quelques questions sur votre santé et vos habitudes", "Examen des dents et des gencives, commenté au fur et à mesure", "Détartrage aux ultrasons, avec des pauses si vous le souhaitez", "Conseils d’hygiène adaptés et prochain contrôle"],
        good: ["Un contrôle par an est un rythme courant ; votre dentiste vous dira si un autre rythme est utile.", "Le détartrage peut être un peu sensible : dites-le, on adapte."],
        faq: [
          { question: "Le détartrage fait-il mal ?", answer: "Il peut être un peu sensible, surtout si les gencives sont irritées. On vous prévient avant de commencer et on fait une pause dès que vous levez la main." },
          { question: "Faut-il une radiographie à chaque contrôle ?", answer: "Non. Une radiographie n’est faite que si l’examen le justifie, et on vous explique pourquoi avant de la faire." },
        ],
      },
      decay: {
        slug: "caries-soins",
        name: "Caries et soins",
        summary: "Soigner tôt pour garder la dent : obturation, reconstitution, dévitalisation si nécessaire.",
        imageAlt: "Modèle de dent en coupe montrant une carie",
        seoTitle: "Soins des caries à Etterbeek — cabinet dentaire Émail",
        seoDescription: "Soins des caries au cabinet Émail à Etterbeek : obturation, reconstitution et, si nécessaire, traitement de racine. Chaque étape expliquée, anesthésie locale.",
        intro: [
          "Une carie détruit peu à peu la dent. Soignée tôt, elle demande une petite obturation ; plus tard, le soin est plus long.",
          "Si la carie a atteint le nerf, un traitement de racine (dévitalisation) peut être nécessaire pour garder la dent.",
        ],
        how: ["Explication de ce qui est vu, à l’écran ou au miroir", "Anesthésie locale si nécessaire, annoncée avant", "Retrait de la partie abîmée et obturation", "Contrôle de l’occlusion et conseils"],
        good: ["Une obturation se fait en général en une séance.", "Un traitement de racine demande souvent deux ou trois séances."],
        faq: [
          { question: "Vais-je sentir quelque chose ?", answer: "Avec l’anesthésie locale, le soin ne devrait pas être douloureux. Si vous sentez quelque chose, levez la main : on s’arrête." },
          { question: "Combien de temps dure une obturation ?", answer: "Le plus souvent entre 30 et 45 minutes, selon la taille et l’emplacement de la carie." },
        ],
      },
      children: {
        slug: "dentiste-enfants",
        name: "Enfants",
        summary: "Une première visite vers 2–3 ans, pour découvrir le fauteuil sans soin.",
        imageAlt: "Brosses à dents pastel dans un verre, billes de couleur",
        seoTitle: "Dentiste pour enfants à Etterbeek — première visite douce",
        seoDescription: "Dentiste pour enfants au cabinet Émail à Etterbeek : première visite de découverte vers 2–3 ans, contrôles, conseils de brossage et soins expliqués aux enfants.",
        intro: [
          "Une première visite vers 2 ou 3 ans permet à l’enfant de découvrir le cabinet sans soin : s’asseoir dans le fauteuil, voir les instruments, ouvrir la bouche.",
          "Ensuite, un contrôle par an permet de suivre l’arrivée des dents et de repérer tôt une carie.",
        ],
        how: ["Visite de découverte : le fauteuil, la lumière, le miroir", "Examen court, expliqué avec des mots d’enfant", "Conseils de brossage pour l’enfant et les parents", "Soin seulement si nécessaire, et si l’enfant est prêt"],
        good: ["Un parent reste avec l’enfant pendant toute la consultation.", "Les rendez-vous du mercredi après-midi sont souvent demandés : réservez tôt."],
        faq: [
          { question: "Faut-il attendre que toutes les dents de lait soient là ?", answer: "Non. Une première visite vers 2 ou 3 ans suffit, plus tôt si vous remarquez une tache, une douleur ou une dent abîmée." },
          { question: "Et si mon enfant refuse d’ouvrir la bouche ?", answer: "Ce n’est pas grave. La première visite sert justement à faire connaissance ; on réessaie la fois suivante." },
        ],
      },
      gums: {
        slug: "gencives-parodontologie",
        name: "Gencives",
        summary: "Saignements, déchaussement : bilan et traitement parodontal, conseils d’hygiène.",
        imageAlt: "Main tenant une brosse à dents violette",
        seoTitle: "Soins des gencives (parodontologie) à Etterbeek — Émail",
        seoDescription: "Gencives qui saignent, dents qui bougent : bilan parodontal et traitement des gencives au cabinet Émail à Etterbeek, en plusieurs séances expliquées à l’avance.",
        intro: [
          "Des gencives qui saignent au brossage sont souvent le premier signe d’une inflammation. Sans traitement, elle peut faire reculer la gencive et l’os qui tient les dents.",
          "Le bilan parodontal mesure l’état des gencives ; le traitement nettoie en profondeur, en une ou plusieurs séances.",
        ],
        how: ["Bilan : mesure des poches autour des dents", "Explication des résultats et du plan de traitement", "Nettoyage en profondeur, sous anesthésie locale si nécessaire", "Suivi régulier et conseils d’hygiène"],
        good: ["Le tabac et certaines maladies générales favorisent les problèmes de gencives : parlez-en.", "Le suivi après traitement compte autant que le traitement lui-même."],
        faq: [
          { question: "Mes gencives saignent : dois-je arrêter de les brosser ?", answer: "Non. Continuez à brosser doucement et prenez rendez-vous : le saignement est un signal à faire examiner." },
          { question: "Combien de séances faut-il ?", answer: "Cela dépend du bilan : d’une à quatre séances le plus souvent. Le nombre vous est donné avant de commencer." },
        ],
      },
      crowns: {
        slug: "couronnes-protheses",
        name: "Couronnes et prothèses",
        summary: "Protéger ou remplacer une dent abîmée, avec un devis détaillé remis avant.",
        imageAlt: "Modèle de dents avec un implant",
        seoTitle: "Couronnes et prothèses dentaires à Etterbeek — Émail",
        seoDescription: "Couronnes, bridges et prothèses au cabinet Émail à Etterbeek : options expliquées, devis écrit avant de commencer, en deux à quatre séances en général.",
        intro: [
          "Une couronne protège une dent très abîmée ou dévitalisée. Un bridge ou une prothèse remplace une ou plusieurs dents absentes.",
          "Plusieurs solutions sont souvent possibles : elles vous sont présentées avec leurs avantages, leurs limites et leur coût, par écrit.",
        ],
        how: ["Examen et, si nécessaire, radiographie", "Présentation des options et devis écrit", "Préparation de la dent et empreinte", "Pose et réglages, puis contrôle"],
        good: ["Entre l’empreinte et la pose, une couronne provisoire protège la dent.", "Vous pouvez prendre le temps de réfléchir après avoir reçu le devis."],
        faq: [
          { question: "Combien de temps dure une couronne ?", answer: "Bien entretenue, une couronne dure de nombreuses années. Le contrôle annuel permet de la surveiller." },
          { question: "Le devis est-il obligatoire ?", answer: "Un plan de traitement et une estimation écrite vous sont remis avant tout soin de ce type, pour que vous décidiez en connaissance de cause." },
        ],
      },
    } satisfies Record<TreatmentId, TreatmentText>,
  },

  /** Carte « urgences » de la grille des soins. */
  emergencyCard: { title: "Urgences", text: "En journée : des plages réservées chaque jour. Soir et week-end : garde dentaire bruxelloise.", link: "Que faire en attendant" },

  emergency: {
    seo: { title: "Urgence dentaire à Bruxelles — que faire, qui appeler ?", description: "Dent cassée, dent expulsée, douleur ou abcès : que faire tout de suite, quand appeler le cabinet Émail à Etterbeek, la garde dentaire bruxelloise ou le 112." } satisfies Seo,
    h1: "Urgence dentaire : que faire ?",
    intro: "Des conseils généraux pour les situations courantes, et qui appeler selon l’heure. Ils ne remplacent pas l’avis d’un professionnel.",
    whoTitle: "Qui appeler ?",
    who: [
      { title: "En journée", text: "Appelez le cabinet : des plages sont réservées chaque jour aux urgences." },
      { title: "Soir, week-end et jours fériés", text: "Appelez la garde dentaire bruxelloise, qui vous indique le dentiste de garde." },
      { title: "Urgence vitale", text: "Gonflement qui gêne la respiration ou la déglutition, traumatisme important, forte fièvre : appelez le 112." },
    ],
    situationsTitle: "Les situations courantes",
    situations: [
      { title: "Dent cassée ou fêlée", steps: ["Rincez la bouche à l’eau tiède.", "Gardez le morceau de dent, si vous l’avez, dans un peu de lait.", "Appliquez du froid à l’extérieur de la joue en cas de gonflement.", "Prenez rendez-vous rapidement."] },
      { title: "Dent expulsée après un choc", steps: ["Reprenez la dent par la couronne, sans toucher la racine.", "Ne la frottez pas ; rincez-la brièvement si elle est sale.", "Conservez-la dans du lait, ou dans la bouche contre la joue.", "Consultez immédiatement : chaque minute compte."] },
      { title: "Douleur forte ou abcès", steps: ["Prenez l’antidouleur que vous prenez d’habitude, en respectant la notice.", "Appliquez du froid à l’extérieur de la joue, jamais de chaleur.", "Évitez de mâcher du côté douloureux.", "Prenez rendez-vous ; appelez le 112 si le gonflement gêne la respiration."] },
    ],
    disclaimer: "Informations générales, relues avant toute mise en ligne réelle : elles ne remplacent pas l’avis d’un dentiste ou d’un médecin.",
  },

  visit: {
    seo: { title: "Première visite chez le dentiste à Etterbeek — déroulé", description: "Votre première visite au cabinet Émail à Etterbeek : accueil, questions, examen commenté, plan écrit. Environ 30 minutes, avec des pauses à tout moment." } satisfies Seo,
    h1: "Votre première visite",
    intro: "Savoir ce qui va se passer aide à venir plus serein. Voici le déroulé d’une première consultation, d’environ 30 minutes.",
    stepsTitle: "Étape par étape",
    commitmentsTitle: "Nos engagements",
    bringTitle: "Ce qu’il faut apporter",
    bring: ["Votre carte d’identité électronique (eID) ou un document équivalent", "La liste de vos médicaments", "Vos radiographies récentes, si vous en avez", "Vos questions, notées à l’avance si cela vous aide"],
    calmTitle: "Vous redoutez les soins ?",
    calmText: "Cochez « Je souhaite un rendez-vous plus long et plus calme » en réservant. La première consultation peut être une simple discussion, sans soin.",
  },

  fees: {
    seo: { title: "Honoraires et remboursement — cabinet dentaire Émail", description: "Comment sont fixés les honoraires au cabinet Émail à Etterbeek : conventionnement, part remboursée par la mutualité, plan de traitement écrit, paiement." } satisfies Seo,
    h1: "Honoraires et remboursement",
    intro: "Une page d’information, pour savoir à quoi vous attendre. Les montants exacts dépendent des soins : ils vous sont donnés avant de commencer.",
    sections: [
      { title: "Conventionnement", paragraphs: ["Les dentistes du cabinet sont conventionnés (exemple) : ils appliquent les tarifs prévus par l’accord entre les dentistes et les mutualités.", "Le statut de chaque dentiste peut être vérifié sur le site de l’INAMI."] },
      { title: "Ce que vous payez", paragraphs: ["Vous réglez la consultation au cabinet. Votre mutualité rembourse ensuite une partie des soins prévus par la nomenclature de l’INAMI ; la part qui reste à votre charge s’appelle le ticket modérateur.", "Certains soins, comme une partie des prothèses, sont peu ou pas remboursés : vous le savez avant de commencer."] },
      { title: "Avant un soin important", paragraphs: ["Un plan de traitement et une estimation écrite vous sont remis avant tout soin important. Vous pouvez prendre le temps de réfléchir et poser vos questions."] },
      { title: "Moyens de paiement", paragraphs: ["Bancontact, carte bancaire ou virement (exemple)."] },
    ] satisfies TextSection[],
    note: "Page d’information de démonstration, à faire valider (règles belges de la publicité des soins de santé, point C4).",
  },

  practice: {
    seo: { title: "Le cabinet dentaire Émail à Etterbeek — équipe et lieu", description: "Le cabinet Émail à Etterbeek : une équipe de dentistes qui parle français, néerlandais et anglais, des rendez-vous espacés et un lieu calme. Équipe fictive." } satisfies Seo,
    h1: "Le cabinet",
    intro: "Un cabinet de quartier à Etterbeek, organisé pour prendre le temps : des rendez-vous espacés, des explications avant chaque geste, et trois langues parlées.",
    teamTitle: "L’équipe",
    teamIntro: "Équipe fictive, présentée sans photo : sur le site d’un vrai cabinet, chaque praticien indique son nom, son titre professionnel et son numéro INAMI.",
    team: [
      { role: "Dentiste généraliste", langs: "FR · EN", days: "Lundi, mardi, jeudi" },
      { role: "Dentiste généraliste", langs: "NL · FR", days: "Mercredi, vendredi, samedi" },
      { role: "Dentiste pour enfants", langs: "FR · NL · EN", days: "Mardi et mercredi après-midi" },
      { role: "Dentiste parodontologue", langs: "FR · EN", days: "Lundi" },
      { role: "Assistante dentaire et accueil", langs: "FR · NL · EN", days: "Du lundi au samedi" },
    ],
    placeTitle: "Le lieu",
    placeText: "Une maison bruxelloise rénovée, à la lumière du jour : deux salles de soins, une salle d’attente calme, un accès de plain-pied (à confirmer).",
  },

  appointment: {
    seo: { title: "Prendre rendez-vous chez le dentiste à Etterbeek — Émail", description: "Rendez-vous en ligne au cabinet dentaire Émail à Etterbeek : choisissez le motif, la langue, le jour et l’heure. Confirmation sous un jour ouvrable." } satisfies Seo,
    h1: "Prendre rendez-vous",
    intro: "Choisissez le motif, la langue de la consultation, le jour et l’heure. Le cabinet confirme votre rendez-vous par e-mail ou par téléphone.",
    aside: {
      title: "Bon à savoir",
      items: ["Pour une douleur aujourd’hui, choisissez le motif « Urgence » : des plages sont réservées chaque jour.", "Pour annuler, prévenez au moins 24 heures à l’avance (exemple).", "Aucune information médicale n’est demandée ici : vous en parlerez avec le dentiste."],
    },
    form: {
      sections: { what: "Votre rendez-vous", when: "Le jour et l’heure", who: "Vos coordonnées" },
      reason: "Motif",
      reasons: { checkup: "Contrôle ou détartrage", care: "Soin (carie, couronne…)", child: "Consultation pour un enfant", emergency: "Urgence (douleur, dent cassée)", other: "Autre" } satisfies Record<AppointmentReason, string>,
      language: "Langue de la consultation",
      languages: { fr: "Français", nl: "Néerlandais", en: "Anglais" },
      firstVisit: "Première visite au cabinet ?",
      yes: "Oui",
      no: "Non",
      calm: "Je souhaite un rendez-vous plus long et plus calme",
      date: "Date",
      time: "Heure",
      chooseDate: "Choisissez d’abord une date",
      noSlot: "Aucun créneau ce jour-là (cabinet fermé). Choisissez une autre date.",
      name: "Nom et prénom",
      phone: "Téléphone",
      phoneHelp: "Format belge, par exemple 0470 12 34 56",
      email: "E-mail",
      consent: "J’accepte que mes données servent uniquement à organiser ce rendez-vous.",
      consentLink: "Politique de confidentialité",
      honeypot: "Ne pas remplir ce champ",
      required: "Champs obligatoires",
      choose: "Choisir…",
      submit: "Demander ce rendez-vous",
      sending: "Envoi…",
      error: "La demande n’a pas pu être envoyée. Réessayez dans un instant, ou appelez le cabinet.",
      success: { title: "Demande reçue", text: "Merci. Le cabinet vous confirme le rendez-vous par e-mail ou par téléphone, en général sous un jour ouvrable." },
      simulation: "Démonstration : aucune donnée n’a été transmise ni conservée.",
      errors: {
        required: "Ce champ est obligatoire.",
        reason: "Choisissez un motif.",
        language: "Choisissez une langue.",
        invalidDate: "Cette date n’est pas valide.",
        past: "Cette date est passée.",
        tooFar: "Les rendez-vous en ligne sont ouverts sur 60 jours.",
        closed: "Le cabinet est fermé ce jour-là.",
        time: "Choisissez une heure proposée.",
        tooSoon: "Ce créneau est trop proche : choisissez au moins deux heures à l’avance, ou appelez.",
        name: "Indiquez votre nom (2 caractères au moins).",
        phone: "Indiquez un numéro belge valide.",
        email: "Indiquez une adresse e-mail valide.",
        consent: "Votre accord est nécessaire pour envoyer la demande.",
      } satisfies Record<ErrorCode, string>,
    },
  },

  contact: {
    seo: { title: "Contact et accès — dentiste Émail, Etterbeek (Bruxelles)", description: "Adresse, horaires et accès du cabinet dentaire Émail à Etterbeek, près du Cinquantenaire : métro, tram, vélo. Garde dentaire le soir et le week-end." } satisfies Seo,
    h1: "Contact et accès",
    intro: "Le cabinet se trouve à Etterbeek, près du parc du Cinquantenaire. Adresse et numéros fictifs : c’est une démonstration.",
    accessTitle: "Venir au cabinet",
    access: [
      { label: "Métro", text: "Station Merode, à quelques minutes à pied (exemple de situation, à vérifier)." },
      { label: "Tram et bus", text: "Plusieurs lignes desservent le quartier (à vérifier sur le site de la STIB)." },
      { label: "Vélo", text: "Arceaux à vélos devant le cabinet (exemple)." },
      { label: "Accès", text: "De plain-pied, sans marche (à confirmer)." },
    ],
    imageAlt: "Rue de Bruxelles avec un tram",
    imageCredit: "Photo d’illustration : rue de Bruxelles, Carl Gruner / Unsplash",
  },

  legal: {
    seo: { title: "Mentions légales — cabinet dentaire Émail, Etterbeek", description: "Mentions légales du cabinet dentaire Émail (fictif) à Etterbeek : éditeur, numéro d’entreprise BCE, TVA, numéro INAMI, hébergement. Base à faire valider." },
    h1: "Mentions légales",
    intro: "Informations légales du site. Document de démonstration : base à faire valider par un juriste avant tout usage réel.",
    updated: "Dernière mise à jour : 12 octobre 2026",
    sections: [
      { title: "Éditeur du site", paragraphs: ["Émail SRL (société fictive), Rue de la Démo 12, 1040 Etterbeek, Belgique.", "Numéro d’entreprise (BCE) : 0000.000.000 (fictif). Numéro de TVA : BE0000.000.000 (fictif)."] },
      { title: "Praticiens", paragraphs: ["Sur le site d’un vrai cabinet : nom, titre professionnel et numéro INAMI de chaque dentiste. Ici : équipe fictive, numéro INAMI 0-00000-00-000 (fictif)."] },
      { title: "Contact", paragraphs: ["E-mail : contact@votredomaine.be. Le numéro de téléphone du cabinet affiché sur le site est fictif et incomplet."] },
      { title: "Hébergement", paragraphs: ["Vercel Inc., San Francisco (États-Unis) — à confirmer lors de la mise en ligne."] },
      { title: "Nature du site", paragraphs: ["Ce site est une démonstration. Le cabinet, l’équipe, les horaires et les coordonnées sont fictifs ; les photographies sont libres de droits, indiquées dans les crédits, et ne montrent pas le cabinet."] },
      { title: "Propriété intellectuelle", paragraphs: ["Les textes, la mise en page et les éléments graphiques sont protégés. Toute reproduction sans accord écrit est interdite, sauf exceptions prévues par la loi."] },
    ],
  } satisfies LegalPage,

  privacy: {
    seo: { title: "Confidentialité (RGPD) — cabinet dentaire Émail, Etterbeek", description: "Confidentialité au cabinet Émail (RGPD) : données demandées pour un rendez-vous, finalité, durée de conservation, destinataires et vos droits (APD)." },
    h1: "Politique de confidentialité",
    intro: "Comment sont traitées vos données personnelles (règlement général sur la protection des données, RGPD). Document de démonstration : base à faire valider par un juriste.",
    updated: "Dernière mise à jour : 12 octobre 2026",
    sections: [
      { title: "Responsable du traitement", paragraphs: ["Émail SRL (société fictive), Rue de la Démo 12, 1040 Etterbeek. Contact : contact@votredomaine.be."] },
      { title: "Données demandées", paragraphs: ["Pour une demande de rendez-vous : nom, téléphone, e-mail, motif choisi dans une liste, langue de consultation, date et heure souhaitées, et si vous le cochez, votre souhait d’un rendez-vous plus calme.", "Aucune information médicale n’est demandée sur le site."] },
      { title: "Finalité et durée", paragraphs: ["Ces données servent uniquement à organiser votre rendez-vous. Durée de conservation proposée : 3 mois après la date du rendez-vous (à valider). Le dossier médical, tenu au cabinet, suit ses propres règles."] },
      { title: "Destinataires", paragraphs: ["L’hébergeur du site et le service d’envoi d’e-mails peuvent traiter ces données pour le compte du cabinet. Certains se trouvent hors de l’Union européenne (par exemple aux États-Unis) : le transfert se fait avec des garanties appropriées (à compléter avec les fournisseurs retenus)."] },
      { title: "Cookies et mesure d’audience", paragraphs: ["Ce site n’utilise aucun cookie non essentiel et aucune mesure d’audience. Les polices sont hébergées par le site lui-même."] },
      { title: "Vos droits", paragraphs: ["Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement en écrivant à l’adresse ci-dessus. Vous pouvez aussi introduire une plainte auprès de l’Autorité de protection des données (APD)."] },
    ],
  } satisfies LegalPage,

  /** FAQ générale (accueil) : aussi publiée en JSON-LD FAQPage. */
  faq: [
    { question: "J’ai très peur du dentiste. Comment ça se passe ?", answer: "Signalez-le en réservant. La première consultation peut être une simple discussion, sans soin. On convient d’un signal pour faire une pause, et chaque geste est annoncé." },
    { question: "Parlez-vous néerlandais et anglais ?", answer: "Oui. Vous choisissez la langue de la consultation en prenant rendez-vous." },
    { question: "Que faire si j’ai mal un dimanche ?", answer: "Appelez la garde dentaire bruxelloise. En cas de gonflement qui gêne la respiration ou de traumatisme important, appelez le 112." },
    { question: "Comment connaître le coût d’un soin ?", answer: "Un plan de traitement et une estimation écrite vous sont remis avant tout soin important. La page « Honoraires » explique le conventionnement et le remboursement." },
    { question: "À quel âge amener mon enfant pour la première fois ?", answer: "Vers 2 ou 3 ans, pour une visite de découverte sans soin. Plus tôt si vous remarquez une tache, une douleur ou une dent abîmée." },
    { question: "Comment annuler un rendez-vous ?", answer: "Prévenez le cabinet au moins 24 heures à l’avance (exemple), par téléphone ou par e-mail : le créneau pourra être proposé à quelqu’un d’autre." },
  ] satisfies Faq[],

  notFound: { seo: { title: "Page introuvable — Émail", description: "Cette page n’existe pas ou a été déplacée." } satisfies Seo, title: "Page introuvable", text: "Cette page n’existe pas ou a été déplacée.", back: "Retour à l’accueil" },
};

export type Content = typeof fr;
