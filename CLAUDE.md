# CLAUDE.md — Projet « vitrine »

Service de création de **sites vitrines référencés (SEO)** pour des professionnels en **France, Suisse et Belgique**. Chaque sous-dossier (`demo1`, `demo2`, …) est **un site vitrine complet et autonome** (projet Next.js indépendant).

## Documents de référence (à lire avant de travailler)

| Fichier | Contenu |
|---|---|
| [CAHIER_DES_CHARGES.md](CAHIER_DES_CHARGES.md) | Objectifs, exigences par pays, stack, architecture, SEO, légal, accessibilité, tests |
| [REGLES_DE_DESIGN.md](REGLES_DE_DESIGN.md) | Couleurs, typographie, animations, composants, images |
| [decision.md](decision.md) | Décisions validées, techniques, en attente |
| [demo1/PLAN_DEMO1.md](demo1/PLAN_DEMO1.md) | Plan en 9 phases de `demo1` |

En cas de conflit : **decision.md (validées) > règles de design / cahier des charges > ce fichier**.

## Règles de travail

- **Répondre en français.**
- **Ne marquer une décision « validée » que si l'utilisateur l'a confirmée.** Les recommandations restent « proposées » dans `decision.md`. Consigner chaque nouvelle décision dans ce fichier.
- Avant tout téléchargement (photos, polices…), **présenter la liste** (fichier, source, taille) et attendre l'accord.
- Ne rien envoyer, publier ni déployer sans accord explicite. Aucun secret dans le dépôt (`.env.example` seulement).
- Ne jamais présenter de données fictives comme réelles (avis, numéros, SIRET, personnes).
- Quand deux règles s'opposent, l'ordre est : **conversion et lisibilité > accessibilité (WCAG 2.1 AA) > performance (Core Web Vitals) > esthétique et mouvement**.
- Vérifier avant d'affirmer : lancer build / lint / tests et rapporter le résultat réel, y compris les échecs.

## Structure

```
vitrine/
  CAHIER_DES_CHARGES.md  REGLES_DE_DESIGN.md  decision.md  CLAUDE.md
  .claude/agents/        # rôles : architecture, design, SEO, test
  demo1/                 # plombier à Lyon (FR) — socle Next.js fait
  demo2/                 # à définir (vide)
```

`demo1/AGENTS.md` et `demo1/CLAUDE.md` viennent de Next.js : lire `node_modules/next/dist/docs` avant de coder dans un site Next.

## Stack (chaque site)

Next.js (App Router, SSG), React, TypeScript strict, Tailwind, zod, `next/font`, `next/image`. Tests : Vitest, Playwright, axe-core, Lighthouse CI. Commandes de `demo1` : `npm run dev | build | lint | typecheck`.

## Architecture : principes non négociables

1. **Contenu séparé du code** : tout le texte, les prix, coordonnées, couleurs et SEO vivent dans `site.config.ts` (typé). Aucun texte métier ni couleur en dur dans les composants.
2. **Pays = paramètre** (`settings.country` / `locale` / `currency`), jamais du code : formats prix, téléphone, adresse, identifiants légaux (SIRET / IDE / BCE), RGPD ou nLPD.
3. **Server Components par défaut** ; `"use client"` seulement pour menu mobile, slider avant/après, formulaire, animations.
4. **Génération statique** ; `generateStaticParams` pour les services.
5. **Dupliquer une démo = changer `site.config.ts`, le thème et les images**, rien d'autre.
6. Composants `ui/` et `sections/` génériques, sans contenu.

## Design (résumé de `REGLES_DE_DESIGN.md`)

- Rendu premium type Webflow/Framer, mobile d'abord, tendances actuelles (grands titres, bento, cartes douces, beaucoup d'espace).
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

- `demo1` : phases 1 (socle) et 2 (design et animations) terminées ; 6 photos Unsplash intégrées ; corrections de sécurité du formulaire faites (jeton signé, plafond de taille, limite de débit, noindex). **Restent** : images manquantes (gérant, carte, avant/après, og-image, favicon), envoi d'e-mail réel, SEO complet, en-têtes de sécurité, tests, déploiement.
- `demo2` : vide ; métier et pays à décider (proposition : électricien à Genève).
- Décisions en attente : voir `decision.md` § 3 (P1 à P12).

Tenir cette section et `decision.md` à jour après chaque étape.
