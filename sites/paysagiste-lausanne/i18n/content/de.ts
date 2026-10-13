/** Deutscher Inhalt (Schweizer Rechtschreibung, ohne ß). Gleiche Struktur wie fr.ts (vom Typ `Content` erzwungen). Vor jeder echten Nutzung von einer Muttersprachlerin bzw. einem Muttersprachler zu prüfen. */
import type { Content } from "./fr";

export const de: Content = {
  tagline: "Landschaftsgärtner in Lausanne",
  trade: "Landschaftsgärtner",
  demoBanner: { text: "Demo-Website — Unternehmen, Projekte, Preise und Kontaktdaten sind fiktiv.", linkLabel: "Dasselbe für Sie?" },

  nav: { home: "Startseite", services: "Leistungen", projects: "Referenzen", seasons: "Jahreszeiten", area: "Einsatzgebiet", about: "Das Atelier", quote: "Offerte", contact: "Kontakt", legal: "Impressum", privacy: "Datenschutz" },
  ctas: { call: "Anrufen", quote: "Gratis-Offerte", quoteLong: "Gratis-Offerte anfragen", services: "Unsere Leistungen entdecken" },

  ui: {
    skipLink: "Zum Inhalt springen",
    logoAria: "Atelier Molasse — zurück zur Startseite",
    menu: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schliessen",
    mainNav: "Hauptnavigation",
    breadcrumb: "Brotkrumennavigation",
    languageLabel: "Sprache der Website",
    exampleTag: "Illustratives Beispiel",
    plate: "Tafel",
    mobileBar: "Schnellaktionen",
    vat: { incl: "inkl. MWST", excl: "exkl. MWST" },
    units: { area: "m²", length: "m", day: { one: "Tag", other: "Tage" }, week: { one: "Woche", other: "Wochen" } },
    motion: { pause: "Animation anhalten", play: "Animation fortsetzen" },
    contact: { title: "Kontakt", phone: "Telefon", email: "E-Mail", address: "Adresse" },
    fictionalPhone: {
      title: "Fiktive Nummer",
      text: "Diese Website ist eine Demonstration: Die angezeigte Telefonnummer ist absichtlich unvollständig, damit sie niemandem gehört. Auf der Website eines echten Kunden startet diese Schaltfläche den Anruf.",
    },
  },

  footer: {
    about: "Gartengestaltung, Trockenmauern, Bepflanzung und Unterhalt in Lausanne und den Nachbargemeinden.",
    badge: "Fiktives Unternehmen — Demo-Website",
    linksTitle: "Übersicht",
    columns: { services: "Leistungen", studio: "Das Atelier", info: "Informationen" },
    zone: { title: "Einsatzgebiet", text: "Lausanne und die Nachbargemeinden." },
    bottom: "Atelier Molasse — Demo-Website. Alle Rechte vorbehalten.",
  },

  home: {
    seo: {
      title: "Landschaftsgärtner in Lausanne — Gartenbau und Gartenpflege",
      description: "Atelier Molasse, Landschaftsgärtner in Lausanne: Gartengestaltung, Trockenmauern, einheimische Pflanzen und Unterhalt. Gratis Besichtigung und Offerte.",
    },
    hero: {
      eyebrow: "Landschaftsgärtner in Lausanne",
      title: "Gärten, die dem Hang standhalten.",
      highlight: "dem Hang standhalten",
      subtitle: "Gestaltung, Trockenmauern, Bepflanzung und Unterhalt: Wir gestalten die Terrassen von Lausanne und den Nachbargemeinden mit Pflanzen, die zum See und zur Bise passen.",
      primaryCta: "Gratis-Offerte anfragen",
      secondaryCta: "Unsere Leistungen entdecken",
      reassurance: "Gratis Besichtigung und Offerte · Lausanne und Umgebung · Einheimische Pflanzen",
      imageAlt: "Rebterrassen im Lavaux am Genfersee, mit schneebedeckten Alpen in der Ferne",
      specimen: { caption: "Tafel Nr. 1", latin: "Salvia pratensis", common: "Wiesen-Salbei", details: [{ label: "Standort", value: "Sonne" }, { label: "Blütezeit", value: "Mai → August" }] },
      badge: "Gestaltung · Unterhalt · Trockenmauern · ",
    },
    proof: ["Gratis Besichtigung und Offerte", "Lausanne und Nachbargemeinden", "Einheimische Pflanzen", "Betreuung nach der Ausführung"],
    servicesSection: { title: "Die Tafeln des Ateliers", subtitle: "Sechs Arten, die Erde zu bearbeiten: von der ersten Skizze bis zum Unterhalt übers Jahr.", linkLabel: "Alle Leistungen" },
    kickers: { services: "Leistungen", seasons: "Der Garten im Lauf des Jahres", projects: "Referenzen", faq: "Fragen" },
    seasons: {
      title: "Jede Jahreszeit hat ihre Arbeit",
      subtitle: "Der Gartenkalender für Lausanne in Kürze.",
      tablistLabel: "Jahreszeiten",
      cta: "Meinen Unterhalt planen",
      items: {
        spring: { imageAlt: "Junge Setzlinge in Reihen in einem frisch vorbereiteten Beet", name: "Frühling", period: "März → Mai", intro: "Alles startet neu: Wir pflanzen, säen und wecken den Rasen auf.", tasks: ["Stauden und Sträucher pflanzen", "Rasen säen und nachsäen", "Beete mulchen"] },
        summer: { imageAlt: "Eine Giesskanne giesst Wasser über ein Beet junger Pflanzen", name: "Sommer", period: "Juni → August", intro: "Der Garten ist in vollem Leben: Wir giessen gerade genug und lassen ihn atmen.", tasks: ["Massvolle Bewässerung und Tröpfchenbewässerung", "Leichter Heckenschnitt ausserhalb der Brutzeit", "Mähen und sanftes Jäten"] },
        autumn: { imageAlt: "Eine Schubkarre voller Laub vor einer Hecke", name: "Herbst", period: "September → November", intro: "Die beste Pflanzzeit: Der Boden ist noch warm und der Regen kehrt zurück.", tasks: ["Bäume und Sträucher pflanzen", "Laub sammeln und kompostieren", "Stauden teilen"] },
        winter: { imageAlt: "Hände in Handschuhen schneiden kahle Zweige mit der Gartenschere", name: "Winter", period: "Dezember → Februar", intro: "Wir bauen: Mauern, Treppen und Wege, solange der Garten schläft.", tasks: ["Trockenmauern und Gartenmaurerarbeiten", "Obstbaumschnitt", "Planung des Frühlingsprojekts"] },
      },
    },
    projects: { title: "Referenzen, vom See bis in die Höhe", subtitle: "Vier typische Projekte, als illustrative Beispiele gezeigt.", linkLabel: "Alle Referenzen" },
    faqSection: { title: "Häufige Fragen", subtitle: "Das Wichtigste vor der Kontaktaufnahme." },
    finalCta: { title: "Sprechen wir über Ihren Hang.", text: "Beschreiben Sie uns Ihren Garten: Wir melden uns mit einem Vorschlag und einer Gratis-Offerte.", primaryCta: "Gratis-Offerte anfragen", secondaryCta: "Anrufen" },
  },

  faq: [
    { question: "Sind Besichtigung und Offerte gratis?", answer: "Ja, in unserem Einsatzgebiet. Wir schauen uns den Garten an und senden Ihnen dann einen detaillierten Vorschlag." },
    { question: "Wann ist die beste Pflanzzeit?", answer: "Der Herbst eignet sich für die meisten Bäume und Sträucher: Der Boden ist noch warm und der Regen kehrt zurück. Der Frühling ist die richtige Zeit für Stauden und Aussaaten." },
    { question: "Arbeiten Sie an Hanglagen?", answer: "Das ist unser Alltag in Lausanne: Terrassen, Stützmauern, Treppen, Entwässerung und schwierige Zufahrten gehören zu unseren Baustellen." },
    { question: "Bieten Sie Unterhalt übers ganze Jahr an?", answer: "Ja: ein Einsatz pro Jahreszeit oder nach Bedarf. Rhythmus und Arbeiten legen wir gemeinsam fest." },
    { question: "Braucht es eine Bewilligung, um einen Baum zu fällen?", answer: "Oft ja. In Lausanne darf ein geschützter Baum nur mit Bewilligung der Stadt gefällt werden. Die Regeln sind von Gemeinde zu Gemeinde verschieden: Wir prüfen sie mit Ihnen." },
    { question: "Darf man noch Kirschlorbeer pflanzen?", answer: "Er darf seit dem 1. September 2024 in der Schweiz nicht mehr verkauft, verschenkt oder eingeführt werden. Wir schlagen Hecken aus einheimischen Arten vor, ebenso dicht und für die Tierwelt viel wertvoller." },
    { question: "Arbeiten Sie im Winter?", answer: "Ja: Es ist die richtige Zeit für Trockenmauern, Gartenmaurerarbeiten, den Obstbaumschnitt und die Planung der Frühlingsprojekte." },
    { question: "Verwenden Sie Herbizide?", answer: "Nein. Wir jäten von Hand oder maschinell. Auf Wegen, Terrassen und Dächern sind Herbizide in der Schweiz übrigens verboten, auch für Privatpersonen." },
  ],

  services: {
    seo: {
      title: "Leistungen: Landschaftsgärtner in Lausanne | Atelier Molasse",
      description: "Gartengestaltung, Unterhalt, Trockenmauern, Dachbegrünung, Bäume und Hecken, Bewässerung: die sechs Leistungen von Atelier Molasse in Lausanne.",
    },
    h1: "Unsere Leistungen",
    intro: "Sechs Handwerke, eine Ansprechperson: von der Skizze bis zum Unterhalt.",
    items: {
      creation: { slug: "gartengestaltung", imageAlt: "Beet aus blühenden Stauden entlang eines Gartenwegs", name: "Gartengestaltung", summary: "Von der Skizze bis zur letzten Pflanze, abgestimmt auf Ihren Hang, die Besonnung und Ihr Budget." },
      maintenance: { slug: "gartenunterhalt", imageAlt: "Eine Hand mit grüner Gartenschere vor Laub", name: "Unterhalt übers Jahr", summary: "Ein Einsatz pro Jahreszeit zum Schneiden, Pflanzen, Mulchen und für einen gesunden Garten." },
      drystone: { slug: "trockenmauern", imageAlt: "Steinstufen in einem Garten, von Pflanzen umgeben", name: "Trockenmauern und Natursteinmauern", summary: "Stützmauern, Treppen und niedrige Mauern, in der Tradition der Rebmauern." },
      greenroof: { slug: "dachbegruenung", imageAlt: "Sedum mit rosa Blüten auf felsigem Boden", name: "Dachbegrünung", summary: "Sedum und Blumenwiesen auf Flachdächern und Terrassen." },
      trees: { slug: "baeume-und-hecken", imageAlt: "Geschnittene Hecken beidseits eines Gartenwegs", name: "Einheimische Bäume und Hecken", summary: "Pflanzung, Schnitt und Ersatz von Hecken durch einheimische Arten." },
      water: { slug: "bewaesserung-und-wasser", imageAlt: "Ein Wasserstrahl in Tröpfchen vor Laub", name: "Bewässerung und Wassermanagement", summary: "Sparsame Bewässerung, Regenwassernutzung und Entwässerung." },
    },
  },

  contact: {
    seo: { title: "Kontakt — Atelier Molasse, Landschaftsgärtner in Lausanne", description: "Kontakt zu Atelier Molasse, Landschaftsgärtner in Lausanne: Adresse, E-Mail und Telefon (in dieser Demo eine fiktive Nummer). Antwort innert drei Arbeitstagen." },
    h1: "Kontakt",
    intro: "Schreiben Sie uns oder besuchen Sie das Atelier: Wir antworten innert drei Arbeitstagen.",
  },

  legal: {
    seo: { title: "Impressum — Atelier Molasse, Landschaftsgärtner Lausanne", description: "Impressum von Atelier Molasse (fiktives Unternehmen): Herausgeber, Kennnummern, Haftung und Urheberrecht. Rechtlicher Entwurf, juristisch zu prüfen." },
    h1: "Impressum",
    intro: "Rechtliche Angaben zu dieser Website. Demonstrationsdokument: vor jeder echten Nutzung von einer Juristin bzw. einem Juristen zu prüfen.",
    updated: "Letzte Aktualisierung: 5. Oktober 2026",
    sections: [
      { title: "Herausgeber", paragraphs: ["Atelier Molasse Sàrl (fiktives Unternehmen), Rue de la Démo 12, 1003 Lausanne (VD), Schweiz.", "Unternehmens-Identifikationsnummer (UID): CHE-000.000.000 (fiktiv). MWST-Nummer: CHE-000.000.000 MWST (fiktiv)."] },
      { title: "Kontakt", paragraphs: ["E-Mail: contact@votredomaine.ch. Die angezeigte Telefonnummer ist fiktiv und unvollständig."] },
      { title: "Art der Website", paragraphs: ["Diese Website ist eine Demonstration. Unternehmen, Projekte, Preise und Kontaktdaten sind fiktiv; die Fotos sind lizenzfrei und mit Quellenangabe versehen."] },
      { title: "Haftung", paragraphs: ["Der Inhalt dient der Information. Für Links auf Websites Dritter übernimmt der Herausgeber keine Haftung."] },
      { title: "Urheberrecht", paragraphs: ["Texte, Layout und grafische Elemente sind geschützt. Jede Vervielfältigung ohne schriftliche Zustimmung ist untersagt, ausser in den gesetzlich vorgesehenen Fällen."] },
    ],
  },

  privacy: {
    seo: { title: "Datenschutzerklärung (revDSG) — Atelier Molasse, Lausanne", description: "Datenschutzerklärung von Atelier Molasse (revDSG): erhobene Daten, Zwecke, Aufbewahrung, Empfänger und Ihre Rechte. Entwurf zur juristischen Prüfung." },
    h1: "Datenschutz",
    intro: "Wie Ihre Personendaten bearbeitet werden (Bundesgesetz über den Datenschutz, revDSG). Demonstrationsdokument: von einer Juristin bzw. einem Juristen zu prüfen.",
    updated: "Letzte Aktualisierung: 5. Oktober 2026",
    sections: [
      { title: "Verantwortlicher", paragraphs: ["Atelier Molasse Sàrl (fiktives Unternehmen), Rue de la Démo 12, 1003 Lausanne (VD). Kontakt: contact@votredomaine.ch."] },
      { title: "Bearbeitete Daten", paragraphs: ["Wenn Sie eine Offerte anfragen: Name, E-Mail, Telefon, Gemeinde, Projektbeschreibung und allfällige Fotos. Weitere Daten werden nicht verlangt."] },
      { title: "Zweck und Aufbewahrung", paragraphs: ["Ihre Daten dienen nur der Beantwortung Ihrer Anfrage. Vorgeschlagene Aufbewahrungsdauer: 12 Monate nach dem letzten Austausch (zu prüfen)."] },
      { title: "Empfänger und Übermittlungen", paragraphs: ["Der Hosting-Anbieter und der E-Mail-Dienst können diese Daten in unserem Auftrag bearbeiten. Einige befinden sich ausserhalb der Schweiz (zum Beispiel in den USA): Die Übermittlung erfolgt mit angemessenen Garantien (mit den gewählten Anbietern zu ergänzen)."] },
      { title: "Cookies und Besucherstatistik", paragraphs: ["Diese Website verwendet keine nicht notwendigen Cookies und keine Besucherstatistik. Die Schriften werden von der Website selbst ausgeliefert."] },
      { title: "Ihre Rechte", paragraphs: ["Sie können Auskunft über Ihre Daten, deren Berichtigung oder Löschung verlangen, indem Sie an die obige Adresse schreiben. Sie können sich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden."] },
    ],
  },

  projects: {
    seo: { title: "Referenzen: Landschaftsgärtner in Lausanne | Atelier Molasse", description: "Vier typische Projekte von Atelier Molasse in Lausanne: Terrassengarten, Stadtgarten, Trockengarten am See, einheimische Hecke. Illustrative Beispiele." },
    h1: "Unsere Referenzen",
    intro: "Vier typische Projekte, vom See bis in die Höhen von Lausanne. Es sind illustrative Beispiele: fiktive Projekte ohne echte Adresse oder Kundschaft.",
    labels: { challenge: "Die Herausforderung", solution: "Unsere Arbeit", materials: "Pflanzen und Materialien", place: "Quartier oder Gemeinde", size: "Grösse", duration: "Dauer", season: "Jahreszeit der Ausführung", all: "Alle Referenzen", view: "Projekt ansehen" },
    seasonNames: { spring: "Frühling", summer: "Sommer", autumn: "Herbst", winter: "Winter" },
    items: {
      terraces: { slug: "terrassengarten", imageAlt: "Steinmauer und Stufen zu einer Rasenterrasse", title: "Terrassengarten", text: "Ein Hang, gehalten von vier Terrassen, Mauern und einer Treppe.", challenge: "Ein Hang von rund 30 %, ein Boden, der bei jedem Starkregen rutscht, und eine enge Zufahrt für Maschinen.", solution: "Vier Terrassen, gehalten von Trockenmauern, eine zentrale Treppe, Entwässerung hinter jeder Mauer und robuste Stauden, die den Boden festigen.", materials: ["Kalkstein", "Stauden und Gräser", "Kiesdrainage", "Einheimische Sträucher"] },
      cityGarden: { slug: "kleiner-stadtgarten", imageAlt: "Nahaufnahme grüner Farnwedel", title: "Kleiner Stadtgarten", text: "Ein Garten voller Schatten und Frische auf kleinem Raum.", challenge: "Ein Garten von 85 m² im Schatten der Gebäude, verdichteter Boden und sehr wenig Licht.", solution: "Aufgelockerter und verbesserter Boden, Schattenpflanzen, ein kleiner Teich und Holzsitze, um den Ort zu geniessen.", materials: ["Farne und Christrosen", "Unbehandeltes Holz", "Kompost", "Heller Kies"] },
      dryGarden: { slug: "trockengarten-am-see", imageAlt: "Grasbüschel in einem Bett aus hellem Kies", title: "Trockengarten am See", text: "Mediterrane Stauden und Kies, wenig Wasser.", challenge: "Ein magerer, steiniger Boden, volle Sonne und der Wunsch, so wenig wie möglich zu giessen.", solution: "Mediterrane Stauden und Gräser auf einem Kiesbett, mineralische Mulchschicht und Tröpfchenbewässerung in den ersten zwei Sommern.", materials: ["Lavendel und Salbei", "Gräser", "Kies und mineralischer Mulch", "Tröpfchenbewässerung"] },
      hedge: { slug: "einheimische-hecke", imageAlt: "Weg zwischen zwei grünen Hecken und Bäumen", title: "Einheimische Hecke", text: "Eine Lorbeerhecke, ersetzt durch einheimische Arten.", challenge: "Eine alternde, sehr dichte Kirschlorbeerhecke, die der Tierwelt fast nichts bietet.", solution: "Entfernung der alten Hecke, Bodenvorbereitung und Pflanzung einer gemischten Hecke, vielfältiger und nützlicher für Vögel und Insekten.", materials: ["Hainbuche und Hartriegel", "Wolliger Schneeball", "Gemeiner Liguster", "Mulch aus Holzschnitzeln"] },
    },
  },

  seasonsPage: {
    seo: { title: "Gartenkalender für Lausanne: Was tun in welcher Jahreszeit?", description: "Der Gartenkalender für Lausanne: Pflanzen, Schneiden, Giessen und Steinarbeiten, Jahreszeit für Jahreszeit, mit Tipps von Atelier Molasse. Mit Richtwerten." },
    h1: "Der Gartenkalender",
    intro: "Was wann zu tun ist in einem Garten in Lausanne: von der Herbstpflanzung bis zur Trockenmauer im Winter.",
    glanceTitle: "Die vier Jahreszeiten auf einen Blick",
    note: "Die Zeiträume sind Richtwerte: Sie hängen von Höhenlage, Besonnung und Witterung des Jahres ab.",
  },

  area: {
    seo: { title: "Einsatzgebiet: Landschaftsgärtner in Lausanne und Umgebung", description: "Atelier Molasse arbeitet in Lausanne, Pully, Lutry, Prilly, Renens, Épalinges, Le Mont-sur-Lausanne, Belmont-sur-Lausanne und Morges. Gratis Besichtigung." },
    h1: "Unser Einsatzgebiet",
    intro: "Wir arbeiten in Lausanne und den Nachbargemeinden, vom See bis in die Höhen.",
    listTitle: "Bediente Gemeinden",
    text: ["Besichtigung und Offerte sind im ganzen Gebiet gratis.", "Schwierige Zufahrten (enge Gassen, Treppen, steile Hänge) halten uns nicht auf: Wir passen Maschinen und Baustellenorganisation an."],
    travel: "Ihre Gemeinde steht nicht auf der Liste? Schreiben Sie uns: Wir prüfen jede Anfrage.",
    mapLabel: "Dekoratives Schema: Das Gebiet reicht vom See bis in die Höhen von Lausanne.",
  },

  about: {
    seo: { title: "Über Atelier Molasse, Landschaftsgärtner in Lausanne", description: "Die Methode von Atelier Molasse, Landschaftsgärtner in Lausanne: Besichtigung, Skizze, Ausführung und Betreuung, mit einheimischen Pflanzen und Trockenmauern." },
    h1: "Das Atelier",
    intro: "Wir planen, bauen und pflegen Gärten, die für den Hang, den See und die Bise gemacht sind.",
    imageAlt: "Hände in Handschuhen setzen junge Pflanzen in die Erde",
    storyTitle: "Warum «Molasse»?",
    story: ["Die Molasse ist der weiche Sandstein, auf dem ein grosser Teil von Lausanne gebaut ist: Man findet ihn in den Mauern, Treppen und Sockeln der Stadt.", "Wir haben seinen Namen gewählt, weil unser Handwerk dort beginnt: im Boden, am Hang und im Stein. Bevor wir eine Pflanze wählen, schauen wir, woher das Wasser kommt, wo der Schatten fällt und was der Boden tragen kann.", "Atelier Molasse ist ein fiktives Unternehmen, geschaffen, um zu zeigen, wie die Website eines Landschaftsgärtners in Lausanne aussehen kann."],
    audienceTitle: "Für wen wir arbeiten",
    audience: [{ title: "Private", text: "Gärten von Villen und Häusern, am Hang oder eben, von der Gestaltung bis zum Unterhalt." }, { title: "Stockwerkeigentümer und Verwaltungen", text: "Grünflächen rund um Wohngebäude: Unterhalt übers Jahr, Hecken, Bäume und naturnahere Umgebungen." }, { title: "Architekturbüros", text: "Umgebungsgestaltung und Dachbegrünung, abgestimmt mit dem Projekt und dem Ingenieurbüro." }],
    methodTitle: "Unsere Methode",
    steps: [
      { title: "Besichtigung", text: "Wir erfassen vor Ort Hang, Boden, Schatten und Ihre Wünsche." },
      { title: "Skizze", text: "Ein Plan, eine Pflanzenliste und eine detaillierte Offerte, die wir gemeinsam besprechen." },
      { title: "Ausführung", text: "Erdarbeiten, Stein, Bepflanzung: Die Baustelle wird von einem Team geführt, ohne versteckte Unteraufträge." },
      { title: "Nachbetreuung", text: "Ein einfacher Pflegeplan und ein Kontrollbesuch im ersten Jahr." },
    ],
    valuesTitle: "Was uns leitet",
    values: [
      { title: "Passende Pflanzen", text: "Wir bevorzugen einheimische Arten und solche, die das Klima von Lausanne gut vertragen: weniger Wasser, weniger Pflege, mehr Leben." },
      { title: "Eine Ansprechperson", text: "Vom ersten Gespräch bis zur Nachbetreuung sprechen Sie mit derselben Person." },
      { title: "Klare Ratschläge", text: "Wir übergeben einen einfachen Pflegeplan, Jahreszeit für Jahreszeit." },
    ],
  },

  quote: {
    seo: { title: "Gratis-Offerte anfragen — Landschaftsgärtner in Lausanne", description: "Beschreiben Sie Ihren Garten Atelier Molasse, Landschaftsgärtner in Lausanne: Projekt, Gemeinde, Fläche, Budget und Fotos. Antwort innert drei Arbeitstagen." },
    h1: "Gratis-Offerte anfragen",
    intro: "Beschreiben Sie Ihr Projekt: Wir melden uns innert drei Arbeitstagen, um eine Besichtigung zu vereinbaren.",
    sideTitle: "So läuft es ab",
    sidePoints: ["Wir lesen Ihre Anfrage und antworten innert drei Arbeitstagen.", "Wir schauen uns den Garten an: gratis und unverbindlich.", "Sie erhalten einen detaillierten Vorschlag mit einer Offerte."],
    form: {
      requiredMark: "Pflichtfelder",
      choose: "Auswählen…",
      fields: {
        projectType: { label: "Art des Projekts", options: { creation: "Gartengestaltung", maintenance: "Unterhalt übers Jahr", drystone: "Trockenmauern und Natursteinmauern", greenroof: "Dachbegrünung", trees: "Bäume und Hecken", water: "Bewässerung und Wasser", other: "Anderes oder noch unklar" } },
        commune: { label: "Gemeinde des Projekts", other: "Eine andere Gemeinde" },
        size: { label: "Ungefähre Fläche", options: { xs: "Unter 100 m²", s: "100 bis 300 m²", m: "300 bis 1’000 m²", l: "Über 1’000 m²", unknown: "Weiss ich nicht" } },
        budget: { label: "Richtbudget (exkl. MWST)", lt: "Unter {max}", range: "{min} bis {max}", gt: "Über {min}", unknown: "Noch unklar" },
        timing: { label: "Wann möchten Sie beginnen?", options: { asap: "So bald wie möglich", m3: "Innerhalb von 3 Monaten", m6: "Innerhalb von 6 Monaten", flexible: "Ich bin flexibel" } },
        description: { label: "Beschreiben Sie Ihr Projekt", placeholder: "Der Hang, die Besonnung, was Sie verändern möchten…" },
        photos: { label: "Fotos des Gartens (freiwillig)", help: "Bis zu 5 Fotos (JPEG, PNG oder WebP). Sie werden vor dem Senden automatisch verkleinert.", add: "Fotos hinzufügen", selectedOne: "1 Foto bereit", selectedOther: "{n} Fotos bereit", remove: "Foto entfernen" },
        name: { label: "Name", placeholder: "Vorname Nachname" },
        email: { label: "E-Mail", placeholder: "sie@beispiel.ch" },
        phone: { label: "Telefon (freiwillig)", placeholder: "079 000 00 00" },
        consent: { label: "Ich bin einverstanden, dass diese Angaben zur Beantwortung meiner Anfrage verwendet werden, gemäss der", linkLabel: "Datenschutzerklärung" },
      },
      honeypot: "Dieses Feld nicht ausfüllen",
      submit: "Anfrage senden",
      sending: "Wird gesendet…",
      success: { title: "Anfrage erhalten", text: "Vielen Dank! Wir melden uns innert drei Arbeitstagen bei Ihnen." },
      simulation: "Demonstration: Es wurden keine Daten übermittelt oder gespeichert.",
      error: "Das Senden ist fehlgeschlagen. Versuchen Sie es gleich nochmals oder schreiben Sie uns per E-Mail.",
      errors: {
        required: "Bitte treffen Sie eine Auswahl.",
        name: "Geben Sie Ihren Namen an (mindestens 2 Zeichen).",
        email: "Geben Sie eine gültige E-Mail-Adresse an.",
        phone: "Geben Sie eine gültige Schweizer Nummer an, zum Beispiel 079 123 45 67.",
        description: "Beschreiben Sie Ihr Projekt in einigen Sätzen (mindestens 10 Zeichen).",
        consent: "Sie müssen zustimmen, um Ihre Anfrage zu senden.",
        photoType: "Nur JPEG-, PNG- oder WebP-Dateien werden akzeptiert.",
        photoSize: "Die Fotos sind zu gross: Wählen Sie weniger oder kleinere Dateien.",
        photoCount: "Höchstens 5 Fotos.",
      },
    },
  },

  serviceLabels: {
    "includes": "Was wir machen",
    "tips": "Gut zu wissen",
    "faq": "Fragen zu dieser Leistung",
    "rules": "Regeln, die Sie kennen sollten",
    "source": "Quelle",
    "others": "Unsere weiteren Leistungen"
  },

  rules: {
    "title": "Regeln, die Sie kennen sollten",
    "intro": "Einige Schweizer und Lausanner Regeln, die Ihren Garten betreffen. Zusammenfassungen nach den angegebenen offiziellen Quellen; im Zweifel erkundigen Sie sich bei Ihrer Gemeinde.",
    "checked": "Quellen eingesehen am 5. Oktober 2026.",
    "items": {
      "laurel": {
        "title": "Kirschlorbeer: Verkauf seit 2024 verboten",
        "text": "Seit dem 1. September 2024 gehört der Kirschlorbeer zu den invasiven gebietsfremden Pflanzen, die in der Schweiz nicht mehr verkauft, verschenkt oder eingeführt werden dürfen (Freisetzungsverordnung, Anhang 2.2). Bestehende Hecken dürfen bleiben, mit der Pflicht, ihre Ausbreitung zu verhindern.",
        "source": "BAFU — Regelung zu invasiven gebietsfremden Pflanzen"
      },
      "felling": {
        "title": "Baum fällen: Bewilligung in Lausanne nötig",
        "text": "In Lausanne muss das Fällen eines geschützten Baums vor den Arbeiten von der Stadt bewilligt werden, und eine Ersatzpflanzung kann verlangt werden. Jede Gemeinde hat eigene Regeln: Wir prüfen sie mit Ihnen, bevor wir beginnen.",
        "source": "Stadt Lausanne — Gesuch für das Fällen eines Baums"
      },
      "nesting": {
        "title": "Hecken und Vogelnester",
        "text": "Brütende Vögel sind geschützt. BirdLife Schweiz empfiehlt, Hecken und Sträucher von April bis Juli nicht zu schneiden, ausser Äste, die den Weg versperren, und starke Rückschnitte auf Oktober bis März zu legen.",
        "source": "BirdLife Schweiz"
      },
      "herbicides": {
        "title": "Keine Herbizide auf harten Flächen",
        "text": "In der Schweiz sind Herbizide auf Strassen, Wegen, Plätzen, Terrassen und Dächern verboten, auch für Privatpersonen (Chemikalien-Risikoreduktions-Verordnung, Anhang 2.5). Diese Flächen werden von Hand oder maschinell gejätet.",
        "source": "BAFU — Merkblatt zum Herbizidverbot"
      },
      "lavaux": {
        "title": "Lavaux, Welterbe",
        "text": "Die Rebterrassen des Lavaux zwischen Lausanne und dem Schloss Chillon stehen seit 2007 auf der Welterbeliste der UNESCO: eine Landschaft aus Mauern und Terrassen, über Jahrhunderte geformt, um einen steilen Hang zu bewirtschaften.",
        "source": "UNESCO — Lavaux, Rebterrassen"
      },
      "subsidy": {
        "title": "Beiträge für Natur im Garten",
        "text": "Die Stadt Lausanne bietet Beiträge für naturnahe Gestaltungen in Privatgärten und rund um Wohngebäude. Bedingungen und Beträge legt die Stadt fest: Konsultieren Sie ihre Seite, bevor Sie das Projekt starten.",
        "source": "Stadt Lausanne — Beiträge für naturnahe Gestaltungen"
      }
    }
  },

  serviceDetails: {
    "creation": {
      "seoTitle": "Gartengestaltung in Lausanne, am Hang oder in der Stadt",
      "seoDescription": "Gartengestaltung in Lausanne: Geländeaufnahme, Plan, Erdarbeiten, Wege, einheimische Bepflanzung und Rasen, von der Skizze bis zum Unterhalt. Gratis-Offerte.",
      "intro": [
        "Ein gelungener Garten beginnt mit einem genauen Blick auf das Gelände: Hang, Besonnung, Boden und Seesicht. Davon gehen wir aus, und davon, wie Sie draussen leben möchten.",
        "Wir zeichnen einen einfachen Plan, wählen Pflanzen, die zum Klima von Lausanne passen, und führen die ganze Baustelle aus, von den Erdarbeiten bis zur letzten Pflanze."
      ],
      "includes": [
        "Geländeaufnahme und Skizze",
        "Pflanzplan und Pflanzenwahl",
        "Erdarbeiten, Entwässerung und Erde",
        "Wege, Treppen und kleine Mauerarbeiten",
        "Pflanzung, Rasen und Mulch"
      ],
      "tips": [
        "Der Herbst ist die beste Pflanzzeit für Bäume und Sträucher; das Projekt selbst lässt sich das ganze Jahr vorbereiten.",
        "Am Ende der Arbeiten erhalten Sie einen einfachen Pflegeplan."
      ],
      "rules": [
        "subsidy",
        "laurel"
      ],
      "faq": [
        {
          "question": "Wie lange dauert eine Gartengestaltung?",
          "answer": "Für einen kleinen Garten rechnen Sie mit ein bis zwei Wochen Baustelle, für einen Hanggarten mit Mauern eher mit drei bis sechs Wochen. Die Offerte enthält den Zeitplan."
        },
        {
          "question": "Können bestehende Pflanzen bleiben?",
          "answer": "Ja. Bei der Besichtigung bestimmen wir, was erhalten oder versetzt werden soll, und nehmen es in den Plan auf."
        }
      ]
    },
    "maintenance": {
      "seoTitle": "Gartenunterhalt in Lausanne, übers Jahr oder einmalig",
      "seoDescription": "Gartenunterhalt in Lausanne: Heckenschnitt ausserhalb der Brutzeit, Jäten ohne Herbizide, Mulchen, Mähen und Betreuung, übers Jahr oder einmalig.",
      "intro": [
        "Ein gut betreuter Garten macht auf die Dauer weniger Arbeit. Wir kommen jede Jahreszeit vorbei, um zu schneiden, zu jäten, zu mulchen, zu pflanzen und zu prüfen, ob alles gedeiht.",
        "Den Rhythmus legen wir mit Ihnen fest: ein Einsatz pro Jahreszeit, Betreuung übers Jahr oder einzelne Einsätze."
      ],
      "includes": [
        "Schnitt von Sträuchern und Hecken",
        "Jäten von Hand und Mulchen",
        "Mähen und Rasenpflege",
        "Laub sammeln und kompostieren",
        "Kontrolle der Bewässerung"
      ],
      "tips": [
        "Wir schneiden Hecken ausserhalb der Brutzeit.",
        "Keine Herbizide auf Wegen und Terrassen: Wir jäten von Hand oder maschinell."
      ],
      "rules": [
        "nesting",
        "herbicides"
      ],
      "faq": [
        {
          "question": "Braucht es einen Jahresvertrag?",
          "answer": "Nein. Sie können einen einzelnen Einsatz anfragen; eine regelmässige Betreuung erlaubt aber, jede Arbeit zur richtigen Zeit zu erledigen."
        },
        {
          "question": "Nehmen Sie das Grüngut mit?",
          "answer": "Ja, wir bringen es in eine Kompostieranlage. Abfälle invasiver Pflanzen werden getrennt behandelt, damit sie sich nicht ausbreiten."
        }
      ]
    },
    "drystone": {
      "seoTitle": "Trockenmauern und Gartentreppen in Lausanne und im Lavaux",
      "seoDescription": "Trockenmauern, Stützmauern und Gartentreppen in Lausanne und im Lavaux: Bau, Restaurierung und Entwässerung, damit der Hang hält. Gratis-Offerte.",
      "intro": [
        "Am Hang ist die Mauer das Rückgrat des Gartens. Eine Trockenmauer, ohne Mörtel gebaut, lässt Wasser durch und bietet Pflanzen und Kleintieren Unterschlupf.",
        "Wir bauen und restaurieren Mauern, Treppen und Stützmauern, trocken oder vermörtelt, je nach Höhe und Belastung."
      ],
      "includes": [
        "Niedrige Mauern und Stützmauern",
        "Steintreppen und Stufen",
        "Restaurierung bestehender Mauern",
        "Entwässerung hinter den Mauern",
        "Steingartenpflanzen in den Fugen"
      ],
      "tips": [
        "Ab einer gewissen Höhe kann eine Stützmauer eine Ingenieurberechnung und eine Bewilligung erfordern: Wir prüfen das vor der Offerte."
      ],
      "rules": [
        "lavaux"
      ],
      "faq": [
        {
          "question": "Ist eine Trockenmauer stabil?",
          "answer": "Ja, wenn sie gut fundiert, leicht zum Hang geneigt und entwässert ist. Gut gebaut, hält sie Jahrzehnte und lässt sich Stein für Stein reparieren."
        },
        {
          "question": "Kann man in eine Mauer pflanzen?",
          "answer": "Ja: Die Fugen einer Trockenmauer bieten Steingartenpflanzen Platz, die Sonne und magere Böden lieben."
        }
      ]
    },
    "greenroof": {
      "seoTitle": "Dachbegrünung in Lausanne: Sedum und Trockenwiesen",
      "seoDescription": "Dachbegrünung in Lausanne: Sedum und Trockenwiesen auf Flachdächern und Terrassen, nachdem eine Fachperson die Last geprüft hat. Pflege ohne Herbizide.",
      "intro": [
        "Ein begrüntes Dach hält einen Teil des Regenwassers zurück, kühlt das Dach im Sommer und bietet Insekten einen Rückzugsort.",
        "Wir legen extensive Begrünungen (Sedum, Trockenwiese) auf Flachdächern und Terrassen an, sobald zulässige Last und Abdichtung geprüft sind."
      ],
      "includes": [
        "Machbarkeit mit Ihrer Architektin oder Ihrem Ingenieur",
        "Drainageschichten und Substrat",
        "Sedum, Stauden und Trockenwiesen",
        "Jährliche Pflege"
      ],
      "tips": [
        "Die Dachlast muss vor jeder Ausführung von einer Fachperson bestätigt werden.",
        "Auf Dächern sind Herbizide verboten: Die Pflege erfolgt von Hand."
      ],
      "rules": [
        "herbicides"
      ],
      "faq": [
        {
          "question": "Trägt mein Dach eine Begrünung?",
          "answer": "Das hängt von der Konstruktion ab. Eine extensive Begrünung ist leicht, die Last muss aber immer vor den Arbeiten von einer Ingenieurin, einem Ingenieur oder einer Architekturfachperson bestätigt werden."
        },
        {
          "question": "Wie viel Pflege braucht es?",
          "answer": "Wenig: ein bis zwei Einsätze pro Jahr, um unerwünschte Pflanzen zu entfernen, die Abläufe zu prüfen und lückige Stellen zu ergänzen."
        }
      ]
    },
    "trees": {
      "seoTitle": "Einheimische Bäume und Hecken in Lausanne pflanzen",
      "seoDescription": "Pflanzung und Schnitt einheimischer Bäume und Hecken in Lausanne, Ersatz von Kirschlorbeerhecken, Beratung zu Fällbewilligungen. Gratis-Offerte.",
      "intro": [
        "Bäume und Hecken gliedern den Garten, spenden Schatten und bieten Tieren Unterschlupf. Wir pflanzen, schneiden und ersetzen sie, wenn nötig.",
        "Wir bevorzugen einheimische Arten (Hainbuche, Hartriegel, Wolliger Schneeball, Gemeiner Liguster, Feldahorn) für vielfältige, lebendige Hecken."
      ],
      "includes": [
        "Pflanzung von Bäumen und Hecken",
        "Erziehungs- und Pflegeschnitt",
        "Ersatz von Kirschlorbeerhecken",
        "Hilfe bei Bewilligungsgesuchen"
      ],
      "tips": [
        "Bevor Sie einen Baum fällen, erkundigen Sie sich bei Ihrer Gemeinde: In Lausanne dürfen geschützte Bäume nur mit Bewilligung gefällt werden."
      ],
      "rules": [
        "felling",
        "laurel",
        "nesting",
        "subsidy"
      ],
      "faq": [
        {
          "question": "Braucht es eine Bewilligung, um einen Baum zu fällen?",
          "answer": "Oft ja. In Lausanne muss das Fällen eines geschützten Baums von der Stadt bewilligt werden. Wir helfen Ihnen, das Gesuch vorzubereiten."
        },
        {
          "question": "Muss ich meine Kirschlorbeerhecke entfernen?",
          "answer": "Nein, bestehende Hecken dürfen bleiben. Kirschlorbeer darf aber seit 2024 in der Schweiz nicht mehr verkauft werden: eine gute Gelegenheit, auf eine einheimische Hecke umzusteigen."
        }
      ]
    },
    "water": {
      "seoTitle": "Tröpfchenbewässerung und Regenwassernutzung in Lausanne",
      "seoDescription": "Sparsame Bewässerung in Lausanne: Tröpfchenbewässerung, Regenwassernutzung und Entwässerung nasser Böden, mit Pflanzen, die wenig Wasser brauchen.",
      "intro": [
        "Gerade so viel giessen wie nötig, am richtigen Ort: Das tut den Pflanzen und der Wasserrechnung gut.",
        "Wir installieren Tröpfchenbewässerungen, Regenwassertanks und Entwässerungen für Böden, die zu viel Wasser halten."
      ],
      "includes": [
        "Tröpfchenbewässerung und Zeitschaltuhren",
        "Regenwassernutzung",
        "Entwässerung und Oberflächenwasser",
        "Pflanzen mit geringem Wasserbedarf"
      ],
      "tips": [
        "Eine dicke Mulchschicht verringert die Verdunstung im Sommer stark."
      ],
      "rules": [],
      "faq": [
        {
          "question": "Eignet sich Tröpfchenbewässerung für den ganzen Garten?",
          "answer": "Sie eignet sich sehr gut für Beete, Hecken und Gemüsegärten. Für einen Rasen bleibt eine Beregnung besser geeignet."
        },
        {
          "question": "Kann man mit Regenwasser giessen?",
          "answer": "Ja, das ist für Pflanzen sogar ideal. Ein Erdtank oder eine an die Fallrohre angeschlossene Regentonne genügt oft."
        }
      ]
    }
  },

  projectSeo: {
    "terraces": {
      "seoTitle": "Terrassengarten in Chailly, Lausanne — Beispielprojekt",
      "seoDescription": "Illustratives Beispiel: ein Hang von rund 30 % in Lausanne, gehalten von vier Trockenmauer-Terrassen, einer Treppe, Entwässerung und robusten Stauden."
    },
    "cityGarden": {
      "seoTitle": "Kleiner Stadtgarten in Sous-Gare, Lausanne — Beispielprojekt",
      "seoDescription": "Illustratives Beispiel: ein Garten von 85 m² im Schatten der Häuser von Sous-Gare, mit gelockertem Boden, Schattenpflanzen, kleinem Teich und Holzsitzen."
    },
    "dryGarden": {
      "seoTitle": "Trockengarten am Genfersee in Pully — Beispielprojekt",
      "seoDescription": "Illustratives Beispiel: ein Trockengarten in voller Sonne in Pully, mediterrane Stauden und Gräser auf Kies, Tröpfchenbewässerung in den ersten zwei Sommern."
    },
    "hedge": {
      "seoTitle": "Einheimische Hecke in Épalinges (VD) — Beispielprojekt",
      "seoDescription": "Illustratives Beispiel: eine Kirschlorbeerhecke in Épalinges, ersetzt durch eine gemischte Hecke einheimischer Arten, vielfältiger und nützlicher für Vögel."
    }
  },

  notFound: { seo: { title: "Seite nicht gefunden — Atelier Molasse", description: "Diese Seite existiert nicht oder wurde verschoben." }, title: "Seite nicht gefunden", text: "Diese Seite existiert nicht oder wurde verschoben.", back: "Zurück zur Startseite" },
};
