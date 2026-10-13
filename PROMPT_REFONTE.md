# Prompt — Refonte en un seul projet : site de l'offre, catalogue et démos

> **Utilisation.** Ouvrir une nouvelle session Claude Code à la racine de `vitrine/` et écrire : « Exécute le prompt de `PROMPT_REFONTE.md` » (ou coller la partie « Prompt »). La session s'arrête à chaque ⛔ : répondre « validé, continue » ou corriger. Pour reprendre dans une autre session, voir « Relance » en bas de page.
>
> **Préparé le 13/10/2026** à partir de l'audit des 4 démos et d'un prototype jetable (Next.js 16.3.8) qui valide l'architecture recommandée (§ 6).

---

## Prompt

### 1. Contexte et mission

Le dépôt contient 4 sites de démonstration autonomes (4 projets Next.js séparés, chacun avec son `node_modules`) :

| Dossier | Démo (entreprise fictive) | Métier · ville · pays | Langues | Spécificités |
|---|---|---|---|---|
| `demo1` | Martin Plomberie | plombier · Lyon · FR | fr | tout le contenu dans `site.config.ts`, devis avec photo, avant/après |
| `demo2` | Le Havre | restaurant gastronomique · Marseille · FR | fr | carte et allergènes, réservation simulée, hero « horizon », table tournante |
| `demo3` | Atelier Molasse | paysagiste · Lausanne · CH | fr, en, de | `app/[lang]` + `next/root-params`, adresses traduites, devis multi-photos |
| `demo4` | Émail | cabinet dentaire · Etterbeek (Bruxelles) · BE | fr, nl, en | socle de `demo3`, rendez-vous simulé, molaire animée, pause globale des animations |

Mon objectif : vendre un **service de création de sites web à des professionnels en Europe**. Pour le présenter, je veux **un site de l'offre avec un catalogue des sites de démonstration** (plus tard aussi de vraies références clients).

**Ta mission** : refondre le dépôt en **un seul projet** qui contient (1) le site de l'offre et son catalogue, (2) les 4 démos servies à l'identique, avec un code commun factorisé — **sans perte de rendu ni de qualité sur aucune démo**.

### 2. Définition de « terminé »

1. Un seul `package.json` à la racine : un `npm install`, et `npm run dev | build | lint | typecheck | test | seo` couvrent tout. Un seul déploiement (option A).
2. Le site de l'offre : accueil, catalogue filtrable, une fiche par démo, méthode, offres, contact, pages légales, dans une identité visuelle propre.
3. Chaque démo servie sous son préfixe (ex. `/demo/paysagiste-lausanne/de/leistungen`), **identique à l'original** (captures comparées), avec un bandeau commun « site de démonstration · entreprise fictive » qui ramène au catalogue et au contact.
4. Le code commun (composants, `lib/`, moteur i18n, protections de formulaire, jetons de style) dans `core/`, sans contenu ; les corrections « à reporter » des journaux de duplication appliquées partout.
5. Ajouter une démo (plus tard un site client) = un script qui crée le dossier du site, son groupe de routes et son entrée dans le registre ; le code commun ne bouge pas.
6. Build, lint, typecheck, SEO, tests et axe verts ; Lighthouse aux seuils du cahier des charges ; `CLAUDE.md`, `decision.md`, cahier des charges et README à jour.

### 3. Décisions

- **Déjà validée par moi (V47, consignée dans `decision.md`)** : un seul projet = site de l'offre + catalogue + démos ; cible « professionnels en Europe ». Elle remplace V2 et tranche P8 ; le déploiement par sous-dossier de V13 est à revoir.
- **À me soumettre** (en « Proposée » dans `decision.md` jusqu'à mon accord) : l'architecture (§ 6), les adresses et slugs (§ 8), les langues du site de l'offre, le nom de l'offre et le domaine (P5, P12), l'indexation du site de l'offre, l'ordre de migration et **toute différence visible** sur une démo.

### 4. Règles

- Lire avant tout : `CLAUDE.md`, `decision.md`, `CAHIER_DES_CHARGES.md`, `REGLES_DE_DESIGN.md`, les 4 `PLAN_DEMO*.md`, les 3 `JOURNAL_DUPLICATION.md`, `demo3/ARCHITECTURE_I18N.md`. En cas de conflit : `decision.md` (validées) > règles de design / cahier des charges > `CLAUDE.md`.
- Next.js 16.3.8 diffère de tes connaissances : lire `node_modules/next/dist/docs/` (celui d'une démo tant que la racine n'a pas de `node_modules`) avant de coder — route groups et layouts racines multiples, `next/root-params`, `next/font` (préchargement), `not-found` / `global-not-found`, `proxy`, réécritures.
- Répondre en français. Travailler sur la branche `refonte/projet-unique`. **Aucun `commit`, `push`, `merge`, `rebase` ni `tag` sans mon accord explicite pour ce commit précis** : proposer les fichiers et le message, puis attendre.
- **Avant toute nouvelle dépendance ou tout téléchargement** (paquets npm, navigateur Playwright, Lighthouse, polices, photos) : présenter la liste (nom, source, taille, raison) et attendre mon accord. Aucune bibliothèque d'i18n, d'animation ou de composants.
- `demo1` … `demo4` restent intacts (références de parité) jusqu'à ce que je valide leur suppression.
- **Aucune refonte graphique des démos** : textes, prix, photos, couleurs, polices et animations identiques. Seuls changent les adresses (préfixe), le bandeau démo et les corrections que j'aurai approuvées.
- Principes de `CLAUDE.md` maintenus : contenu séparé du code, pays = paramètre, Server Components par défaut, **toutes les pages statiques** (aucune ne doit passer en dynamique dans la sortie de `next build`), `prefers-reduced-motion`, animations en `transform` / `opacity` seulement, contenu visible sans JS.
- Honnêteté : sur le site de l'offre, les démos sont présentées comme **fictives** (cartes, fiches, bandeau), jamais comme des clients ou des réalisations ; aucun avis, logo, chiffre ou promesse inventés (« 1er sur Google », « +200 % d'appels ») ; seulement des mesures réelles et datées ; aucun tarif inventé (P12 ouverte) ; mentions légales de l'offre = **mes vraies informations**, à me demander (champs « à compléter » d'ici là).
- Indexation : démos en `noindex` (meta + `X-Robots-Tag`, `robots.txt` qui autorise le crawl, T17) et hors sitemap ; site de l'offre prévu pour être indexé, mais en `noindex` tant que je n'ai pas validé sa mise en ligne.
- Vérifier avant d'affirmer : exécuter réellement build / lint / typecheck / tests et rapporter les résultats exacts, échecs compris.

### 5. Acquis de l'audit du 13/10/2026 (à revérifier, pas à croire sur parole)

- Pile identique dans les 4 démos : Next 16.3.8, React 19.2.8, Tailwind 4, zod 4, lucide-react (4 × 504 Mo de `node_modules`).
- **Fichiers homonymes divergents** : `Header`, `Footer`, `Button`, `MobileMenu`, `PageIntro`, `Faq`, `TextSections`, `lib/seo.ts`, `lib/format.ts` existent en 3 ou 4 versions ; seuls `Container`, `JsonLd`, `lib/utils.ts` et `lib/apiGuard.ts` (demo2–4) sont identiques. Fusionner **par diff**, jamais en supposant l'équivalence.
- **Collisions CSS** : les 4 `globals.css` (65 Ko au total) définissent les mêmes classes (`.reveal`, `.hero-in`, `.on-dark`, `.js-only`, `.marquee-track`…) et les mêmes `@keyframes` (`hero-in`, `marquee`, `ring-soft`…) avec des contenus différents. Un CSS fusionné casserait les sites : **CSS et polices isolés par site** (une police `next/font` est préchargée sur toutes les routes du layout qui l'importe).
- 8 familles de polices `next/font/google` (une paire par démo), en appels statiques dans `lib/fonts.ts`.
- `demo3` / `demo4` : layout racine `app/[lang]/layout.tsx`, langue lue avec `next/root-params`, adresses traduites par réécritures et redirections générées dans `next.config.ts` depuis `i18n/routes.ts` (imports relatifs : `next.config.ts` ne résout pas `@/`), `proxy.ts` (langue d'après `Accept-Language` sur « / », sans cookie), tous les liens via `routePath()`.
- `demo1` / `demo2` : une trentaine de liens internes écrits en dur dans `site.config.ts` (`href: "/services/…"`), et des `<a href>` dans les composants.
- Images dans `public/images/` de chaque démo ; `lib/images.ts` et `opengraph-image.tsx` lisent `process.cwd()/public`.
- API en collision : `/api/devis` + `/api/devis/token` (demo1, devis à une photo) ; `/api/form-token` + `/api/reservation` | `/api/quote` (devis multi-photos) | `/api/appointment` (demo2–4).
- Les 3 journaux de duplication comptent une cinquantaine d'entrées, dont beaucoup « à reporter » (`@layer base`, `scroll-padding-bottom`, `BreadcrumbList` émis deux fois, `overflow-x: clip`, `Button` qui ne se masque pas avec `hidden`…) : c'est la liste de travail de la factorisation. Défaut axe connu : le bouton pause flottant de `demo4` peut recouvrir des liens du pied de page.
- `next dev` écrit son bloc de règles dans `AGENTS.md` s'il existe, **sinon dans `CLAUDE.md`** (`next/dist/server/lib/generate-agent-files.js`) : créer `AGENTS.md` à la racine **avant** le premier `next dev` à la racine, et le référencer (`@AGENTS.md`) depuis `CLAUDE.md`.
- `.claude/launch.json` lance chaque démo sur son port (3002–3004). Le lien `.claude/agents` pointe vers un dossier absent : pas de sous-agents `vitrine-*`.

### 6. Architecture recommandée — option A

**Une seule application Next.js, un layout racine par site.** Chaque site est un groupe de routes dont le layout racine n'importe que ses polices et son CSS ; passer d'un site à l'autre recharge la page (comportement documenté des layouts racines multiples), ce qui garantit l'isolation.

```
vitrine/
  app/
    (agence)/                                                site de l'offre : accueil, catalogue, fiches, offres, contact, légal
    (plombier-lyon)/demo/plombier-lyon/…                     ex-demo1 (layout racine à la base du site)
    (restaurant-marseille)/demo/restaurant-marseille/…       ex-demo2
    (paysagiste-lausanne)/demo/paysagiste-lausanne/[lang]/…  ex-demo3 (layout racine sous [lang])
    (dentiste-bruxelles)/demo/dentiste-bruxelles/[lang]/…    ex-demo4
    api/…                                                    formulaires, espacés par site
    sitemap.ts  robots.ts
  core/        code commun SANS contenu : components/, lib/, i18n/ (moteur), styles/ (jetons, base, mouvement)
  sites/
    registry.ts                       registre unique (données pures, imports relatifs)
    agence/  plombier-lyon/  restaurant-marseille/  paysagiste-lausanne/  dentiste-bruxelles/
      site.config.ts  content/  fonts.ts  site.css  components/ (propres au site)  docs/
  public/sites/<slug>/                images + CREDITS.md
  scripts/  tests/  docs/refonte/  docs/maquettes/
```

**Prouvé par le prototype du 13/10/2026** (build + `next start`) : layouts racines multiples, dont un sous `demo/<slug>/[lang]` avec `next/root-params` (`<html lang="de-CH">`) ; toutes les pages statiques (○ / ●) ; chaque page ne charge que le CSS de son site (deux `.reveal` contradictoires coexistent sans conflit) ; `@import "tailwindcss" source(none)` + `@source "../app/(site)"` ne génère que les classes du site ; une seule police préchargée par page ; réécriture traduite préfixée (`/demo/site-b/de/leistungen` sert la page `services`, statut 200) ; `X-Robots-Tag` limité à `/demo/:path*`.

**Reste à prouver en phase 0** : `proxy.ts` (redirection de langue sur `/demo/<slug>`), 404 globale avec plusieurs layouts racines (`global-not-found`, expérimental) et 404 propres à chaque site (catch-all `[...rest]` comme `demo3` / `demo4`), icônes et `opengraph-image` par site, routes d'API.

Principes :
- **Préfixe** : un helper de chemin par site (`/demo/<slug>`) pour `routePath()`, les liens de la config, les images, l'image de partage, le sitemap, le sélecteur de langue et les appels d'API. Plus aucune adresse interne en dur. Canonical, `hreflang`, Open Graph et JSON-LD des démos deviennent `https://<domaine>/demo/<slug>/…`.
- **Registre unique** (`sites/registry.ts`) : slug, préfixe, langues, pays, métier, statut (publié / brouillon), type (démo / client — un client n'y figure qu'avec son accord), données de fiche. Lu par le catalogue, le `generateStaticParams` des fiches, `next.config.ts` (réécritures, en-têtes), `proxy.ts`, le sitemap et les scripts. Chaque site déclare sa liste de pages **une seule fois** (défaut D3 du journal de `demo4`).
- `demo1` / `demo2` restent monolingues, sans préfixe de langue ; leur contenu n'est pas converti au format i18n pendant la refonte.
- Le site de l'offre est un site comme les autres (`sites/agence/`), plus le catalogue ; il peut devenir multilingue avec le moteur i18n existant.
- Chaque site reste autonome (son dossier, son groupe de routes, ses images) pour pouvoir plus tard être servi sur son propre domaine (réécriture par hôte) ou extrait en projet séparé : **ne pas l'implémenter maintenant**.
- Règles par pays (formats, identifiants légaux, autorité de protection des données) dans une table de données extensible, pas dans des conditions dispersées : la cible est l'Europe. N'ajouter aucun pays maintenant.

**Option B (repli)** : monorepo (workspaces npm) avec `apps/agence`, une app Next.js par démo et `packages/core` ; démos sur sous-domaines ou réunies sous un domaine par multi-zones. Seulement si un point « reste à prouver » échoue ou si je demande des déploiements indépendants. Preuves à l'appui.

### 7. Phases (arrêt obligatoire à chaque ⛔)

**Phase 0 — Audit et plan (aucune modification des démos)**
1. Lire les documents (§ 4) et la doc Next utile. Auditer les 4 démos : routes, composants (identiques / divergents / propres au site), `lib/`, CSS en collision, polices, images, API, variables d'environnement, scripts, chemins en dur. Les 4 audits sont indépendants : tu peux les confier à des sous-agents en parallèle.
2. Compléter le prototype hors du dépôt, sur les points « reste à prouver » (dossier temporaire ; réutiliser le `node_modules` d'une démo, par ex. `cp -c -R`, pour éviter tout téléchargement).
3. Écrire `docs/refonte/AUDIT.md` et `docs/refonte/PLAN_REFONTE.md` : arborescence cible, correspondance ancien → nouveau fichier, adresses ancien → nouveau, risques, critères de parité, phases détaillées avec cases à cocher (le plan doit permettre de reprendre dans une nouvelle session). Ajouter les décisions proposées dans `decision.md`.
4. ⛔ Compte rendu + **toutes les questions en une fois** : option A ou B ; slugs et adresses ; langues du site de l'offre (et préfixe de la langue par défaut) ; nom de l'offre et domaine ; identité légale réelle (pays d'établissement, forme, numéro d'entreprise, adresse, e-mail) ; tarifs affichés ou non ; démos déjà en ligne (faut-il des redirections ?) ; ordre de migration.

**Phase 1 — Filet de sécurité**
- Après mon accord sur les dépendances (Playwright + Chromium, `@axe-core/playwright`, Lighthouse) : captures de référence sur les **builds de production** des démos actuelles — toutes les pages dans la langue par défaut, l'accueil et 2 ou 3 pages clés dans les autres langues ; 375 × 812 et 1440 × 900 ; `reducedMotion: "reduce"` ; après défilement complet (images différées). Plus : liste des pages générées par chaque build, `npm run seo` (demo3, demo4), axe, Lighthouse mobile des accueils. Rangement : `docs/refonte/reference/` (captures ignorées par git).
- Un seul test de parité, paramétré par une table de correspondance (ancienne adresse `localhost:300x/…` ↔ nouvelle `localhost:3000/demo/<slug>/…`) ; bandeau démo masqué des deux côtés pendant la comparaison (il est vérifié à part).
- ⛔ Compte rendu.

**Phase 2 — Socle du projet unique**
- À la racine : `package.json`, `tsconfig` et ESLint (en excluant `demo*/`, les maquettes et `docs/`), PostCSS, `AGENTS.md` (avant tout `next dev`), `.env.example` unique, registre, helper de chemins, en-têtes `noindex` sur `/demo/:path*`, `proxy.ts`, sitemap et robots (site de l'offre seulement), 404 globale, page provisoire du site de l'offre, `.gitignore`, `.claude/launch.json` à un seul serveur.
- Build, lint, typecheck verts. ⛔ Compte rendu.

**Phase 3 — Migration à l'identique, un site à la fois**
- Déplacer la démo **telle quelle** : son code dans `sites/<slug>/` (copie privée, même divergente), ses pages dans son groupe de routes, ses images dans `public/sites/<slug>/`. Ne changer que les imports, les préfixes d'adresse et les chemins d'images et d'API. **Pas encore de factorisation.**
- Ordre proposé : `demo4` (le plus récent et le plus complexe : il valide tout de suite l'i18n préfixée) → `demo3` → `demo2` → `demo1`.
- Pour chaque site : pages toutes statiques et aussi nombreuses qu'avant ; parité visuelle (chaque écart expliqué ou corrigé) ; formulaire en simulation ; sélecteur de langue ; réécritures et redirections 308 ; redirection de langue sur la racine du site ; `noindex` vérifié par requête ; SEO et axe au moins au niveau de référence.
- ⛔ après le premier site (pour valider le modèle), puis ⛔ en fin de phase.

**Phase 4 — Factorisation dans `core/`**
- Une famille de fichiers à la fois : les identiques d'abord, puis les divergents (garder la version la plus aboutie ; préserver le rendu de chaque site par des options dont la valeur par défaut reproduit l'existant, comme dans les journaux). Parité vérifiée après chaque famille.
- Corrections « à reporter » des journaux et défaut axe de `demo4` : **les lister d'abord**, avec l'effet visible attendu et des captures avant / après ; j'approuve avant application.
- `npm run seo` unique pour tous les sites, via le registre ; les échecs de `demo1` / `demo2` (titles trop longs de `demo2`) sont listés, pas corrigés sans mon accord (c'est du contenu). Script de contraste prévu par `REGLES_DE_DESIGN.md` (§ 2.4 et § 9).
- Bandeau démo commun : traduit dans la langue de la démo, liens « Retour au catalogue » et « Je veux un site comme celui-ci » vers le contact de l'offre (au lieu du `mailto:` fictif actuel), hauteur fixe (pas de CLS), repère `aside` étiqueté.
- ⛔ Compte rendu.

**Phase 5 — Site de l'offre et catalogue**
- 5a. Trois maquettes HTML animées autonomes dans `docs/maquettes/agence/` (comme pour `demo3` / `demo4`) : palette propre (aucune couleur des démos, V23), deux polices maximum, rendu premium (`REGLES_DE_DESIGN.md`), catalogue mis en valeur. ⛔ Je choisis.
- 5b. Implémentation :
  - accueil : promesse, aperçu du catalogue, méthode, FAQ, appel à l'action ;
  - catalogue : cartes (capture, nom, métier · ville, pays, langues, fonctionnalités, mention « démo fictive ») ; filtres métier / pays / langue / fonctionnalité utilisables au clavier, nombre de résultats annoncé, tout visible sans JS ;
  - fiche par démo : captures mobile et bureau, ce que la démo montre, palette et polices, langues, pages, mesures datées, boutons « Voir la démo » et « Je veux un site comme celui-ci » ;
  - offres (contenu à fournir, rien d'inventé) ; contact (socle de formulaire commun, simulation, consentement RGPD / nLPD, démo d'intérêt pré-remplie) ; mentions légales et confidentialité (« à compléter ») ;
  - données du catalogue dérivées des configs des sites (une seule source) ; captures générées par `npm run captures` depuis le build, en WebP ≤ 150 Ko, régénérables ;
  - SEO : titles 50–60, descriptions 140–160, un seul `h1`, JSON-LD `Organization` / `ProfessionalService` (vraies données seulement), `BreadcrumbList`, `ItemList` pour le catalogue ; jamais de `LocalBusiness` d'une entreprise fictive sur les pages de l'offre ; aucun traceur (proposer une mesure sans cookie si utile).
- ⛔ Compte rendu.

**Phase 6 — Qualité**
- Vitest (formats par pays, booking, chemins et registre, schémas zod, intégrité du contenu) ; Playwright (navigation, formulaires, menu mobile, langues, avant / après, pause des animations) ; axe sur toutes les pages (0 violation) ; Lighthouse mobile sur l'accueil de chaque site, le catalogue et une fiche (Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO 100 hors pénalité due au `noindex` volontaire) ; liens internes ; en-têtes de sécurité (CSP compatible avec des pages statiques, sans nonce qui forcerait le rendu dynamique : expliquer le compromis) ; `npm audit`.
- ⛔ Compte rendu.

**Phase 7 — Nettoyage et documentation**
- Sur mon accord explicite seulement : suppression de `demo1` … `demo4` (l'historique git les garde) ; plans, journaux et maquettes déplacés dans `sites/<slug>/docs/` et `docs/maquettes/`.
- `npm run new-site -- <slug> --from <slug>` (site créé en brouillon, absent du catalogue) + check-list de duplication dans le README.
- Mettre à jour `CLAUDE.md` (structure, commandes, état actuel), `CAHIER_DES_CHARGES.md` (§ 1, 4, 13, 14), `REGLES_DE_DESIGN.md` si besoin, `decision.md` et le README. Préparer, sans l'exécuter, la configuration Vercel à un seul projet.
- ⛔ Compte rendu final.

### 8. Adresses proposées (à valider)

| Page | Adresse |
|---|---|
| Accueil de l'offre | `/` |
| Catalogue | `/exemples` |
| Fiche d'une démo | `/exemples/<slug>` |
| Démo en direct | `/demo/<slug>/…` (ex. `/demo/dentiste-bruxelles/nl/behandelingen`) |
| Offres · méthode · contact · légal | `/offres` · `/methode` · `/contact` · `/mentions-legales` · `/confidentialite` |

Slugs : `plombier-lyon` (demo1), `restaurant-marseille` (demo2), `paysagiste-lausanne` (demo3), `dentiste-bruxelles` (demo4). Si le site de l'offre devient multilingue, trancher dès la phase 0 entre « français sans préfixe » et « toutes les langues préfixées », pour ne pas changer d'adresses après la mise en ligne.

### 9. Comptes rendus et traçabilité

- À chaque ⛔, en moins d'une page : **Fait · Vérifié** (commandes et résultats réels) **· Différences visibles** (captures) **· Décisions proposées · Questions · Suite**. Le détail va dans les fichiers.
- Tenir `docs/refonte/JOURNAL.md` (problème → correction → fichier), cocher `PLAN_REFONTE.md` au fil de l'eau, compléter `decision.md` (numéros suivants : V48, T53, P25) et l'état actuel de `CLAUDE.md`.
- En fin de phase : proposer un commit (fichiers, message) et attendre mon accord.

### 10. Démarrage

Commence la phase 0. Si une hypothèse des § 5 et 6 est fausse, dis-le avec la preuve et adapte le plan au lieu de la suivre.

---

## Relance (nouvelle session)

> Lis `docs/refonte/PLAN_REFONTE.md`, `docs/refonte/JOURNAL.md` et `decision.md`, puis reprends à la première case non cochée. Mêmes règles que `PROMPT_REFONTE.md`. Arrête-toi au prochain ⛔ avec le compte rendu.

Exemple de réponse au premier arrêt :

> Validé : option A, adresses et slugs proposés, site de l'offre en français seulement pour l'instant, ordre demo4 → demo1. Consigne-le dans `decision.md` et passe à la phase 1.
