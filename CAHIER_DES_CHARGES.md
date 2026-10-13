# Cahier des charges — Création de sites vitrines référencés pour professionnels (FR · CH · BE)

> Version 1.0 — 2 octobre 2026
> Statut : à valider. Les points marqués **[À DÉCIDER]** attendent une réponse du porteur du projet.

---

## 1. Contexte et objectifs

### 1.1 Contexte
Proposer un **service de création de sites web vitrines** à des professionnels (artisans, indépendants, TPE/PME de services locaux) établis en **France, en Suisse et en Belgique**.

Le dossier `vitrine/` est **un seul projet Next.js** (V47, 13/10/2026) : le **site de l'offre** avec son **catalogue** de démos, et chaque **site de démonstration** sous son préfixe `/demo/<slug>`, avec son propre contenu, sa propre identité visuelle et son propre layout racine (polices et CSS isolés). Avant V47, chaque sous-dossier `demoN` était un projet autonome ; ces dossiers restent comme références jusqu'à leur suppression (P29). Détail : `docs/refonte/PLAN_REFONTE.md`.

| Dossier | Rôle | Métier / marché | État |
|---|---|---|---|
| `demo1` | Site de démonstration n°1 | Plombier à Lyon (France) — « Martin Plomberie » (fictif) | Contenu rédigé (`site.config.ts`), code à créer |
| `demo2` | Site de démonstration n°2 | Restaurant gastronomique à Marseille (France), fictif — validé (V16) ; autre métier mais **même pays** que `demo1` | Plan rédigé (`demo2/PLAN_DEMO2.md`) |

Les démos servent à **prouver la qualité et la reproductibilité** de l'offre auprès de prospects. Elles utilisent des données **fictives** et affichent un bandeau « site de démonstration ».

### 1.2 Objectifs métier
1. Disposer d'un **portfolio de démos** convaincantes, une par métier/marché, montrables à des prospects.
2. Pouvoir **livrer un site client en quelques jours** en dupliquant une démo et en changeant le contenu et les images.
3. Garantir pour chaque site livré :
   - un **bon référencement local** (Google, Google Maps) dans le pays visé ;
   - **plus de contacts** (appels et demandes de devis) ;
   - des **performances, une accessibilité et une conformité légale** irréprochables.

### 1.3 Objectifs mesurables (par site livré)
| Indicateur | Cible |
|---|---|
| Lighthouse mobile (Performance / Accessibilité / Bonnes pratiques / SEO) | ≥ 90 / ≥ 95 / ≥ 95 / 100 |
| LCP / CLS / INP (mobile, 75e centile) | ≤ 2,5 s / ≤ 0,1 / ≤ 200 ms |
| Poids de la page d'accueil (hors images différées) | ≤ 500 Ko |
| Erreurs axe-core (WCAG 2.1 AA) | 0 |
| Pages indexées après 30 jours | 100 % des pages du sitemap |
| Temps de duplication démo → site client | ≤ 1 jour de travail hors rédaction |

### 1.4 Hors périmètre (V1)
- Boutique en ligne, réservation avec paiement, espace client.
- CMS en back-office pour le client (le contenu est modifié par le prestataire dans `site.config.ts`).
- Blog (prévu en V2, voir § 12).
- Application mobile.

---

## 2. Cibles

### 2.1 Clients du service (ceux qui achètent le site)
Professionnels locaux : plombiers, électriciens, chauffagistes, couvreurs, menuisiers, peintres, serruriers, paysagistes, mais aussi coiffeurs, ostéopathes, cabinets, garages, restaurateurs.
- Peu de temps, peu de culture technique, besoin de **résultats concrets** (le téléphone sonne).
- Veulent un site **clé en main**, un prix clair, et une maintenance simple.

### 2.2 Visiteurs des sites (clients finaux des artisans)
- Surtout sur **mobile**, souvent en **urgence** (« fuite d'eau », « serrurier »).
- Cherchent : *Est-ce qu'il intervient chez moi ? Combien ça coûte ? Puis-je lui faire confiance ? Comment le joindre maintenant ?*
- Le site doit répondre à ces quatre questions en **moins de 10 secondes**.

---

## 3. Périmètre géographique et exigences par pays

Chaque site est conçu pour **un pays principal**. Le pays est un **paramètre du contenu** (`site.config.ts`), jamais du code.

### 3.1 Tableau comparatif

| Sujet | France | Suisse | Belgique |
|---|---|---|---|
| Indicatif / format | +33 · `04 65 71 23 45` | +41 · `022 555 01 23` (ex. Genève) | +32 · `02 555 01 23` (Bruxelles) ou mobile `04xx xx xx xx` |
| Devise | EUR (€) | CHF (affichage « CHF 120.– ») | EUR (€) |
| Format prix | `120 €` / `120 € TTC` | `CHF 120.–` / `CHF 120.– TVA incl.` | `120 €` / `120 € TVAC` |
| Identifiant légal | SIRET, RCS, TVA intracom. `FRxx` | IDE `CHE-123.456.789`, TVA `CHE-… TVA` | N° d'entreprise BCE `0123.456.789`, TVA `BE0123.456.789` |
| Mentions légales | LCEN (loi pour la confiance dans l'économie numérique) | Impressum (LCD, CO) | Loi du 11/03/2003, Code de droit économique (CDE) |
| Protection des données | RGPD + CNIL | nLPD (loi fédérale, en vigueur depuis 09/2023) | RGPD + APD/GBA |
| Cookies | Consentement CNIL (si traceurs non essentiels) | Information et opposition (nLPD) | Consentement APD |
| Assurance / garantie à afficher | Décennale (bâtiment), RC pro | RC entreprise, garanties SIA selon métier | Assurance décennale (obligatoire depuis 07/2018 pour le gros œuvre), RC pro |
| Langues | Français | FR, DE, IT selon canton | FR, NL, (DE) selon région |
| Format adresse | `12 rue X, 69003 Lyon` | `Rue X 12, 1204 Genève` (NPA 4 chiffres, canton) | `Rue X 12, 1000 Bruxelles` (code postal 4 chiffres) |
| Moteur de recherche | Google (~90 %) | Google (~93 %) | Google (~95 %) |
| Plage de numéros fictifs pour démos | `04 65 71 xx xx` (ARCEP) | `0xx 555 xx xx` (OFCOM, plage fiction) **[À VÉRIFIER]** | `02 555 xx xx` (plage fiction) **[À VÉRIFIER]** |

### 3.2 Conséquences techniques
- Le fichier de contenu contient un bloc `country: "FR" | "CH" | "BE"` et un `locale` (`fr-FR`, `fr-CH`, `fr-BE`, `de-CH`, `nl-BE`…).
- Les helpers de **formatage** (prix, téléphone, adresse, date) dépendent de `locale`/`country`.
- Les **pages légales** sont générées à partir d'un modèle par pays (voir § 8).
- Le JSON-LD utilise `addressCountry` et `areaServed` adaptés au pays.
- **Une seule langue par site en V1** (le français). La structure de routes doit permettre d'ajouter `/de`, `/nl` plus tard **sans refonte** (voir § 12).

---

## 4. Architecture d'un site (chaque dossier `demoN`)

> **Depuis V47** : l'arborescence ci-dessous décrit l'organisation d'un site, désormais répartie entre `sites/<slug>/` (config, composants, `lib/`), `app/(<slug>)/demo/<slug>/` (pages) et `public/demo/<slug>/` (images), dans un seul projet. Voir `docs/refonte/PLAN_REFONTE.md`.

### 4.1 Stack technique (imposée)
| Élément | Choix | Justification |
|---|---|---|
| Framework | **Next.js** (App Router), dernière version stable | SSG/ISR, métadonnées, performances |
| Langage | **TypeScript strict** | Sécurité du contenu typé |
| Style | **Tailwind CSS** | Rapidité, cohérence, poids faible |
| Validation | **Zod** | Formulaire de devis |
| Polices | `next/font` (auto-hébergées) | Pas de requête externe, bon CLS |
| Images | `next/image`, formats AVIF/WebP | Performance |
| Icônes | SVG inline ou `lucide-react` | Poids faible |
| Tests | Vitest, Playwright, axe-core, Lighthouse CI | Qualité avant mise en ligne |
| Hébergement | Vercel (par défaut) **[À DÉCIDER]** | Déploiement simple, CDN, SSL |
| Envoi d'e-mails | Resend ou SMTP du client **[À DÉCIDER]** | Formulaire de devis |

**Aucune dépendance lourde** (pas de carrousel jQuery, pas de bibliothèque d'animation par défaut). Pas de Google Tag Manager par défaut.

### 4.2 Arborescence cible (identique dans chaque démo)
```
demoN/
  site.config.ts            # TOUT le contenu : textes, prix, SEO, couleurs, coordonnées
  next.config.ts
  package.json
  tsconfig.json  tailwind / postcss
  public/
    images/                 # voir imageChecklist dans site.config.ts
    favicon, og-image
  app/
    layout.tsx              # polices, metadataBase, bandeau démo, header, footer, barre mobile
    page.tsx                # accueil
    services/page.tsx
    services/[slug]/page.tsx    # generateStaticParams + generateMetadata
    realisations/page.tsx
    a-propos/page.tsx
    contact/page.tsx
    mentions-legales/page.tsx
    confidentialite/page.tsx
    api/devis/route.ts      # ou Server Action
    sitemap.ts  robots.ts  not-found.tsx
  components/
    ui/        # Button, Card, SectionTitle, Container (sans contenu)
    layout/    # Header, MobileMenu, Footer, MobileCallBar, DemoBanner
    sections/  # Hero, TrustBadges, ServicesGrid, Steps, Reviews, Faq, ServiceArea, FinalCta
    features/  # BeforeAfterSlider, QuoteForm
  lib/
    seo.ts          # helpers metadata + JSON-LD
    validation.ts   # schémas zod
    format.ts       # prix, téléphone, dates par pays
    utils.ts
  tests/            # unitaires (Vitest) + e2e (Playwright)
```

### 4.3 Règles d'architecture
1. **Contenu séparé du code.** Aucun texte métier, prix, numéro ou couleur en dur dans les composants. Tout vient de `site.config.ts`.
2. **Typage fort.** Les types du contenu (`Service`, `Review`, `Project`, `Faq`…) sont exportés et partagés. `satisfies` / `as const` pour garder l'inférence.
3. **Composants sans contenu.** Les composants `ui/` et `sections/` reçoivent leurs données en props.
4. **Server Components par défaut.** `"use client"` seulement pour : menu mobile, slider avant/après, formulaire.
5. **Génération statique.** Toutes les pages sont pré-rendues (SSG). `generateStaticParams` pour les services.
6. **Duplication des démos.** Depuis V47, toutes les démos vivent dans le même projet : le **code commun** est dans `core/` (sans contenu), le code propre à un site dans `sites/<slug>/`, ses pages dans `app/(<slug>)/demo/<slug>/`, et le registre `sites/registry.ts` déclare chaque site une seule fois. Ajouter une démo = un dossier de site + son groupe de routes + son entrée au registre (script `new-site` à venir).
7. **Un site = un thème.** Les couleurs et polices viennent de `theme` dans la config et alimentent des variables CSS / le thème Tailwind.

### 4.4 Modèle de contenu (`site.config.ts`)
Le fichier de `demo1` (1135 lignes) sert de **référence**. Il contient déjà :

| Bloc | Contenu |
|---|---|
| `business` | Nom, raison sociale, accroche, métier, ville, URL, téléphone, e-mail, adresse, horaires, année de création, identifiants légaux, assurance, réseaux |
| `theme` | Couleurs (`navy`, `orange`, `light`), polices (`Montserrat`, `Inter`) |
| `demoBanner` | Bandeau « site de démonstration » + lien « Vous voulez le même ? » |
| `navigation`, `ctas`, `mobileBar` | Menu, libellés d'appel à l'action, barre mobile |
| `footer` | Texte, colonnes de liens, mentions |
| `serviceArea` | Zone d'intervention, communes et codes postaux |
| `services[]` | 5 services, chacun avec page détaillée (SEO, H1, intro, « quand appeler », inclus, étapes, tarifs, garantie, FAQ, CTA) |
| `reviews[]` + `reviewsMeta` | Avis **exemples** (marqués `isExample: true`) |
| `projects[]` | 8 réalisations avant/après |
| `faq[]` | FAQ générale |
| `pages` | Contenu de chaque page (accueil, services, réalisations, à propos, contact, légales) |
| `imageChecklist` | Liste des images à fournir |

**Évolutions à prévoir dans le modèle (multi-pays) :**
- `business.country`, `business.locale`, `business.currency`.
- `business.legal` structuré par pays (`siret`/`rcs`/`vat` pour FR ; `ide`/`vat` pour CH ; `bce`/`vat` pour BE) au lieu de champs spécifiques à la France.
- `business.address` : ajouter `region` (canton / province) et `country`.
- `serviceArea.communes` : `postalCode` en chaîne, avec `region` optionnelle.
- Prix : stocker le **montant numérique** + la devise, et formater à l'affichage (au lieu de chaînes `"à partir de 90 €"`).

---

## 5. Fonctionnalités

### 5.1 Pages et routes

| Route | Contenu | Objectif principal |
|---|---|---|
| `/` | Hero, badges de confiance, services, engagements, étapes, réalisations, avis, zone d'intervention, FAQ, CTA final | Convertir (appel / devis) |
| `/services` | Liste des services avec prix « à partir de » et délai | Orienter, maillage interne |
| `/services/[slug]` | Page détaillée par service (+ ville) | **Référencement** sur « service + ville » |
| `/realisations` | Galerie avant/après (filtre par service) | Preuve, confiance |
| `/a-propos` | Histoire, valeurs, certifications, assurance, portrait | Confiance |
| `/contact` | Coordonnées, horaires, carte, **formulaire de devis** (ancre `#devis`) | Conversion |
| `/mentions-legales` | Mentions légales conformes au pays | Conformité |
| `/confidentialite` | Politique de confidentialité conforme au pays | Conformité |
| `/sitemap.xml`, `/robots.txt` | Générés | SEO |
| `404` | Page d'erreur utile (liens, téléphone) | Rétention |

### 5.2 Éléments transverses
- **Bandeau démo** (démos uniquement, désactivable par drapeau dans la config).
- **Header** : logo, menu, bouton téléphone cliquable, bouton devis ; menu mobile accessible (focus piégé, `Échap`).
- **Barre d'appel mobile fixe** (Appeler / Devis), visible en permanence sur mobile, sans masquer le contenu ni le pied de page.
- **Footer** : coordonnées, services, liens légaux, zone d'intervention, mention d'assurance.
- **Fil d'Ariane** sur les pages de niveau 2 et plus (avec JSON-LD `BreadcrumbList`).

### 5.3 Formulaire de devis (fonctionnalité critique)
**Champs :** nom, téléphone, e-mail (facultatif ou obligatoire selon le client), service concerné (liste issue de `services`), ville / code postal, message, **case de consentement** (RGPD/nLPD), champ piège (honeypot).

**Exigences :**
- Validation **côté client et côté serveur** avec Zod (le serveur fait foi).
- **Anti-spam** : honeypot + limitation de débit par IP + délai minimal de saisie. CAPTCHA respectueux (Cloudflare Turnstile ou équivalent) **uniquement si nécessaire**.
- **Sécurité** : échappement des contenus, pas d'injection d'en-têtes e-mail, taille de message limitée, aucune donnée sensible loggée.
- **Envoi** : e-mail au professionnel (+ accusé de réception facultatif au visiteur). Aucune base de données en V1 **[À DÉCIDER : conserver une copie ?]**.
- **UX** : états chargement / succès / erreur, messages clairs en français, focus géré, fonctionne **sans JavaScript** si possible (Server Action ou formulaire natif).
- **Numéro de téléphone** : format accepté selon le pays (validation souple, normalisation `E.164` pour le lien `tel:`).
- **Conformité** : lien vers la politique de confidentialité, durée de conservation indiquée.

### 5.4 Composants spécifiques
- **Slider avant/après** : accessible au clavier, lecteurs d'écran (`role="slider"`, valeurs annoncées), tactile, sans bibliothèque externe, images au même cadrage.
- **Avis** : affichés comme **exemples** dans les démos (`isExample`), avec mention claire. Pour un site client : avis réels uniquement, avec source (Google) et date. **Jamais d'avis inventés sur un site réel.**
- **FAQ** : accordéons natifs (`<details>`) pour l'accessibilité, + JSON-LD `FAQPage`.
- **Carte de zone** : image statique optimisée (pas d'iframe Google Maps par défaut, pour la performance et la vie privée). Option « Voir sur Google Maps » en lien.

---

## 6. Design et expérience utilisateur

### 6.1 Principes
1. **Mobile d'abord** (conception à 360 px, puis tablette, puis bureau).
2. **Le numéro de téléphone est toujours à portée** : en-tête, hero, barre mobile, fin de page.
3. **Preuves de confiance visibles** : années d'expérience, délai, certifications, assurance, note, réalisations.
4. **Un message clair par section**, hiérarchie typographique nette, beaucoup d'air.
5. **Sobriété** : pas d'animation gratuite, pas de pop-up, pas de carrousel automatique.

### 6.2 Identité visuelle par démo
- Chaque démo a **sa palette et ses polices** (dans `theme`), adaptées au métier.
- `demo1` (plomberie) : bleu marine `#0B2545`, orange `#EA580C`, gris clair `#F4F6F8` ; **Montserrat** (titres) + **Inter** (texte).
- Contraste texte/fond **≥ 4,5:1** (AA) ; boutons d'action avec contraste ≥ 3:1 vis-à-vis du fond.
- `demo2` : palette distincte pour montrer la polyvalence **[À DÉCIDER]**.

### 6.3 Composants et règles
- Boutons : hauteur tactile **≥ 44 px**, état focus visible, états survol/actif.
- Typographie : corps ≥ 16 px, interligne ≥ 1,5, longueur de ligne ≤ 75 caractères.
- Grille : conteneur max ~1200 px, marges latérales ≥ 16 px sur mobile.
- Images : ratio fixé (pas de saut de mise en page), `alt` descriptif en français, chargement différé hors écran, **hero en priorité**.
- Mode sombre : non requis en V1.

### 6.4 Images
La liste des visuels à fournir est dans `imageChecklist` (hero, portrait du gérant, carte, 5 visuels services, 8 paires avant/après).
- **Démos** : images libres de droits ou générées, **sans visage identifiable de personne réelle**, cohérentes entre elles.
- **Clients** : photos réelles du professionnel (chantiers, équipe, véhicule) à demander dès le début. Format source ≥ 1920 px.
- Toutes les images livrées en **AVIF/WebP** + fallback JPEG, poids unitaire cible ≤ 150 Ko.

---

## 7. Référencement naturel (SEO)

### 7.1 Stratégie
L'objectif n'est pas de ranker sur « plombier » en général, mais sur **« service + ville »** et **« urgence + ville »** : `dépannage fuite d'eau Lyon`, `débouchage canalisation Genève`, `chauffe-eau Bruxelles`…

### 7.2 Exigences techniques (chaque page)
- `<title>` unique, 50–60 caractères, mot-clé + ville + marque.
- `meta description` unique, 140–160 caractères, avec bénéfice et appel à l'action.
- **Un seul `<h1>`**, hiérarchie `h2`/`h3` logique.
- URL courtes, en minuscules, sans accents, avec le mot-clé (`/services/debouchage-lyon`).
- **Canonical** absolue sur chaque page (`metadataBase` configuré).
- Open Graph + Twitter Card, image de partage 1200×630.
- `lang` correct sur `<html>` (`fr`, plus `fr-CH`/`fr-BE` si pertinent).
- `sitemap.xml` généré à partir des routes réelles ; `robots.txt` autorisant l'indexation **sur le site client** et **interdisant l'indexation des démos** (`noindex`) **[À DÉCIDER pour les démos : indexées ou non ?]**.
- **Maillage interne** : services ↔ réalisations ↔ zone d'intervention ↔ contact ; liens contextuels dans le texte.
- Images : `alt`, `width`/`height`, noms de fichiers explicites.

### 7.3 Données structurées (JSON-LD)
| Type | Où | Notes |
|---|---|---|
| `LocalBusiness` (ou sous-type : `Plumber`, `Electrician`, `HVACBusiness`, `RoofingContractor`…) | Accueil + contact | Nom, adresse, `geo`, téléphone, horaires, `areaServed`, `priceRange`, `sameAs` |
| `Service` | Pages services | Lié au `LocalBusiness` via `provider` |
| `FAQPage` | Pages avec FAQ | Uniquement le contenu **réellement visible** |
| `BreadcrumbList` | Pages de niveau 2+ | |
| `Review` / `AggregateRating` | **Seulement sur site client, avis réels et vérifiables** | **Jamais sur les démos** (avis fictifs) |

### 7.4 SEO local
- Fiche **Google Business Profile** créée/optimisée par le prestataire (catégories, services, horaires, photos, zone), avec **NAP identique** (Nom, Adresse, Téléphone) au site.
- **Annuaires locaux par pays** : France (PagesJaunes, Mappy, Yelp), Suisse (local.ch, search.ch), Belgique (Pages d'Or / Gouden Gids, Cylex). NAP cohérent partout.
- Contenu **réellement local** : quartiers/communes desservis, références, particularités de la zone. Pas de pages « villes » en copier-coller.
- **Pages « service + ville »** : uniquement pour les villes où le client intervient réellement ; contenu substantiel et différencié (≥ 400 mots utiles), pas de pages satellites vides.
- Demande d'avis clients : QR code / lien direct Google à remettre au client.

### 7.5 Performance et Core Web Vitals
- Rendu statique, CDN, `next/font`, images optimisées, JavaScript minimal.
- Pas de ressource bloquant le rendu, pas de tiers non indispensables.
- Suivi : PageSpeed Insights, Search Console (soumission du sitemap), Lighthouse CI en pré-production.

---

## 8. Conformité légale et vie privée

> Les modèles ci-dessous sont des **bases à faire valider** par le professionnel ou un juriste pour chaque client. Le prestataire ne fournit pas de conseil juridique.

### 8.1 Mentions légales (par pays)
- **France** : raison sociale, forme juridique, capital, adresse du siège, SIRET/RCS, TVA, directeur de la publication, hébergeur (nom, adresse, contact), contact ; assurance et qualifications pour les métiers réglementés.
- **Suisse** : **Impressum** (raison sociale, adresse, IDE/numéro de TVA, contact, responsable) ; mention des conditions générales si applicables.
- **Belgique** : dénomination, forme, adresse du siège, **numéro BCE**, TVA, contact (e-mail), ordre/organisation professionnelle le cas échéant, assurance.

### 8.2 Politique de confidentialité
- Données collectées (formulaire de devis, journaux serveur), finalités, base légale, durée de conservation, destinataires (hébergeur, service d'e-mail), droits des personnes, contact du responsable, autorité de contrôle (CNIL / PFPDT / APD).
- Version **nLPD** pour la Suisse (information, droits d'accès, communication à l'étranger).

### 8.3 Cookies et traceurs
- **Par défaut : aucun cookie non essentiel**, pas de bannière de consentement nécessaire.
- Si un outil de mesure est ajouté : privilégier un outil **sans cookie** (Plausible, Umami, Matomo configuré en exemption) ; sinon bannière conforme avec refus aussi simple que l'acceptation.
- Pas de Google Fonts distants, pas de pixels publicitaires par défaut.

### 8.4 Autres obligations
- Prix : indiquer TTC/TVAC/TVA incl. selon le pays ; mentions « à partir de » et conditions claires.
- Avis : transparence sur l'origine (règles de protection des consommateurs UE ; pratiques déloyales en Suisse).
- Droit de rétractation / conditions de déplacement : à préciser si pertinent.

---

## 9. Accessibilité

Cible : **WCAG 2.1 niveau AA**.
- Navigation 100 % **clavier**, focus visible, ordre logique, lien d'évitement « Aller au contenu ».
- Structure sémantique (`header`, `nav`, `main`, `footer`, `section` avec titres).
- Formulaire : `label` associés, erreurs annoncées (`aria-live`), indication des champs obligatoires, `autocomplete` adaptés (`name`, `tel`, `email`, `postal-code`).
- Contrastes AA, texte redimensionnable à 200 %, pas d'information par la couleur seule.
- Images : `alt` pertinents ; décoratives avec `alt=""`.
- Respect de `prefers-reduced-motion`.
- Tests : axe-core automatisé + vérification manuelle clavier et lecteur d'écran sur les parcours clés.

---

## 10. Sécurité

- HTTPS partout, **HSTS**, en-têtes de sécurité (`Content-Security-Policy` stricte, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors`).
- Formulaire : voir § 5.3 (validation serveur, anti-spam, limitation de débit, pas d'injection d'en-têtes).
- **Secrets** (clé d'envoi d'e-mail, etc.) uniquement dans les variables d'environnement, jamais dans le dépôt.
- Dépendances : minimales, à jour, `npm audit` avant livraison.
- Aucune donnée personnelle stockée en V1 (sauf décision contraire).

---

## 11. Qualité, tests et recette

### 11.1 Tests automatisés
| Type | Outil | Couverture |
|---|---|---|
| Unitaires | Vitest | `lib/format.ts`, `lib/validation.ts`, helpers SEO, intégrité du contenu (slugs uniques, liens internes valides, champs obligatoires) |
| E2E | Playwright | Navigation, formulaire de devis (succès / erreurs / honeypot), menu mobile, slider avant/après, liens `tel:` et `mailto:` |
| Accessibilité | axe-core (via Playwright) | Chaque page, mobile + bureau |
| Performance | Lighthouse CI | Seuils du § 1.3 |
| Liens | Vérificateur de liens | Aucun lien interne cassé |
| SEO | Script de contrôle | Un seul H1, title/description uniques, canonical, JSON-LD valide |

### 11.2 Check-list de recette avant mise en ligne
1. Tous les textes relus (orthographe, ton, cohérence prix/délais).
2. Aucune mention de démo/fictif sur un site client ; **aucune donnée fictive restante** (numéros, SIRET, avis).
3. Coordonnées vérifiées (appel réel du numéro, e-mail de réception testé).
4. Formulaire testé de bout en bout (réception réelle).
5. Pages légales complétées avec les vraies informations.
6. Lighthouse et axe conformes aux seuils.
7. Test sur vrais appareils : iPhone Safari, Android Chrome, un bureau.
8. Search Console configurée, sitemap soumis, fiche Google Business liée.
9. Redirections, certificat SSL, `www`/apex, e-mail du domaine (SPF/DKIM/DMARC).

---

## 12. Évolutions prévues (V2+)

- **Multilingue** : routes `/fr`, `/de`, `/nl`, `hreflang`, contenu par langue dans `site.config.<lang>.ts` (nécessaire pour la Suisse et la Belgique bilingues).
- **Blog / conseils** pour le SEO (MDX).
- **Template partagé** : monorepo (ex. Turborepo) ou dépôt « template » pour propager les correctifs aux sites.
- **Mesure** sans cookie et rapport mensuel simple au client.
- **Intégration d'avis Google** en direct (API) avec cache.
- **Prise de rendez-vous** (lien Calendly/Cal.com).

---

## 13. Processus de production et de livraison

### 13.1 Création d'une démo (`demoN`)
1. Choisir **métier + ville + pays** ; vérifier la plage de numéros fictifs du pays.
2. Rédiger `site.config.ts` (modèle de `demo1`) : services, prix cohérents avec le marché, FAQ, zone, réalisations, légal fictif.
3. Initialiser le projet Next.js et le structurer (§ 4.2) en reprenant le socle commun.
4. Intégrer les images, régler le thème, vérifier la cohérence visuelle.
5. SEO, tests, accessibilité, performance ; déploiement ; `noindex` (selon décision).

### 13.2 Livraison d'un site client
| Étape | Détail | Durée indicative |
|---|---|---|
| 1. Brief | Métier, zone, services, tarifs, atouts, photos, couleurs/logo, domaine, e-mail | 1 échange |
| 2. Duplication | Copie de la démo la plus proche, adaptation du pays | 0,5 j |
| 3. Contenu | Rédaction et validation par le client | 1–3 j |
| 4. Intégration | Images, thème, pages légales, formulaire relié à l'e-mail réel | 1 j |
| 5. Recette | Check-list § 11.2 | 0,5 j |
| 6. Mise en ligne | Domaine, DNS, SSL, Search Console, Google Business | 0,5 j |
| 7. Suivi | Contrôle indexation à J+30, ajustements | — |

### 13.3 Offre commerciale (à construire) **[À DÉCIDER]**
- Formules (ex. Essentiel / Local / Premium), prix HT par pays (EUR / CHF), TVA applicable.
- Ce qui est inclus : nombre de pages, pages « service + ville », optimisation Google Business, 1 mois de suivi.
- Option **hébergement + maintenance** mensuelle (mises à jour, sauvegardes, modifs de texte).
- Conditions générales de vente, devis type, contrat, clause de propriété du site et du domaine.
- Référence : les démos (`demo1`, `demo2`) dans le portfolio avec bouton « Vous voulez le même ? ».

---

## 14. Livrables

Pour **chaque démo** (`demoN`) :
1. Projet Next.js complet et fonctionnel, prêt à déployer.
2. `site.config.ts` complet et typé.
3. Images optimisées (`public/images`).
4. Tests (unitaires + e2e + accessibilité) et rapport Lighthouse.
5. `README.md` : installation, lancement, build, déploiement, modification du contenu, check-list de duplication.
6. Pages légales adaptées au pays.
7. Site déployé (URL de démo).

Pour **le projet global** :
1. Ce cahier des charges tenu à jour.
2. Socle commun documenté (composants, helpers).
3. Modèle de brief client et check-list de recette.
4. Modèles de mentions légales par pays.

---

## 15. Feuille de route proposée

| Phase | Contenu | Agent / outil |
|---|---|---|
| **0. Cadrage** | Valider ce document, trancher les points **[À DÉCIDER]** | Porteur du projet |
| **1. Socle** | Initialiser Next.js dans `demo1`, branches config → composants, routes, formatage multi-pays | `vitrine-architecture` |
| **2. Design** | Header, hero, cartes, avis, avant/après, footer, barre mobile, thème | `vitrine-design` |
| **3. Formulaire** | Route API, validation, anti-spam, envoi d'e-mail | `vitrine-architecture` |
| **4. SEO** | Metadata, JSON-LD, sitemap/robots, maillage, pages légales | `vitrine-seo` |
| **5. Tests** | Vitest, Playwright, axe, Lighthouse CI | `vitrine-test` |
| **6. Images + mise en ligne `demo1`** | Visuels, déploiement | — |
| **7. `demo2`** | Autre métier (restaurant, V16 ; pays : France) ; adapter le modèle de contenu ; valider la reproductibilité | tous |
| **8. Offre commerciale** | Tarifs, CGV, brief client, portfolio | Porteur du projet |

---

## 16. Points ouverts à décider

1. **`demo2`** : quel métier et quel pays (Suisse romande ? Belgique ?) ?
2. **Démos indexées ou `noindex`** ? (indexées = visibles mais risque de confusion avec des vrais sites ; `noindex` = plus sûr)
3. **Hébergement** : Vercel ou autre (OVH, Infomaniak pour la Suisse) ?
4. **Envoi des e-mails du formulaire** : Resend, SMTP du client, autre ?
5. **Conserver les demandes de devis** (base de données) ou seulement les envoyer par e-mail ?
6. **Mutualisation du code** entre démos : copie manuelle (V1) ou monorepo dès maintenant ?
7. **Langues** : français seul en V1, ou bilingue dès `demo2` si Belgique/Suisse alémanique ?
8. **Nom commercial de l'offre** et domaine de présentation des démos (`plombier.votredomaine.fr` est un espace réservé dans `demo1`).
9. **Plages de numéros fictifs** Suisse et Belgique : à vérifier avant d'écrire le contenu de `demo2`.
