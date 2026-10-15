# CLAUDE.md — Projet « vitrine »

Service de création de **sites vitrines référencés (SEO)** pour des professionnels **en Europe** (France, Suisse et Belgique d'abord). **Un seul projet Next.js** (V47) réunit le **site de l'offre avec son catalogue** et les **sites de démonstration**, chacun sous son préfixe `/demo/<slug>` avec son propre layout racine.

Règles Next.js du projet : @AGENTS.md

## Documents de référence (à lire avant de travailler)

| Fichier | Contenu |
|---|---|
| [CAHIER_DES_CHARGES.md](CAHIER_DES_CHARGES.md) | Objectifs, exigences par pays, stack, architecture, SEO, légal, accessibilité, tests |
| [REGLES_DE_DESIGN.md](REGLES_DE_DESIGN.md) | Couleurs, typographie, animations, composants, images |
| [decision.md](decision.md) | Décisions validées, techniques, en attente |
| [docs/refonte/PLAN_REFONTE.md](docs/refonte/PLAN_REFONTE.md) | Architecture du projet unique, correspondance ancien → nouveau, avancement (cases à cocher) |
| [docs/refonte/JOURNAL.md](docs/refonte/JOURNAL.md) | Problèmes rencontrés pendant la refonte et corrections (R1…) |
| [demo1/PLAN_DEMO1.md](demo1/PLAN_DEMO1.md) | Plan en 9 phases de `demo1` |
| [demo2/PLAN_DEMO2.md](demo2/PLAN_DEMO2.md) | Plan en 10 phases de `demo2` (restaurant gastronomique à Marseille) |
| [demo3/PLAN_DEMO3.md](demo3/PLAN_DEMO3.md) | Plan en 10 phases de `demo3` (paysagiste à Lausanne, Suisse) |
| [demo4/PLAN_DEMO4.md](demo4/PLAN_DEMO4.md) | Plan en 10 phases de `demo4` (cabinet dentaire à Bruxelles, Belgique) |
| [docs/tailleur-luxembourg/PLAN.md](docs/tailleur-luxembourg/PLAN.md) | Plan de la démo n° 5 (tailleur sur mesure à Luxembourg, mode) et ses 3 maquettes |
| [PROMPT_REFONTE.md](PROMPT_REFONTE.md) | Prompt d'origine de la refonte (8 phases avec arrêts de validation) |

En cas de conflit : **decision.md (validées) > règles de design / cahier des charges > ce fichier**.

## Règles de travail

- **Répondre en français.**
- **Ne marquer une décision « validée » que si l'utilisateur l'a confirmée.** Les recommandations restent « proposées » dans `decision.md`. Consigner chaque nouvelle décision dans ce fichier.
- Avant tout téléchargement (photos, polices…), **présenter la liste** (fichier, source, taille) et attendre l'accord.
- **Ne jamais faire de `git commit` (ni `push`, `merge`, `rebase`, `tag`) sans l'autorisation explicite de l'utilisateur**, donnée pour ce commit précis. Préparer les changements, les montrer, puis attendre son accord.
- Ne rien envoyer, publier ni déployer sans accord explicite. Aucun secret dans le dépôt (`.env.example` seulement).
- Ne jamais présenter de données fictives comme réelles (avis, numéros, SIRET, personnes).
- Quand deux règles s'opposent, l'ordre est : **conversion et lisibilité > accessibilité (WCAG 2.1 AA) > performance (Core Web Vitals) > esthétique et mouvement**.
- Vérifier avant d'affirmer : lancer build / lint / tests et rapporter le résultat réel, y compris les échecs.

## Structure

```
vitrine/
  CAHIER_DES_CHARGES.md  REGLES_DE_DESIGN.md  decision.md  CLAUDE.md  AGENTS.md (règles Next.js)
  app/
    (agence)/                         # site de l'offre : /, /exemples, /exemples/<slug>, /methode, /offres, /contact, légal
    (<slug>)/demo/<slug>/…            # une démo = un groupe de routes avec son layout racine (polices et CSS isolés)
    api/contact, api/form-token       # formulaire du site de l'offre
  core/                               # code commun sans contenu (lib/, components/)
  sites/
    registry.ts                       # registre des sites (préfixe, type, statut, indexation, langues)
    agence/                           # config, contenu, catalogue, composants du site de l'offre
    <slug>/                           # base.ts (SITE_BASE), site.config.ts, components/, lib/, i18n/, site.css
  public/demo/<slug>/images/          # images de chaque démo (+ CREDITS.md)
  scripts/                            # parity.mjs, seo-check.mjs, captures.mjs
  docs/refonte/                       # plan et journal de la refonte
  demo1 … demo4/                      # anciens projets autonomes, références de parité (à supprimer sur accord, P29)
```

Slugs : `plombier-lyon` (ex-`demo1`), `restaurant-marseille` (ex-`demo2`), `paysagiste-lausanne` (ex-`demo3`), `dentiste-bruxelles` (ex-`demo4`), `tailleur-luxembourg` (démo n° 5, sans ancien dossier). Lire `node_modules/next/dist/docs` avant de coder (Next 16 : layouts racines multiples, `next/root-params`, `proxy.ts`).

## Stack et commandes

Next.js 16 (App Router, SSG), React 19, TypeScript strict, Tailwind 4, zod 4, `next/font`, `next/image`. Tests prévus : Vitest, Playwright, axe-core, Lighthouse CI (P30). Commandes à la racine : `npm run dev | build | start | lint | typecheck`, puis `npm run parity` (parité avec les anciennes démos, après leur build), `npm run seo` (toutes les pages générées), `npm run check:assets` (ressources et liens, serveur lancé : à lancer à chaque changement de routage), `npm run captures` (captures du catalogue, serveur lancé). Aperçu : `.claude/launch.json` → `vitrine` (dev, 3005), `vitrine-prod` (3010).

## Architecture : principes non négociables

1. **Contenu séparé du code** : tout le texte, les prix, coordonnées, couleurs et SEO vivent dans `site.config.ts` (typé). Aucun texte métier ni couleur en dur dans les composants.
2. **Pays = paramètre** (`settings.country` / `locale` / `currency`), jamais du code : formats prix, téléphone, adresse, identifiants légaux (SIRET / IDE / BCE), RGPD ou nLPD.
3. **Server Components par défaut** ; `"use client"` seulement pour menu mobile, slider avant/après, formulaire, animations.
4. **Génération statique** ; `generateStaticParams` pour les services.
5. **Dupliquer une démo = un nouveau dossier `sites/<slug>/`, son groupe de routes et son entrée dans `sites/registry.ts`** (script `new-site` à venir) ; changer la config, le thème et les images, jamais `core/`. Toute adresse interne passe par `SITE_BASE` / `routePath()`.
6. Composants `ui/` et `sections/` génériques, sans contenu.
7. **Un site = un layout racine** : ses polices (`lib/fonts.ts`) et son CSS (`site.css`, Tailwind limité à ses sources) ne sont chargés que par lui. Aucun CSS global partagé entre sites.

## Design (résumé de `REGLES_DE_DESIGN.md`)

- Rendu premium type Webflow/Framer, mobile d'abord, tendances actuelles (grands titres, bento, cartes douces, beaucoup d'espace).
- **Une palette propre à chaque site** (V23), réglée dans `theme` ; l'allure (angles, ombres, titres, boutons, hero) dans `theme.style` et `pages.home.hero.variant`.
- **Un seul accent**, réservé aux actions ; contrastes **validés par calcul** (≥ 4,5:1 texte). Accent plomberie : `#C2410C` (le `#EA580C` initial échoue AA).
- **Animations** : jetons communs, seulement `transform` et `opacity`, CSS d'abord, `Reveal` / `CountUp` maison, `prefers-reduced-motion` obligatoire, contenu visible sans JS, le LCP n'attend jamais une animation.
- Deux polices maximum, un seul jeu d'icônes.
- Chaque démo doit se distinguer (palette, polices, rayons, hero).

## SEO

- Cible : « service + ville » et « urgence + ville ». URL courtes sans accents, title 50–60 / description 140–160, un seul `h1`, canonical absolue, sitemap, JSON-LD (`LocalBusiness` sous-type, `Service`, `FAQPage`, `BreadcrumbList`).
- **Pas de `Review` / `AggregateRating` dans le JSON-LD des démos** (avis fictifs).
- Démos en `noindex` (`settings.indexable = false`) tant que non décidé autrement.
- Pas de pages « ville » en copier-coller : contenu local réel et différencié.

## Légal et vie privée

- Pages légales par pays : France (LCEN, RGPD/CNIL), Suisse (Impressum, nLPD), Belgique (BCE, RGPD/APD). Ce sont des **bases à faire valider**, pas du conseil juridique.
- Par défaut : aucun cookie non essentiel, pas de Google Fonts distants, mesure sans cookie si besoin.
- Numéros fictifs : France `04 65 71 xx xx` (ARCEP). **Suisse et Belgique : plages à vérifier avant usage.**

## Images

- Unsplash / Pexels pour les **démos**, téléchargées et **auto-hébergées** dans `public/images/`, jamais de lien direct.
- `public/images/CREDITS.md` : fichier, photographe, banque, URL, date.
- Éviter les visages identifiables présentés comme personnes de l'entreprise ; avant/après des démos clairement illustratifs. Site client : photos réelles du professionnel.
- ≤ 150 Ko par visuel, AVIF/WebP, `alt` en français, jamais d'image cassée.

## Formulaire de devis

Validation zod côté client **et** serveur (le serveur fait foi), honeypot, délai minimal, limite de débit, pas d'injection d'en-têtes e-mail, consentement RGPD/nLPD. Mode simulation en démo (aucun e-mail réel). Envoi réel via service à décider (Resend proposé).

## Qualité avant livraison

Build, lint, `tsc` et tests verts ; Lighthouse mobile Perf ≥ 90 / A11y ≥ 95 / BP ≥ 95 / SEO 100 ; LCP ≤ 2,5 s, CLS ≤ 0,1 ; 0 erreur axe ; navigation clavier complète ; recette sur vrais appareils. Détail dans le cahier des charges § 11.

## État actuel

- **Projet unique (V47, T53–T64, 13/10)** : application Next.js à la racine ; les 4 démos y sont migrées à l'identique (`/demo/<slug>/…`), **parité 125/125 pages** contrôlée par `npm run parity` ; site de l'offre fonctionnel (accueil, catalogue filtrable, 4 fiches, méthode, offres sans tarifs, contact en simulation, pages légales « à compléter »), en polices système et palette graphite / cobalt provisoires ; `core/` amorcé (fichiers identiques). Build, lint, typecheck verts ; `npm run seo` : offre 11/11, Lausanne 60/60, Bruxelles 45/45, `demo1` 1/12 et `demo2` 3/8 (titles trop longs, antérieurs). **Rien n'est commité.** **Restent** : maquettes et identité de l'offre (P26, P28), fusion des fichiers divergents et corrections des journaux (à faire approuver), tests (P30), 404 des démos sans JavaScript (T64), suppression des dossiers `demoN` (P29), déploiement (P31). Détail : `docs/refonte/PLAN_REFONTE.md`.
- Les entrées `demo1` à `demo4` ci-dessous décrivent le contenu des démos ; leur code vit désormais dans `sites/<slug>/` et `app/(<slug>)/`.
- `demo1` : phases 1 (socle) et 2 (design et animations) terminées ; 6 photos Unsplash intégrées ; corrections de sécurité du formulaire faites (jeton signé, plafond de taille, limite de débit, noindex). **Restent** : images manquantes (gérant, carte, avant/après, og-image, favicon), envoi d'e-mail réel, SEO complet, en-têtes de sécurité, tests, déploiement.
- `demo2` : « Le Havre », restaurant gastronomique à Marseille (V16–V26). **Faits** : socle, modèle générique (accueil par `pages.home.sections`, carte avec allergènes, horaires et réservation en simulation via `lib/booking.ts` et `/api/reservation`), identité visuelle concept A « Maison éditoriale » (`theme.style`), motion design éditorial (`theme.style.motion`), 8 photos Unsplash. **Restent** : relecture du contenu, SEO (titles trop longs), sécurité, tests Vitest, déploiement. Journal : `demo2/JOURNAL_DUPLICATION.md`. En attente : P8, P9, P16 (report dans `demo1`), P17.
- `demo3` : paysagiste à Lausanne, Suisse (V32, V33). **Fait** : plan `demo3/PLAN_DEMO3.md`. **Nom** : « Atelier Molasse » (V34). **Maquettes** A/B/C dans `demo3/maquettes/` (V35). **Design validé** : concept A + hero animé et « planches » de B (V36). **Trilingue FR/EN/DE** (V37) : architecture dans `demo3/ARCHITECTURE_I18N.md` ; `app/[lang]`, `i18n/`, contenu par langue. **Fait (05/10)** : socle copié, restaurant retiré, i18n + formats suisses, accueil, prestations (6 × 3 langues), contact, légal ; build vert. **Accueil refait selon V36 (05/10)** : pilule flottante, hero planche d'herbier, planches, saisons, réalisations, pied à courbes de niveau (illustrations SVG, pas encore de photos). **Pages faites (05/10)** : prestations (6), réalisations (4), calendrier, zone, atelier, devis (photos, simulation), contact, légal — 67 pages statiques en 3 langues. **Photos (05/10, V38)** : 12 photos Unsplash intégrées (hero Lavaux, 6 prestations, 4 projets, atelier), WebP ≤ 150 Ko, crédits dans `demo3/public/images/CREDITS.md` ; saisons = illustrations. **Phase 3 et SEO (05/10, T49–T52)** : en-tête corrigé, fil d'Ariane en pastille, détail des 6 prestations, FAQ de 8 questions, 6 règles locales sourcées, `npm run seo` 60/60. **Restent** : relecture EN/DE par un natif, relecture juridique des règles et pages légales (C2), Lighthouse, envoi d'e-mail réel, en-têtes de sécurité, tests, déploiement, validation de P20 (téléphone fictif).
- `demo4` : « Émail », cabinet dentaire à Etterbeek, Bruxelles (V42–V46). **Fait (12/10)** : plan, maquettes, concept C « Respire » implémenté (FR/NL/EN, 13 photos Unsplash, hero molaire animée, première visite en récit au défilement, exercice de respiration, rendez-vous en simulation via `lib/booking.ts` et `/api/appointment`) ; lint, tsc, `npm run seo` 45/45 et build verts ; axe sans violation sauf le bouton de pause flottant qui peut recouvrir des liens du pied de page. **Point clé** : publicité des soins de santé encadrée en Belgique (information objective, C4). **Restent** : relecture NL/EN native, relecture juridique, vérification du numéro de garde, Lighthouse, tests, en-têtes de sécurité, déploiement. Journal : `demo4/JOURNAL_DUPLICATION.md`.
- **Démo n° 5** (`tailleur-luxembourg`) : « Atelier Pétrusse », tailleur sur mesure à Luxembourg-Grund (V48–V50). **Fait (14/10)** : maquette A « Fil d'or » version produit (V49 ; v1 « métier » et B, C gardées dans `docs/tailleur-luxembourg/maquettes/`) implémentée dans le projet unique : FR/DE/EN, 48 pages (accueil, collection et 6 fiches, étoffes, savoir-faire, mariage, retouches, rendez-vous en simulation, contact, légal), 17 photos Unsplash (V50 ; hero et tailleur femme remplacés le 15/10, V52), veste qui prend l'étoffe choisie dans le nuancier (V53), hero vitrine à points d'intérêt, nuancier en éventail, bande des détails, lookbook en parallaxe, curseur doré, bouton pause ; fiche au catalogue. Lint, typecheck, build, `npm run seo` 48/48, `check:assets` 810/810 verts. **Restent** : relecture DE/EN native, vérifications luxembourgeoises (C5 : RCS, TVA, autorisation, numéros), relecture juridique, axe et Lighthouse (P30), tests. Plan : `docs/tailleur-luxembourg/PLAN.md`.
- Décisions en attente : voir `decision.md` § 3 (P1 à P33).

Tenir cette section et `decision.md` à jour après chaque étape.
