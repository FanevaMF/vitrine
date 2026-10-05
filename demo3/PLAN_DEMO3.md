# Plan détaillé — demo3 « paysagiste à Lausanne » (Suisse)

> Version 0.1 — 5 octobre 2026
> Métier, pays et ville **validés** (V32). Tout le reste est **proposé** (voir § 2) et sera consigné dans [decision.md](../decision.md) au fil des validations.
> Références : [Cahier des charges](../CAHIER_DES_CHARGES.md) · [Règles de design](../REGLES_DE_DESIGN.md) · [Décisions](../decision.md) · [Plan demo1](../demo1/PLAN_DEMO1.md) · [Plan demo2](../demo2/PLAN_DEMO2.md)
> Cases : ☐ à faire · ☑ fait

---

## 1. Rôle de demo3

Troisième démo de l'offre, avec trois objectifs :

1. **Ouvrir la Suisse** : CHF, `fr-CH`, IDE (`CHE-xxx.xxx.xxx`), TVA suisse, Impressum, nLPD, numéro de téléphone suisse. Pour la première fois, le pays devient vraiment un **paramètre** (principe n° 2) et n'est plus seulement prévu dans le code.
2. **Montrer un troisième type de site.** `demo1` pousse à **appeler** (urgence) et `demo2` à **réserver** (expérience). `demo3` doit donner **confiance par les réalisations** : portfolio de projets, savoir-faire et rythme des saisons, puis **demande de devis avec photos**.
3. **Prouver qu'on sait faire un design radicalement différent** à partir du même socle (§ 4).

| Élément | Valeur |
|---|---|
| Entreprise | **Atelier Molasse**, paysagiste fictif à Lausanne (V34) |
| Pays / langues | Suisse · CHF · **français (défaut), anglais, allemand** (V37) · `fr-CH`, `en-CH`, `de-CH` · architecture : [ARCHITECTURE_I18N.md](ARCHITECTURE_I18N.md) |
| Zone | Lausanne et l'agglomération (Pully, Lutry, Épalinges, Prilly, Renens, Le Mont-sur-Lausanne, Belmont…), Lavaux, Morges : liste exacte à valider |
| Téléphone | **Pas de plage fictive officielle en Suisse** (voir D3-3 et C1) |
| Légal | Impressum (LCD art. 3 al. 1 let. s), nLPD, IDE et n° TVA fictifs signalés comme tels : **bases à faire valider** |
| Indexation | `noindex` (`settings.indexable = false`), bandeau démo |
| Formulaire | Devis avec photos, mode simulation (P11) |
| Hébergement | Vercel, projet relié au sous-dossier `demo3` (V10, V13) |

**Ce qu'on s'interdit (démo fictive)**
- Aucun label, certificat ni affiliation présenté comme réel (CFC, JardinSuisse, Label Nature & Économie, Minergie…). Si besoin, mention « exemple » visible.
- Aucun avis présenté comme réel ; pas de `Review` / `AggregateRating` (T15).
- Aucune réalisation présentée comme un vrai chantier à une vraie adresse : les projets portent un **quartier**, jamais une adresse, et un badge « Exemple illustratif » (comme `demo1`).
- Aucun prix « ferme » : seulement des fourchettes indicatives, marquées comme telles.
- Aucune subvention ni règle communale affirmée sans source vérifiée et datée.

---

## 2. Décisions à prendre

| # | Décision | Recommandation | Bloque |
|---|---|---|---|
| D3-1 | ☑ **« Atelier Molasse »** (V34) — ancien énoncé : nom fictif de l'entreprise | Court, végétal ou minéral, sans nom de lieu réel qui ferait doublon. Pistes : **« Atelier Mousse »**, « Ramure », « Strates Paysage », « Sauge & Molasse ». Recherche web d'homonymes avant validation (registre du commerce vaudois, Zefix) | Phase 3 |
| D3-2 | ☑ Direction visuelle : concept A + hero et « planches » de B (V36) — voir § 4.4 | Phase 4 |
| D3-3 | Téléphone fictif | L'OFCOM ne réserve **aucune** plage aux fictions et recommande des numéros **trop courts d'un chiffre ou plus**, avec un indicatif inutilisé. Proposé : un numéro volontairement trop court, marqué « fictif », et en mode démo un bouton « Appeler » qui ouvre une fenêtre « Numéro fictif » au lieu d'un `tel:` | Phase 3 |
| D3-4 | Point de départ du code (lié à P8) | Copier **`demo2`**, le plus générique (sections dans la config, `theme.style`, `apiGuard`), et réintégrer depuis `demo1` le devis avec photos et le slider avant/après | Phase 1 |
| D3-5 | Portrait du ou des paysagistes | Pas de visage : mains dans la terre, silhouette de dos, outils (cadre de V22) | Phase 5 |
| D3-6 | Prix indicatifs | Fourchettes en CHF HT avec la mention « indicatif, sur devis » ; sinon aucun prix | Phase 3 |
| D3-7 | Contenu local réglementaire (néophytes, abattage, haies) | Oui, c'est un vrai atout SEO, mais **chaque affirmation sourcée** (sites officiels de la Confédération, du canton de Vaud ou de la Ville de Lausanne) et datée dans le code | Phase 3 |

---

## 3. Phases

### Phase 1 — Socle copié depuis demo2
**Agent :** `vitrine-architecture` · **Dépend de :** D3-4 · **Durée :** 0,5 jour

- ☑ Copier `demo2` sans `node_modules`, `.next`, `tsconfig.tsbuildinfo` ni `public/images` (05/10/2026)
- ☑ `npm install` ; build, lint et `tsc` verts **avant** toute modification (05/10/2026)
- ☐ Retirer toute trace du restaurant hors `site.config.ts` (table tournante, carte, réservation : on garde les composants génériques et on retire les sections de la config)
- ☐ Réintégrer depuis `demo1` : formulaire de devis avec photos, slider avant/après ; les rebrancher sur `lib/apiGuard.ts` (T23)
- ☑ Ouvrir `demo3/JOURNAL_DUPLICATION.md` : chaque changement **de code** y est noté (il alimente P8)

---

### Phase 2 — Suisse comme paramètre + nouveaux modules ☑ (terminée le 05/10/2026, sauf plantes et photos des projets)
**Agent :** `vitrine-architecture` · **Durée :** 1 à 1,5 jour

**2a. Pays = CH, sans code spécifique dans les composants**
- ☑ `settings` : `country: "CH"`, `currency: "CHF"`, `timeZone: "Europe/Zurich"` ; langues dans `i18n/config.ts` (05/10/2026)
- ☑ **Multilingue FR / EN / DE** (V37, T34–T38) : `app/[lang]`, `proxy.ts`, adresses traduites, contenu par langue typé, `hreflang`, sélecteur de langue, sitemap par langue — voir [ARCHITECTURE_I18N.md](ARCHITECTURE_I18N.md)
- ☐ `lib/format.ts` : relire et tester la branche CH déjà prévue (T8). Prix (`Intl` `fr-CH` ; vérifier le séparateur de milliers obtenu et la forme « CHF 1 200.– » usuelle), téléphone (E.164 `+41`, affichage `021 xxx xx xx`), NPA à 4 chiffres, adresse « Rue, NPA Localité »
- ☐ Identifiants légaux : IDE `CHE-xxx.xxx.xxx` (+ `TVA` ou `MWST`) au lieu du SIRET, piloté par `settings.country`
- ☑ (base) Pages légales : `/impressum` et `/protection-des-donnees` en 3 langues (bases à faire valider). ☐ Choix par pays dans le code (aujourd'hui : routes `legal` et `privacy` fixes, texte de la langue)
- ☐ (ancien énoncé) Pages légales choisies par pays : `/impressum` et `/protection-des-donnees` (nLPD) au lieu de `/mentions-legales` et `/confidentialite`
- ☐ Consentement du formulaire : texte nLPD (finalité, durée, droit d'accès), données éventuellement hébergées hors de Suisse (Vercel, Resend) **signalées**
- ☐ Vocabulaire suisse romand dans la config, pas dans le code : « offre / devis », « natel » évité (on écrit « mobile »), « septante / nonante » si des nombres sont écrits en lettres

**2b. Nouveaux modules génériques (sections optionnelles, T20)**
| Module | Contenu |
|---|---|
| `projects` | Réalisations : titre, quartier, type, surface, durée, défi, solution, végétaux, galerie, avant/après facultatif, badge « Exemple illustratif » |
| `seasons` | Calendrier du jardin : 4 saisons, pour chacune les travaux proposés, les conseils, une photo et un appel « Planifier » |
| `plants` | Palette végétale : fiches de plantes indigènes ou adaptées (nom français et latin, exposition, intérêt pour la faune, saison d'intérêt) |
| `area` | Zone d'intervention : liste des communes, carte SVG maison stylisée (aucune tuile externe), délais de déplacement |
| `process` | Méthode en 4 étapes : visite, esquisse, chantier, suivi |
| `services` | Repris de `demo1` : `/prestations/[slug]` avec `generateStaticParams` |

- ☐ Routes proposées (sans accents) : `/`, `/prestations`, `/prestations/[slug]`, `/realisations`, `/realisations/[slug]`, `/calendrier-du-jardin`, `/zone-intervention`, `/atelier` (à propos), `/devis`, `/contact`, `/impressum`, `/protection-des-donnees`, `404`
- ☑ (05/10/2026) **Devis** — fait, voir T46 ; ancien énoncé : (schéma zod partagé client/serveur, le serveur fait foi) : type de projet, commune (liste issue de `area`), surface approximative, budget (fourchettes CHF), échéance, description, jusqu'à 5 photos ≤ 5 Mo au total, coordonnées, consentement nLPD ; honeypot, jeton signé, délai 3 s, limite de débit, plafond de taille (T18, T19, T23)
- ☐ (non fait : 4 projets seulement, le filtre n'est pas utile) Filtre des réalisations par type (jardin, terrasse et muret, toiture végétalisée, entretien) : **liens d'URL** (`?type=`) rendus statiquement ou filtre client léger, contenu complet visible sans JS

---

### Phase 3 — Contenu ☑ (05/10/2026, T51 ; reste : relecture native EN/DE et relecture juridique des règles)
**Dépend de :** D3-1, D3-3, D3-6, D3-7 · **Durée :** 1 à 1,5 jour

- ☐ `settings.schemaType` : `HomeAndConstructionBusiness` (schema.org n'a pas de type « paysagiste »), `additionalType` vers la notion de paysagisme ; pas de `Review`
- ☐ **Prestations (6)** : création de jardin · entretien à l'année · terrasses, murets et pierre sèche · toitures et façades végétalisées · plantation et taille d'arbres · arrosage et gestion de l'eau
- ☐ **Réalisations (6 à 8)** liées à de vrais types de terrain lausannois, sans adresse :
  - jardin en pente avec terrasses (quartiers sur la pente : Chailly, Sallaz)
  - petit jardin de ville (Sous-Gare)
  - toiture végétalisée sur un immeuble (Flon / Malley)
  - jardin sec bord de lac (Pully, Lutry)
  - remplacement d'une haie de laurier-cerise par une haie indigène
  - entretien d'un parc de copropriété
- ☐ **Ancrage local réel**, chaque point sourcé et daté :
  - relief : Lausanne s'étage du lac à la forêt, avec plusieurs centaines de mètres de dénivelé (chiffres exacts à vérifier) → terrasses, drainage, accès difficiles
  - Lavaux (UNESCO, 2007) et ses murs de vigne : savoir-faire de la pierre sèche
  - climat : lac Léman, bise, gel en hauteur → choix des végétaux par altitude
  - **néophytes envahissantes** : interdiction de vente de certaines espèces (dont le laurier-cerise) depuis la révision de l'ordonnance sur la dissémination dans l'environnement, **à vérifier sur admin.ch**
  - abattage d'arbres soumis à autorisation communale à Lausanne, **à vérifier sur lausanne.ch**
  - taille des haies et nidification des oiseaux (période conseillée), **à vérifier**
- ☐ **Calendrier du jardin** : travaux par saison (taille de fin d'hiver, plantations d'automne, paillage, arrosage d'été…)
- ☐ **FAQ (8 à 10)** : faut-il une autorisation pour abattre un arbre ? meilleure saison pour planter ? entretien à l'année ou ponctuel ? jardin en pente ? remplacer une haie de laurier ? devis gratuit ? délais ? zone d'intervention ?
- ☐ Fourchettes de prix indicatives HT (D3-6), TVA suisse au taux en vigueur, **à vérifier** au moment de la rédaction
- ☐ Coordonnées : adresse fictive (rue réelle mais **sans numéro existant**, ou rue inventée, à trancher), IDE et n° TVA fictifs signalés, téléphone selon D3-3

---

### Phase 4 — Identité visuelle (rupture avec demo1 et demo2)
**Agent :** `vitrine-design` · **Dépend de :** D3-2 · **Durée :** 2 jours

Voir le § 4 ci-dessous. Étapes :
- ☐ 3 maquettes HTML animées (accueil, partie haute + 2 sections), comme pour `demo2`
- ☐ Choix du porteur du projet → consigné en V dans `decision.md`
- ☑ (accueil, 05/10/2026) En-tête pilule flottante, hero « planche d'herbier » (§ 4.4), bandeau de preuves, planches de l'atelier, sélecteur de saisons, réalisations en défilement, pied de page à courbes de niveau, bouton lime à contour. ☐ Reste : pages intérieures, photos à la place des illustrations, revue 360 / 768 / 1024 / 1280 / 1920 px, Lighthouse
- ☐ Nouvelles options de `theme.style` (aucune couleur ni forme en dur dans les composants) : `shape: "organic"`, `header: "floating"`, `hero: "strata"`, `footer: "map"`, `cards: "bento"`, `motion: "terrain"`
- ☐ Contrastes **calculés** et consignés dans `theme` (≥ 4,5:1 texte, ≥ 3:1 composants)
- ☐ Revue visuelle 360 / 768 / 1024 / 1280 / 1920 px, clair uniquement (pas de mode sombre en V1)

---

### Phase 5 — Images ☑ (12 photos intégrées le 05/10/2026, V38 ; saisons = illustrations)
**Dépend de :** validation de la liste · en parallèle de la phase 4

- ☐ **Liste présentée avant tout téléchargement** (fichier, photographe, banque, URL, taille)
- ☐ Besoins (≈ 16 à 20 visuels) :
  | Usage | Sujet |
  |---|---|
  | Hero | Jardin en terrasses dans la lumière rasante, lac ou relief en fond si possible (sans paysage reconnaissable faussement attribué à un chantier) |
  | Prestations (6) | Une photo par prestation : pierre sèche, plantation, toiture végétale, taille, arrosage, entretien |
  | Réalisations | 2 à 3 photos par projet + 2 paires avant/après **illustratives** |
  | Saisons (4) | Même type de jardin au printemps, en été, en automne et en hiver |
  | Atelier | Mains et outils, sans visage (D3-5) |
  | Plantes | Gros plans de végétaux indigènes (6 à 8) |
- ☐ Étalonnage commun : naturel, légèrement froid, ombres vertes, aucune saturation « carte postale »
- ☐ ≤ 150 Ko, AVIF/WebP, `alt` en français, `public/images/CREDITS.md` ; `og-image` et favicon générés depuis la config

---

### Phase 6 — SEO ◐ (titles et descriptions 60/60 conformes, T52 ; restent : Lighthouse, vérification des JSON-LD dans un validateur)
**Agent :** `vitrine-seo` · **Durée :** 1 jour

- ☐ Cibles : « paysagiste Lausanne », « entretien jardin Lausanne », « création jardin Vaud », « mur en pierre sèche Lavaux », « toiture végétalisée Lausanne », « paysagiste + commune »
- ☐ Une page `/prestations/[slug]` par intention ; **pas de pages « commune » en copier-coller** : une seule page `/zone-intervention` au contenu riche
- ☐ Titles 50–60, descriptions 140–160 (mesurés par script), un seul `h1`, canonicals absolues, sitemap, `hreflang` `fr-CH` (préparation du bilingue)
- ☐ JSON-LD : `HomeAndConstructionBusiness` (`areaServed` = liste de communes, `geo`, horaires, `priceRange`), `Service` par prestation, `CreativeWork` ou `ImageGallery` pour les réalisations, `FAQPage`, `BreadcrumbList` ; aucun `Review`
- ☐ Pages Impressum et nLPD : **bases à faire valider** (C2)

---

### Phase 7 — Sécurité et performance
- ☐ En-têtes (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), `npm audit`
- ☐ Budget JS : la page d'accueil ne charge que les îlots client (menu, sélecteur de saisons, avant/après, formulaire)
- ☐ Galerie et réalisations en chargement différé ; seul le hero est prioritaire

### Phase 8 — Tests
- ☐ Vitest : formats CH (prix, téléphone, NPA, IDE), schéma du devis (communes, budget, photos), saisons, génération des routes
- ☐ Playwright : devis (succès, erreurs, honeypot, photo trop lourde), filtre des réalisations, sélecteur de saisons au clavier, menu mobile, avant/après au clavier
- ☐ axe sur toutes les routes, Lighthouse CI mobile

### Phase 9 — Déploiement
- ☐ Projet Vercel sur `demo3/`, `noindex` vérifié en production (meta + `X-Robots-Tag`, T17)

### Phase 10 — Documentation et report
- ☐ README, journal de duplication, liste des améliorations à reporter dans `demo1` et `demo2` (formats CH, nouveaux `theme.style`)

---

## 4. Direction artistique (proposée, D3-2)

### 4.1 Ce qui doit changer par rapport aux deux premières démos

| | demo1 — plombier, Lyon | demo2 — restaurant, Marseille | **demo3 — paysagiste, Lausanne** |
|---|---|---|---|
| Ambiance | Artisan rassurant, urgence | Maison éditoriale, luxe calme | **Vivant, tactile, « terrain »** : un atelier qui façonne la pente |
| Palette | Marine + orange `#C2410C` | Ivoire `#F6F2EA` + encre `#161513` | **Vert sapin `#14302A` + brume `#EEF1E9` + accent lime `#C9F26B`** |
| Polices | Montserrat / Inter | Cormorant Garamond / Jost | **Bricolage Grotesque** (titres, grotesque expressive variable) / **Instrument Sans** (texte) |
| Formes | Cartes arrondies classiques | Angles droits, filets | **Organiques** : arches et « feuilles » (un angle très arrondi), boutons pilule, grille bento |
| En-tête | Classique, logo à gauche | Logo centré entre les liens | **Pilule flottante** qui se détache au défilement |
| Hero | Photo + 2 boutons + preuves | Photo plein écran qui se resserre (horizon) | **« Strates »** : la photo se découvre en terrasses (§ 4.2) |
| Section signature | Compteurs, avant/après | Table tournante | **Sélecteur de saisons** + bento des réalisations |
| Pied de page | Colonnes | Éditorial, grand nom | **Carte stylisée** de la zone d'intervention en courbes de niveau |
| Mouvement | Révélations, compteurs | Lent, rideaux, parallaxe | **Organique** : glissements par strates, légère dérive des courbes de niveau |

### 4.2 Concept recommandé : « Courbes de niveau »

L'idée vient de la ville : Lausanne est **une ville en pente**, étagée du lac à la forêt, et le paysagiste y travaille surtout des **terrasses**. Tout le site reprend ce motif : strates, courbes de niveau, altitude.

**Palette** (contrastes calculés le 05/10/2026, WCAG 2.1)
| Rôle | Couleur | Contraste |
|---|---|---|
| `brand` (fonds sombres, titres) | Vert sapin `#14302A` | 12,38:1 sur la brume |
| `bg` | Brume `#EEF1E9`, plus froide que l'ivoire de `demo2` | — |
| `bgAlt` | Lichen `#E1E7DA` | texte 12,39:1 |
| `surface` | Blanc `#FFFFFF` | — |
| `text` | `#1A2621` | 13,70:1 sur la brume |
| `textMuted` | `#4E5E56` | 6,01:1 (brume), 5,44:1 (lichen), 6,86:1 (blanc) |
| `brand600` (liens) | `#2D5A4C` | 6,87:1 sur la brume |
| **`accent`** (actions uniquement) | **Lime `#C9F26B`**, texte sapin dessus | 11,03:1 ; survol `#B5E04F` 9,25:1 |
| `border` | `#C7D1C2` | décoratif |

> ⚠️ Le lime sur la brume ne fait que 1,12:1. Sur fond clair, le bouton principal reçoit donc un **contour sapin de 1,5 px** (12,38:1, WCAG 1.4.11). Sur fond sapin, le lime ressort seul (11,03:1). Le lime n'est **jamais** utilisé pour du texte sur fond clair.

**Typographie**
- Titres : Bricolage Grotesque variable (axes graisse et largeur), très grand (`clamp(3rem, 9vw, 8.5rem)`), interlignage serré, une partie du titre en italique ou plus étroite pour le rythme
- Texte : Instrument Sans, 17–18 px, interligne 1,6
- Chiffres tabulaires pour les surfaces, altitudes et durées des réalisations (« 640 m² · 4 semaines · 520 m d'altitude »)
- Les deux polices sont chargées via `next/font` (auto-hébergées, aucun appel à Google côté visiteur) ; disponibilité en variable **à vérifier** (T33)

**Formes et matières**
- Photos en **arche** (haut arrondi) ou en **feuille** (`border-radius` sur deux angles opposés)
- Cartes bento de tailles variées (1×1, 2×1, 1×2), rayon 28 px, sans ombre ou avec une ombre très douce et verte
- Décor : **courbes de niveau en SVG** (fichier statique léger, `aria-hidden`), en fond du hero, des intertitres et du pied de page
- Grain très léger (SVG `feTurbulence` en image de fond, statique) pour la sensation « papier topographique »
- Étiquettes d'altitude en sur-titre : `372 m · Ouchy` → `495 m · Centre` → `870 m · Chalet-à-Gobet` (**altitudes à vérifier**) pour numéroter les sections, en écho aux I, II, III de `demo2` mais propres à la ville

**Hero « Strates »**
- Grande photo de jardin en terrasses, cadrée en arche sur ordinateur et pleine largeur sur mobile
- À l'arrivée, 4 bandes horizontales de couleur brume glissent (`transform`) pour découvrir la photo **par terrasses**, du bas vers le haut, en 700 ms au total. La photo est peinte dès le départ : seules les bandes bougent, le LCP n'attend pas (**à mesurer**)
- Titre géant en deux lignes (exemple : « Des jardins / qui tiennent la pente »), sur-titre « Paysagiste à Lausanne · Exemple illustratif »
- Boutons : « Demander un devis » (lime) et « Voir les réalisations » (texte + flèche)
- Badge rond qui tourne lentement (« Création · Entretien · Pierre sèche · ») avec bouton pause (T32)
- Sans JS ou avec mouvement réduit : photo et texte visibles d'emblée, aucune bande

**Sections de l'accueil (ordre proposé)**
1. Hero « Strates »
2. **Bandeau de preuves** : « Visite et devis gratuits · Zone : Lausanne + 15 km · Végétaux indigènes » (pas de chiffres inventés présentés comme réels)
3. **Prestations en bento** : 6 cartes de tailles différentes, photo en feuille, survol = la photo se décale légèrement et une flèche lime apparaît
4. **Sélecteur de saisons** (section signature) : 4 onglets accessibles (`role="tablist"`, flèches du clavier) ; la photo change en fondu, les travaux de la saison s'affichent, un indicateur circulaire montre la saison en cours (calculée côté serveur au build et mise à jour côté client)
5. **Réalisations** : défilement horizontal à la molette et au doigt (`scroll-snap`, aucun détournement du défilement), fiches avec surface, durée et altitude, badge « Exemple illustratif »
6. **Méthode en 4 étapes** : visite → esquisse → chantier → suivi, reliées par une courbe de niveau qui se dessine (en `transform: scaleX` sur un masque, pas en `stroke-dashoffset`)
7. **Palette végétale** : fiches de plantes indigènes, nom latin en italique
8. **Avant / après** (slider de `demo1`, exemple illustratif)
9. **FAQ**
10. **Appel final** sur fond sapin : grand titre, bouton lime, téléphone
11. **Pied de page « carte »** : courbes de niveau, lac stylisé, points des communes desservies (SVG maison, liens vers `/zone-intervention`), coordonnées, Impressum

**Mouvement** (jetons communs, `transform` et `opacity` seulement, `prefers-reduced-motion` respecté)
- Entrées : glissement vertical court avec un léger retard en cascade, « comme des strates »
- Courbes de niveau : dérive très lente (translation de quelques pixels liée au défilement, en CSS `animation-timeline`, sans JS), coupée en mouvement réduit
- Cartes : légère inclinaison au survol (`rotate` de 1°), jamais sur écran tactile
- Aucune boucle infinie sans bouton pause (WCAG 2.2.2)

**Mobile d'abord**
- Barre d'action en bas : « Devis » (lime, plein) + « Appeler » (contour), conformément à D3-3
- Bento en une colonne, réalisations en carrousel `scroll-snap`, saisons en onglets défilants
- En-tête pilule réduit au logo et au bouton du menu (`<dialog>`, T4)

### 4.3 Les trois maquettes à présenter

| | Concept | En bref | Risque |
|---|---|---|---|
| **A ⭐** | **Courbes de niveau** | Ci-dessus : sapin, brume, lime ; strates, arches, bento, carte topographique | Le lime doit rester rare pour garder son effet |
| B | Herbier | Papier crème plus froid, planches botaniques, étiquettes d'herbier, serif moderne (Fraunces) + mono ; accent bleu Léman `#1F4E79` | Trop proche, par sa serif, de l'esprit éditorial de `demo2` |
| C | Béton et mousse | Brutalisme doux : gris béton, typo condensée énorme, photos plein cadre, accent vert mousse ; grille stricte | Plus froid, moins rassurant pour un particulier |

---

### 4.4 Décision V36 : concept A enrichi de deux éléments de B

**Hero (remplace « Strates » seul)** — la planche d'herbier de B accueille la scène en terrasses de A.
- Une **planche** (carte claire, bords nets, deux rubans adhésifs en haut, légère rotation de 1,2°) se pose en arrivant : `translateY` + `rotate`, 1,4 s
- Dans la planche, la photo en terrasses (arche de A) se dévoile par **bandes** qui glissent (A)
- Par-dessus, une **plante indigène se dessine** : tige tracée, puis feuilles qui apparaissent une à une (B). Tracé en SVG ; pour respecter « seulement `transform` et `opacity` », la tige est révélée par un masque en `scaleY` (à tester) plutôt que `stroke-dashoffset`
- **Étiquette d'herbier** sous la photo : nom latin, nom français, exposition, floraison (ex. *Salvia pratensis* — sauge des prés). Les textes viennent de `site.config.ts`
- Titre géant, sur-titre `372 m`, boutons et badge rotatif avec pause : inchangés (A)
- Sans JS ou en mouvement réduit : planche posée, plante entièrement dessinée, aucune bande

**Section « Les planches de l'atelier » (remplace le bento de A)** — mêmes six prestations, présentées comme des spécimens.
- Carte claire avec ruban adhésif centré, rotation alternée de ±0,8°, qui se redresse et se soulève au survol
- Vignette dessinée en SVG (ou photo du projet), numéro « Planche 01 », nom de la prestation, **nom latin en italique** (ex. *Lapis siccus* pour la pierre sèche)
- Sur mobile : une colonne ; la rotation est supprimée sous 480 px pour ne pas déborder
- Cette section devient la page `/prestations` (grille complète) et l'accueil en montre les six
- Le nom latin est décoratif : il est marqué `lang="la"` et ne remplace jamais le nom français

**Ce qui n'est pas repris de B** : le bleu Léman (un seul accent : le lime), la police Fraunces et la police mono (A garde Bricolage Grotesque + Instrument Sans ; l'italique vient d'Instrument Sans), le calendrier en histogramme (le sélecteur de saisons de A reste la section signature).

---

## 5. Ordre

```
D3-4 ─► 1 (socle) ─► 2 (CH + modules) ─► 3 (contenu) ─┬─► 4 (design, D3-2) ─┐
                                                       └─► 5 (images) ───────┴─► 6 (SEO) ─► 7 ─► 8 ─► 9 ─► 10
```

Les maquettes de la phase 4 peuvent démarrer **dès maintenant**, en parallèle des phases 1 et 2 : elles ne dépendent pas du code.

## 6. Définition de « terminé »

Identique à `demo1` et `demo2` : build, lint, `tsc` et tests verts ; Lighthouse mobile Perf ≥ 90 / A11y ≥ 95 / BP ≥ 95 / SEO 100 ; LCP ≤ 2,5 s ; CLS ≤ 0,1 ; 0 erreur axe ; navigation clavier complète (onglets des saisons, slider, filtre) ; 0 image manquante ; devis testé de bout en bout en simulation ; formats suisses vérifiés ; déployé en `noindex` avec bandeau démo.

## 7. Risques et parades

| Risque | Parade |
|---|---|
| Numéro suisse fictif qui appartient à quelqu'un | Numéro trop court (recommandation de l'OFCOM), `tel:` désactivé en démo (D3-3) |
| Lime illisible sur fond clair | Contour sapin obligatoire, jamais de texte lime sur fond clair (§ 4.2) |
| Animation du hero qui retarde le LCP | Photo peinte d'emblée, seules les bandes bougent ; mesure Lighthouse avant validation |
| Règles locales (néophytes, abattage) erronées ou périmées | Sources officielles notées et datées ; formulation prudente (« renseignez-vous auprès de la commune ») |
| Photos de paysages reconnaissables présentées comme des chantiers | Réalisations marquées « Exemple illustratif » ; aucun lieu précis attribué à une photo de banque |
| Formats suisses incomplets dans `lib/format.ts` | Tests Vitest dédiés en phase 2, avant le contenu |
| Généralisation (CH, nouveaux `theme.style`) qui casse `demo1` / `demo2` | Options rétrocompatibles ; journal de duplication ; build des autres démos relancé après report |
| Poids des réalisations (beaucoup de photos) | Chargement différé, ≤ 150 Ko, `sizes` précis |
| Données personnelles hors de Suisse (Vercel, Resend) | Signalées dans la politique nLPD ; à faire valider (C2) |
