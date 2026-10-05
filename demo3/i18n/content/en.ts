/** English content. Same shape as fr.ts (enforced by the `Content` type). To be proofread by a native speaker before any real use. */
import type { Content } from "./fr";

export const en: Content = {
  tagline: "Landscape gardener in Lausanne",
  trade: "Landscape gardener",
  demoBanner: { text: "Demo website — company, projects, prices and contact details are fictional.", linkLabel: "Want the same?" },

  nav: { home: "Home", services: "Services", projects: "Projects", seasons: "Seasons", area: "Area", about: "The studio", quote: "Quote", contact: "Contact", legal: "Legal notice", privacy: "Privacy" },
  ctas: { call: "Call", quote: "Free quote", quoteLong: "Request a free quote", services: "Discover our services" },

  ui: {
    skipLink: "Skip to content",
    logoAria: "Atelier Molasse — back to home page",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    breadcrumb: "Breadcrumb",
    languageLabel: "Site language",
    exampleTag: "Illustrative example",
    plate: "Plate",
    mobileBar: "Quick actions",
    vat: { incl: "incl. VAT", excl: "excl. VAT" },
    units: { area: "m²", length: "m", day: { one: "day", other: "days" }, week: { one: "week", other: "weeks" } },
    motion: { pause: "Pause the animation", play: "Resume the animation" },
    contact: { title: "Contact", phone: "Phone", email: "Email", address: "Address" },
    fictionalPhone: {
      title: "Fictional number",
      text: "This website is a demonstration: the phone number shown is deliberately incomplete so that it belongs to no one. On a real client’s website, this button starts the call.",
    },
  },

  footer: {
    about: "Garden design, dry-stone walling, planting and maintenance in Lausanne and neighbouring municipalities.",
    badge: "Fictional company — demo website",
    linksTitle: "Site map",
    columns: { services: "Services", studio: "The studio", info: "Information" },
    zone: { title: "Service area", text: "Lausanne and neighbouring municipalities." },
    bottom: "Atelier Molasse — demo website. All rights reserved.",
  },

  home: {
    seo: {
      title: "Landscape gardener in Lausanne — garden design and care",
      description: "Atelier Molasse, landscape gardener in Lausanne: garden design, dry-stone walls, native planting and maintenance. Free site visit and quote.",
    },
    hero: {
      eyebrow: "Landscape gardener in Lausanne",
      title: "Gardens that hold the slope.",
      highlight: "hold the slope",
      subtitle: "Design, dry stone, planting and maintenance: we shape the terraces of Lausanne and neighbouring municipalities with plants suited to the lake and the bise wind.",
      primaryCta: "Request a free quote",
      secondaryCta: "Discover our services",
      reassurance: "Free visit and quote · Lausanne and surroundings · Native plants",
      imageAlt: "Terraced vineyards of Lavaux on the shore of Lake Geneva, with snowy Alps in the distance",
      specimen: { caption: "Plate no. 1", latin: "Salvia pratensis", common: "Meadow clary", details: [{ label: "Exposure", value: "Sun" }, { label: "Flowering", value: "May → August" }] },
      badge: "Design · Maintenance · Dry stone · ",
    },
    proof: ["Free visit and quote", "Lausanne and neighbouring municipalities", "Native plants", "Follow-up after the work"],
    servicesSection: { title: "The studio’s plates", subtitle: "Six ways of working the land, from the first sketch to year-round care.", linkLabel: "All services" },
    kickers: { services: "Services", seasons: "The garden through the year", projects: "Projects", faq: "Questions" },
    seasons: {
      title: "Every season has its job",
      subtitle: "The garden calendar in Lausanne, in brief.",
      tablistLabel: "Seasons",
      cta: "Plan my maintenance",
      items: {
        spring: { imageAlt: "Young seedlings in rows in a freshly prepared bed", name: "Spring", period: "March → May", intro: "Everything restarts: we plant, we sow and we wake up the lawn.", tasks: ["Planting perennials and shrubs", "Sowing and patching the lawn", "Mulching the borders"] },
        summer: { imageAlt: "A watering can pouring water over a bed of young plants", name: "Summer", period: "June → August", intro: "The garden is in full life: we water just enough and let it breathe.", tasks: ["Measured watering and drip irrigation", "Light hedge trimming, outside nesting season", "Mowing and gentle weeding"] },
        autumn: { imageAlt: "A wheelbarrow full of fallen leaves in front of a hedge", name: "Autumn", period: "September → November", intro: "The best season for planting: the soil is still warm and the rain returns.", tasks: ["Planting trees and shrubs", "Collecting and composting leaves", "Dividing perennials"] },
        winter: { imageAlt: "Gloved hands pruning bare branches with secateurs", name: "Winter", period: "December → February", intro: "We build: low walls, steps and paths, while the garden sleeps.", tasks: ["Dry stone and garden masonry", "Pruning fruit trees", "Designing the spring project"] },
      },
    },
    projects: { title: "Projects, from the lake to the heights", subtitle: "Four typical projects, shown as illustrative examples.", linkLabel: "All projects" },
    faqSection: { title: "Frequently asked questions", subtitle: "The essentials before you get in touch." },
    finalCta: { title: "Let’s talk about your slope.", text: "Tell us about your garden: we will come back with a proposal and a free quote.", primaryCta: "Request a free quote", secondaryCta: "Call" },
  },

  faq: [
    { question: "Are the visit and the quote free?", answer: "Yes, within our service area. We come to see the garden, then send you a detailed proposal." },
    { question: "What is the best season for planting?", answer: "Autumn suits most trees and shrubs: the soil is still warm and the rain returns. Spring is the right time for perennials and sowing." },
    { question: "Do you work on sloping sites?", answer: "That is our daily work in Lausanne: terraces, retaining walls, steps, drainage and difficult access are part of our projects." },
    { question: "Do you offer year-round maintenance?", answer: "Yes: one visit per season, or on request. We agree on the rhythm and the tasks together." },
    { question: "Do I need a permit to fell a tree?", answer: "Often, yes. In Lausanne, a protected tree may only be felled with the City’s authorisation. Rules differ from one municipality to another: we check them with you." },
    { question: "Can cherry laurel still be planted?", answer: "It may no longer be sold, given away or imported in Switzerland since 1 September 2024. We suggest hedges of native species, just as dense and far more useful to wildlife." },
    { question: "Do you work in winter?", answer: "Yes: it is the right season for dry stone, garden masonry, pruning fruit trees and preparing spring projects." },
    { question: "Do you use herbicides?", answer: "No. We weed by hand or by machine. On paths, terraces and roofs, herbicides are in fact banned in Switzerland, including for private individuals." },
  ],

  services: {
    seo: {
      title: "Landscaping services in Lausanne | Atelier Molasse",
      description: "Garden design, maintenance, dry-stone walls, green roofs, trees and hedges, watering: the six services of Atelier Molasse in Lausanne. Free quote.",
    },
    h1: "Our services",
    intro: "Six trades, one point of contact: from the sketch to maintenance.",
    items: {
      creation: { slug: "garden-design", imageAlt: "Border of flowering perennials along a garden path", name: "Garden design", summary: "From the sketch to the last plant, designed around your slope, your exposure and your budget." },
      maintenance: { slug: "garden-maintenance", imageAlt: "A hand holding green pruning shears in front of foliage", name: "Year-round maintenance", summary: "One visit per season to prune, plant, mulch and keep the garden healthy." },
      drystone: { slug: "dry-stone-walls", imageAlt: "Stone steps in a garden, surrounded by plants", name: "Dry stone and low walls", summary: "Retaining walls, steps and low walls, in the tradition of vineyard walls." },
      greenroof: { slug: "green-roofs", imageAlt: "Sedum with pink flowers on rocky ground", name: "Green roofs", summary: "Sedum and flowering meadows on flat roofs and terraces." },
      trees: { slug: "trees-and-hedges", imageAlt: "Trimmed hedges on either side of a garden path", name: "Native trees and hedges", summary: "Planting, pruning and replacement of hedges with native species." },
      water: { slug: "watering-and-water", imageAlt: "A jet of water in droplets in front of foliage", name: "Watering and water management", summary: "Efficient watering, rainwater harvesting and drainage." },
    },
  },

  contact: {
    seo: { title: "Contact — Atelier Molasse, landscape gardener in Lausanne", description: "Contact Atelier Molasse, landscape gardener in Lausanne: address, email and phone (fictional number in this demonstration). Reply within three working days." },
    h1: "Contact",
    intro: "Write to us or drop by the studio: we reply within three working days.",
  },

  legal: {
    seo: { title: "Legal notice — Atelier Molasse, landscape gardener", description: "Legal notice of Atelier Molasse (fictional company): publisher, identifiers, liability and intellectual property. Draft to be validated by a lawyer." },
    h1: "Legal notice",
    intro: "Legal information about this website. Demonstration document: to be validated by a lawyer before any real use.",
    updated: "Last updated: 5 October 2026",
    sections: [
      { title: "Publisher", paragraphs: ["Atelier Molasse Sàrl (fictional company), Rue de la Démo 12, 1003 Lausanne (VD), Switzerland.", "Company identification number (UID): CHE-000.000.000 (fictional). VAT number: CHE-000.000.000 VAT (fictional)."] },
      { title: "Contact", paragraphs: ["Email: contact@votredomaine.ch. The phone number shown is fictional and incomplete."] },
      { title: "Nature of the website", paragraphs: ["This website is a demonstration. The company, projects, prices and contact details are fictional; photographs are royalty-free and credited."] },
      { title: "Liability", paragraphs: ["The content is provided for information only. Links to third-party websites do not engage the publisher’s liability."] },
      { title: "Intellectual property", paragraphs: ["The texts, layout and graphic elements are protected. Any reproduction without written consent is prohibited, except where the law allows."] },
    ],
  },

  privacy: {
    seo: { title: "Privacy policy (Swiss FADP) — Atelier Molasse, Lausanne", description: "Atelier Molasse privacy policy (Swiss FADP): data collected, purposes, retention, recipients and your rights. Draft to be validated by a lawyer." },
    h1: "Privacy",
    intro: "How your personal data is processed (Swiss Federal Act on Data Protection, FADP). Demonstration document: to be validated by a lawyer.",
    updated: "Last updated: 5 October 2026",
    sections: [
      { title: "Controller", paragraphs: ["Atelier Molasse Sàrl (fictional company), Rue de la Démo 12, 1003 Lausanne (VD). Contact: contact@votredomaine.ch."] },
      { title: "Data processed", paragraphs: ["If you request a quote: name, email, phone, municipality, project description and any photos you attach. No other data is requested."] },
      { title: "Purpose and retention", paragraphs: ["Your data is used only to answer your request. Proposed retention period: 12 months after the last exchange (to be validated)."] },
      { title: "Recipients and transfers", paragraphs: ["The website host and the email service may process this data on our behalf. Some are located outside Switzerland (for example in the United States): transfers rely on appropriate safeguards (to be completed with the chosen providers)."] },
      { title: "Cookies and analytics", paragraphs: ["This website uses no non-essential cookies and no analytics. Fonts are hosted by the site itself."] },
      { title: "Your rights", paragraphs: ["You may request access to your data, its correction or its deletion by writing to the address above. You may also contact the Federal Data Protection and Information Commissioner (FDPIC)."] },
    ],
  },

  projects: {
    seo: { title: "Landscaping projects in Lausanne | Atelier Molasse", description: "Four typical Atelier Molasse projects in Lausanne: terraced garden, city garden, dry garden near the lake, native hedge. Illustrative examples." },
    h1: "Our projects",
    intro: "Four typical projects, from the lake to the heights of Lausanne. These are illustrative examples: fictional projects, with no real address or client.",
    labels: { challenge: "The challenge", solution: "Our work", materials: "Plants and materials", place: "District or municipality", size: "Size", duration: "Duration", season: "Season of the work", all: "All projects", view: "View the project" },
    seasonNames: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
    items: {
      terraces: { slug: "terraced-garden", imageAlt: "Stone wall and steps leading to a grassy terrace", title: "Terraced garden", text: "A slope held by four terraces, low walls and a staircase.", challenge: "A slope of about 30%, soil that slides with every heavy rain and narrow access for machines.", solution: "Four terraces held by dry-stone walls, a central staircase, drainage behind each wall and hardy perennials to bind the soil.", materials: ["Limestone", "Perennials and grasses", "Gravel drainage", "Native shrubs"] },
      cityGarden: { slug: "small-city-garden", imageAlt: "Close-up of green fern fronds", title: "Small city garden", text: "A garden of shade and coolness in a small space.", challenge: "An 85 m² garden in the shade of buildings, compacted soil and very little light.", solution: "Loosened and improved soil, shade plants, a small pond and timber seating to enjoy the place.", materials: ["Ferns and hellebores", "Untreated timber", "Compost", "Light gravel"] },
      dryGarden: { slug: "dry-garden-near-the-lake", imageAlt: "Tufts of grasses in a bed of pale gravel", title: "Dry garden near the lake", text: "Mediterranean perennials and gravel, little water.", challenge: "Poor, stony soil, full sun, and the wish to water as little as possible.", solution: "Mediterranean perennials and grasses on a gravel bed, mineral mulch and drip irrigation for the first two summers.", materials: ["Lavenders and sages", "Grasses", "Gravel and mineral mulch", "Drip irrigation"] },
      hedge: { slug: "native-hedge", imageAlt: "Path between two green hedges and trees", title: "Native hedge", text: "A laurel hedge replaced by native species.", challenge: "An ageing, very dense cherry-laurel hedge that offers almost nothing to wildlife.", solution: "Removal of the old hedge, soil preparation and planting of a mixed hedge, more varied and more useful to birds and insects.", materials: ["Hornbeam and dogwood", "Wayfaring tree", "Wild privet", "Wood-chip mulch"] },
    },
  },

  seasonsPage: {
    seo: { title: "Garden calendar in Lausanne: what to do each season?", description: "The garden calendar in Lausanne: planting, pruning, watering and stonework, season by season, with advice from Atelier Molasse. Periods vary with altitude." },
    h1: "The garden calendar",
    intro: "What to do, and when, in a Lausanne garden: from autumn planting to winter dry stone.",
    glanceTitle: "The four seasons at a glance",
    note: "Periods are indicative: they vary with altitude, exposure and the year’s weather.",
  },

  area: {
    seo: { title: "Service area: landscape gardener in Lausanne and around", description: "Atelier Molasse works in Lausanne, Pully, Lutry, Prilly, Renens, Épalinges, Le Mont-sur-Lausanne, Belmont-sur-Lausanne and Morges. Free visit." },
    h1: "Our service area",
    intro: "We work in Lausanne and the neighbouring municipalities, from the lake to the heights.",
    listTitle: "Municipalities served",
    text: ["The visit and the quote are free throughout this area.", "Difficult access (narrow lanes, steps, steep slopes) does not stop us: we adapt the machines and the organisation of the site."],
    travel: "Your municipality is not on the list? Write to us: we consider every request.",
    mapLabel: "Decorative diagram: the area stretches from the lake to the heights of Lausanne.",
  },

  about: {
    seo: { title: "About Atelier Molasse, landscape gardener in Lausanne", description: "How Atelier Molasse, landscape gardener in Lausanne, works: site visit, sketch, construction and follow-up, with native plants and dry-stone walls." },
    h1: "The studio",
    intro: "We design, build and look after gardens made for the slope, the lake and the bise wind.",
    imageAlt: "Gloved hands planting young plants in the soil",
    storyTitle: "Why “Molasse”?",
    story: ["Molasse is the soft sandstone on which much of Lausanne is built: you find it in the city’s walls, steps and foundations.", "We took its name because our trade starts there: in the soil, the slope and the stone. Before choosing a plant, we look at where the water comes from, where the shade falls and what the ground can carry.", "Atelier Molasse is a fictional company, created to show what a Lausanne landscape gardener’s website can be."],
    audienceTitle: "Who we work for",
    audience: [{ title: "Private owners", text: "Gardens of villas and houses, sloping or flat, from design to maintenance." }, { title: "Co-owners and property managers", text: "Green spaces around buildings: year-round maintenance, hedges, trees and more nature-friendly grounds." }, { title: "Architects", text: "Outdoor works and green roofs, coordinated with the project and the engineer." }],
    methodTitle: "Our method",
    steps: [
      { title: "Visit", text: "We survey the slope, the soil, the shade and your wishes, on site." },
      { title: "Sketch", text: "A plan, a plant list and a detailed quote, to discuss together." },
      { title: "Work", text: "Earthworks, stone, planting: the site is run by one team, with no hidden subcontracting." },
      { title: "Follow-up", text: "A simple maintenance plan and a check visit during the first year." },
    ],
    valuesTitle: "What guides us",
    values: [
      { title: "Suitable plants", text: "We favour native species and those that cope well with Lausanne’s climate: less water, less care, more life." },
      { title: "One point of contact", text: "From the first meeting to the follow-up, you talk to the same person." },
      { title: "Clear advice", text: "We hand over a simple maintenance plan, season by season." },
    ],
  },

  quote: {
    seo: { title: "Request a free quote — landscape gardener in Lausanne", description: "Describe your garden to Atelier Molasse, landscape gardener in Lausanne: project, municipality, size, budget and photos. Reply within three working days." },
    h1: "Request a free quote",
    intro: "Describe your project: we will get back to you within three working days to arrange a visit.",
    sideTitle: "How it works",
    sidePoints: ["We read your request and reply within three working days.", "We come to see the garden: free visit, no obligation.", "You receive a detailed proposal, with a quote."],
    form: {
      requiredMark: "Required fields",
      choose: "Choose…",
      fields: {
        projectType: { label: "Type of project", options: { creation: "Garden design", maintenance: "Year-round maintenance", drystone: "Dry stone and low walls", greenroof: "Green roof", trees: "Trees and hedges", water: "Watering and water", other: "Other, or not sure yet" } },
        commune: { label: "Municipality of the project", other: "Another municipality" },
        size: { label: "Approximate size", options: { xs: "Under 100 m²", s: "100 to 300 m²", m: "300 to 1,000 m²", l: "Over 1,000 m²", unknown: "I don’t know" } },
        budget: { label: "Indicative budget (excl. VAT)", lt: "Under {max}", range: "{min} to {max}", gt: "Over {min}", unknown: "Not sure yet" },
        timing: { label: "When would you like to start?", options: { asap: "As soon as possible", m3: "Within 3 months", m6: "Within 6 months", flexible: "I’m flexible" } },
        description: { label: "Describe your project", placeholder: "The slope, the exposure, what you would like to change…" },
        photos: { label: "Photos of the garden (optional)", help: "Up to 5 photos (JPEG, PNG or WebP). They are reduced automatically before sending.", add: "Add photos", selectedOne: "1 photo ready", selectedOther: "{n} photos ready", remove: "Remove the photo" },
        name: { label: "Name", placeholder: "First name Last name" },
        email: { label: "Email", placeholder: "you@example.ch" },
        phone: { label: "Phone (optional)", placeholder: "079 000 00 00" },
        consent: { label: "I agree that this information is used to answer my request, in accordance with the", linkLabel: "privacy policy" },
      },
      honeypot: "Do not fill in this field",
      submit: "Send my request",
      sending: "Sending…",
      success: { title: "Request received", text: "Thank you! We will get back to you within three working days." },
      simulation: "Demonstration: no data was sent or stored.",
      error: "Sending failed. Please try again in a moment or write to us by email.",
      errors: {
        required: "Please make a choice.",
        name: "Enter your name (2 characters minimum).",
        email: "Enter a valid email address.",
        phone: "Enter a valid Swiss number, for example 079 123 45 67.",
        description: "Describe your project in a few sentences (10 characters minimum).",
        consent: "You must agree in order to send your request.",
        photoType: "Only JPEG, PNG or WebP files are accepted.",
        photoSize: "The photos are too large: choose fewer or smaller files.",
        photoCount: "5 photos at most.",
      },
    },
  },

  serviceLabels: {
    "includes": "What we do",
    "tips": "Good to know",
    "faq": "Questions about this service",
    "rules": "Rules to know",
    "source": "Source",
    "others": "Our other services"
  },

  rules: {
    "title": "Rules to know",
    "intro": "A few Swiss and Lausanne rules that concern your garden. Summaries based on the official sources shown; if in doubt, check with your municipality.",
    "checked": "Sources consulted on 5 October 2026.",
    "items": {
      "laurel": {
        "title": "Cherry laurel: sale banned since 2024",
        "text": "Since 1 September 2024, cherry laurel is one of the invasive alien plants that may no longer be sold, given away or imported in Switzerland (Ordinance on the Release of Organisms into the Environment, annex 2.2). Existing hedges may stay, with a duty to prevent them from spreading.",
        "source": "FOEN — rules on invasive alien plants"
      },
      "felling": {
        "title": "Felling a tree: permit needed in Lausanne",
        "text": "In Lausanne, felling a protected tree must be authorised by the City before any work, and compensatory planting may be required. Each municipality has its own rules: we check them with you before we start.",
        "source": "City of Lausanne — tree felling request"
      },
      "nesting": {
        "title": "Hedges and bird nests",
        "text": "Nesting birds are protected. BirdLife Switzerland recommends not cutting hedges and shrubs from April to July, except branches that block the way, and keeping heavy pruning for October to March.",
        "source": "BirdLife Switzerland"
      },
      "herbicides": {
        "title": "No herbicides on hard surfaces",
        "text": "In Switzerland, herbicides are banned on roads, paths, squares, terraces and roofs, including for private individuals (Chemical Risk Reduction Ordinance, annex 2.5). These surfaces are weeded by hand or by machine.",
        "source": "FOEN — fact sheet on the herbicide ban"
      },
      "lavaux": {
        "title": "Lavaux, a World Heritage site",
        "text": "The Lavaux vineyard terraces, between Lausanne and Chillon Castle, have been on the UNESCO World Heritage List since 2007: a landscape of walls and terraces shaped over centuries to farm a steep slope.",
        "source": "UNESCO — Lavaux, Vineyard Terraces"
      },
      "subsidy": {
        "title": "Grants for nature in the garden",
        "text": "The City of Lausanne offers grants for nature-friendly features in private gardens and at the foot of buildings. Conditions and amounts are set by the City: check its page before starting the project.",
        "source": "City of Lausanne — grants for nature features"
      }
    }
  },

  serviceDetails: {
    "creation": {
      "seoTitle": "Garden design in Lausanne, on a slope or in the city",
      "seoDescription": "Garden design in Lausanne: site survey, plan, earthworks, paths, native planting and turfing, from the first sketch to maintenance. Free site visit and quote.",
      "intro": [
        "A successful garden starts with a careful reading of the site: the slope, the exposure, the soil and the view of the lake. We start from there, and from how you want to live outdoors.",
        "We draw a simple plan, choose plants suited to Lausanne’s climate and carry out the whole project, from earthworks to the last plant."
      ],
      "includes": [
        "Site survey and sketch",
        "Planting plan and plant selection",
        "Earthworks, drainage and topsoil",
        "Paths, steps and small masonry",
        "Planting, turfing and mulching"
      ],
      "tips": [
        "Autumn is the best season for planting trees and shrubs; the project itself can be prepared all year round.",
        "You receive a simple maintenance plan at the end of the work."
      ],
      "rules": [
        "subsidy",
        "laurel"
      ],
      "faq": [
        {
          "question": "How long does a garden project take?",
          "answer": "For a small garden, allow one to two weeks on site; for a sloping garden with walls, rather three to six weeks. The quote includes the schedule."
        },
        {
          "question": "Can some existing plants be kept?",
          "answer": "Yes. During the visit we spot what is worth keeping or moving, and we include it in the plan."
        }
      ]
    },
    "maintenance": {
      "seoTitle": "Garden maintenance in Lausanne, year-round or one-off",
      "seoDescription": "Garden maintenance in Lausanne: hedge trimming outside nesting season, herbicide-free weeding, mulching, mowing and seasonal follow-up, year-round or one-off.",
      "intro": [
        "A well-kept garden needs less work over time. We come by each season to prune, weed, mulch, plant and check that everything is thriving.",
        "The rhythm is agreed with you: one visit per season, a year-round plan or one-off jobs."
      ],
      "includes": [
        "Pruning shrubs and hedges",
        "Hand weeding and mulching",
        "Mowing and lawn care",
        "Leaf collection and composting",
        "Checking the irrigation"
      ],
      "tips": [
        "We trim hedges outside the nesting season.",
        "No herbicides on paths and terraces: we weed by hand or by machine."
      ],
      "rules": [
        "nesting",
        "herbicides"
      ],
      "faq": [
        {
          "question": "Do I need a year-round contract?",
          "answer": "No. You can ask for a one-off visit; regular follow-up does, however, let each job be done at the right time."
        },
        {
          "question": "Do you take the green waste away?",
          "answer": "Yes, we take it to a composting facility. Waste from invasive plants is handled separately so that it does not spread."
        }
      ]
    },
    "drystone": {
      "seoTitle": "Dry-stone walls and garden steps in Lausanne and Lavaux",
      "seoDescription": "Dry-stone walls, retaining walls and garden steps in Lausanne and Lavaux: construction, restoration and drainage to hold the slope. Free site visit and quote.",
      "intro": [
        "On a slope, the wall is the backbone of the garden. A dry-stone wall, built without mortar, lets water through and shelters plants and small wildlife.",
        "We build and restore low walls, steps and retaining walls, dry-laid or mortared depending on height and loads."
      ],
      "includes": [
        "Low walls and retaining walls",
        "Stone steps and stairs",
        "Restoration of existing walls",
        "Drainage behind the walls",
        "Rock-garden plants in the joints"
      ],
      "tips": [
        "Beyond a certain height, a retaining wall may require an engineer’s calculation and a permit: we check this before quoting."
      ],
      "rules": [
        "lavaux"
      ],
      "faq": [
        {
          "question": "Is a dry-stone wall strong?",
          "answer": "Yes, if it has good foundations, leans slightly into the slope and is drained. Well built, it lasts for decades and can be repaired stone by stone."
        },
        {
          "question": "Can you plant in a wall?",
          "answer": "Yes: the joints of a dry-stone wall host rock-garden plants that love sun and poor soil."
        }
      ]
    },
    "greenroof": {
      "seoTitle": "Green roofs in Lausanne: sedum and dry meadow roofs",
      "seoDescription": "Green roofs in Lausanne: sedum and dry meadows on flat roofs and terraces, once an engineer has checked the load. Herbicide-free maintenance. Free quote.",
      "intro": [
        "A green roof holds back part of the rainwater, cools the roof in summer and gives insects a refuge.",
        "We install extensive green roofs (sedum, dry meadow) on flat roofs and terraces, once the permissible load and waterproofing have been checked."
      ],
      "includes": [
        "Feasibility with your architect or engineer",
        "Drainage layers and substrate",
        "Sedum, perennials and dry meadows",
        "Annual maintenance"
      ],
      "tips": [
        "The roof load must be validated by a professional before any installation.",
        "Herbicides are banned on roofs: maintenance is done by hand."
      ],
      "rules": [
        "herbicides"
      ],
      "faq": [
        {
          "question": "Can my roof carry a green roof?",
          "answer": "It depends on the structure. An extensive green roof is light, but the load must always be validated by an engineer or architect before the work."
        },
        {
          "question": "How much maintenance is needed?",
          "answer": "Little: one or two visits a year to remove unwanted plants, check the drains and fill in sparse areas."
        }
      ]
    },
    "trees": {
      "seoTitle": "Native trees and hedges in Lausanne: planting, pruning",
      "seoDescription": "Planting and pruning native trees and hedges in Lausanne, replacing cherry-laurel hedges, advice on tree-felling permits. Free site visit and quote.",
      "intro": [
        "Trees and hedges structure the garden, give shade and shelter wildlife. We plant, prune and replace them when needed.",
        "We favour native species (hornbeam, dogwood, wayfaring tree, wild privet, field maple) for varied, lively hedges."
      ],
      "includes": [
        "Planting trees and hedges",
        "Formative and maintenance pruning",
        "Replacing cherry-laurel hedges",
        "Help with permit applications"
      ],
      "tips": [
        "Before felling a tree, check with your municipality: in Lausanne, protected trees may only be felled with a permit."
      ],
      "rules": [
        "felling",
        "laurel",
        "nesting",
        "subsidy"
      ],
      "faq": [
        {
          "question": "Do I need a permit to fell a tree?",
          "answer": "Often, yes. In Lausanne, felling a protected tree must be authorised by the City. We help you prepare the application."
        },
        {
          "question": "Do I have to remove my cherry-laurel hedge?",
          "answer": "No, existing hedges may stay. But cherry laurel may no longer be sold in Switzerland since 2024: a good opportunity to switch to a native hedge."
        }
      ]
    },
    "water": {
      "seoTitle": "Drip irrigation and rainwater harvesting in Lausanne",
      "seoDescription": "Water-saving irrigation in Lausanne: drip systems, timers, rainwater harvesting and drainage for waterlogged ground, with plants that need little water.",
      "intro": [
        "Watering just enough, in the right place, is good for the plants and for the water bill.",
        "We install drip irrigation, rainwater tanks and drainage for ground that holds too much water."
      ],
      "includes": [
        "Drip irrigation and timers",
        "Rainwater harvesting",
        "Drainage and surface water",
        "Plants that need little water"
      ],
      "tips": [
        "A thick mulch greatly limits evaporation in summer."
      ],
      "rules": [],
      "faq": [
        {
          "question": "Does drip irrigation suit the whole garden?",
          "answer": "It works very well for borders, hedges and vegetable beds. For a lawn, sprinklers remain more suitable."
        },
        {
          "question": "Can you water with rainwater?",
          "answer": "Yes, it is even ideal for plants. A buried tank or a water butt connected to the downpipes is often enough."
        }
      ]
    }
  },

  projectSeo: {
    "terraces": {
      "seoTitle": "Terraced garden in Chailly, Lausanne — example project",
      "seoDescription": "Illustrative example: a slope of about 30% in Lausanne held by four dry-stone terraces, a staircase, drainage and hardy perennials that bind the soil."
    },
    "cityGarden": {
      "seoTitle": "Small city garden in Sous-Gare, Lausanne — example project",
      "seoDescription": "Illustrative example: an 85 m² garden in the shade of buildings in Sous-Gare, with loosened soil, shade plants, a small pond and timber seating."
    },
    "dryGarden": {
      "seoTitle": "Dry garden near the lake in Pully — example project",
      "seoDescription": "Illustrative example: a dry garden in full sun in Pully, Mediterranean perennials and grasses on gravel, with drip irrigation for the first two summers."
    },
    "hedge": {
      "seoTitle": "Native hedge in Épalinges, near Lausanne — example project",
      "seoDescription": "Illustrative example: a cherry-laurel hedge in Épalinges replaced by a mixed hedge of native species, more varied and more useful to birds and insects."
    }
  },

  notFound: { seo: { title: "Page not found — Atelier Molasse", description: "This page does not exist or has been moved." }, title: "Page not found", text: "This page does not exist or has been moved.", back: "Back to home page" },
};
