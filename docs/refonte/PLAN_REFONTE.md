# Plan de la refonte : un seul projet (site de l'offre + catalogue + démos)

> Décision V47 (13/10/2026). Prompt d'origine : [`PROMPT_REFONTE.md`](../../PROMPT_REFONTE.md). Journal : [`JOURNAL.md`](JOURNAL.md).
> Ce plan permet de reprendre dans une nouvelle session : reprendre à la première case non cochée.

## 1. Architecture retenue (option A, décisions T53–T60 de `decision.md`)

Une seule application Next.js 16 à la racine. **Chaque site a son groupe de routes et son propre layout racine** : il n'importe que ses polices et son CSS ; passer d'un site à l'autre recharge la page.

```
vitrine/
  app/
    (agence)/                                                site de l'offre : /, /exemples, /exemples/<slug>, /methode, /offres, /contact, légal
    (plombier-lyon)/demo/plombier-lyon/…                     ex-demo1
    (restaurant-marseille)/demo/restaurant-marseille/…       ex-demo2
    (paysagiste-lausanne)/demo/paysagiste-lausanne/[lang]/…  ex-demo3 (layout racine sous [lang], next/root-params)
    (dentiste-bruxelles)/demo/dentiste-bruxelles/[lang]/…    ex-demo4
    api/contact, api/form-token                              formulaire du site de l'offre
    robots.ts  sitemap.ts                                    uniques (sitemap = site de l'offre seulement)
  core/        code commun sans contenu (lib/utils, apiGuard, formToken ; components/Container, JsonLd)
  sites/
    registry.ts                       registre unique : slug, préfixe, type, statut, indexation, i18n
    agence/                           config, contenu, catalogue, composants, CSS du site de l'offre
    <slug>/                           base.ts (SITE_BASE), site.config.ts, components/, lib/, i18n/, site.css
  public/demo/<slug>/images/          images de chaque démo (+ CREDITS.md)
  public/agence/captures/             captures des démos pour le catalogue (npm run captures)
  scripts/                            parity.mjs, seo-check.mjs, captures.mjs
  next.config.ts  proxy.ts            en-têtes noindex, adresses traduites, redirection de langue
  demo1 … demo4/                      anciens projets autonomes, gardés comme références de parité
```

| Ancien | Nouveau |
|---|---|
| `demoN/app/<route>` | `app/(<slug>)/demo/<slug>/<route>` |
| `demoN/components`, `lib`, `i18n`, `site.config.ts` | `sites/<slug>/…` (copie privée ; les fichiers identiques sont passés dans `core/`) |
| `demoN/app/globals.css` | `sites/<slug>/site.css` |
| `demoN/public/images/` | `public/demo/<slug>/images/` |
| `demoN/app/api/<x>` | `app/(<slug>)/demo/<slug>/api/<x>` → `/demo/<slug>/api/<x>` |
| `demoN/proxy.ts`, `next.config.ts` | `proxy.ts`, `next.config.ts` racines (pilotés par `sites/registry.ts`) |
| `https://plombier.votredomaine.fr/services` | `https://<domaine>/demo/plombier-lyon/services` |

## 2. Avancement

### Phase 0 — Audit et plan
- [x] Audit des 4 démos (pile identique, fichiers homonymes divergents, collisions CSS, chemins en dur)
- [x] Prototype : layouts racines multiples, `next/root-params` sous `demo/<slug>/[lang]`, CSS et polices isolés, réécriture préfixée, `noindex` ciblé
- [x] Points restants prouvés en vrai : `proxy.ts` préfixé, icônes et images de partage par site, API (voir R9, R10)

### Phase 1 — Filet de sécurité
- [x] Builds de production de référence des 4 démos (13 + 9 + 61 + 46 pages HTML)
- [x] Contrôle de parité sans dépendance : `npm run parity` compare le HTML de chaque page et le CSS chargé (au lieu de captures Playwright, qui demandaient un téléchargement)
- [ ] Captures de référence et axe (Playwright + axe-core : dépendances à valider)

### Phase 2 — Socle
- [x] `package.json`, verrou et `node_modules` (clone de `demo4`, aucun téléchargement), `tsconfig`, ESLint, PostCSS, `AGENTS.md`, `.env.example`, `.gitignore`
- [x] Registre, `next.config.ts` (noindex, adresses traduites, `/demo` → `/exemples`), `proxy.ts`, `robots.txt`, sitemap
- [x] `.claude/launch.json` : `vitrine` (dev, port 3005) et `vitrine-prod` (port 3010)

### Phase 3 — Migration à l'identique
- [x] `demo4` → `dentiste-bruxelles` · `demo3` → `paysagiste-lausanne` · `demo2` → `restaurant-marseille` · `demo1` → `plombier-lyon`
- [x] **Parité 125/125 pages identiques** (12 + 8 + 60 + 45), aucune classe CSS utilisée perdue
- [x] Vérifié par requêtes : langue selon le navigateur, adresses traduites (200) et internes (308), `noindex` sur pages et images, API sous le préfixe, 404 par site

### Phase 4 — Factorisation dans `core/`
- [x] Fichiers strictement identiques : `utils`, `Container`, `JsonLd` (4 sites), `apiGuard`, `formToken` (3 sites) — parité intacte
- [x] Bandeau démo : « Vous voulez le même ? » mène à la fiche du catalogue (`ficheHref`)
- [x] `npm run seo` commun à tous les sites (lit le HTML généré)
- [x] `npm run check:assets` : chaque ressource et chaque lien interne répond (621/621, 140/140) — a révélé R17 et R18, corrigés
- [ ] Fichiers divergents (`Button`, `Header`, `Footer`, `MobileMenu`, `PageIntro`, `Faq`, `TextSections`, `seo.ts`, `format.ts`…), une famille à la fois, avec options dont le défaut reproduit l'existant
- [ ] Corrections « à reporter » des journaux de duplication : **à lister avec l'effet visible attendu, puis à faire approuver**
- [ ] Défaut axe de `demo4` (bouton pause flottant sur les liens du pied de page)
- [ ] Script de contraste (`REGLES_DE_DESIGN.md` § 9)

### Phase 5 — Site de l'offre et catalogue
- [x] Version fonctionnelle : accueil, catalogue filtrable, 4 fiches, méthode, offres (sans tarifs), contact (simulation), mentions légales et confidentialité (« à compléter »), 404, icône, image de partage
- [x] Captures des démos générées par `npm run captures` (8 WebP, 34 à 54 Ko)
- [ ] Trois maquettes de direction artistique pour le site de l'offre, puis choix du porteur du projet (la version actuelle est une première proposition, en polices système)
- [ ] Nom de l'offre, domaine, identité légale réelle, tarifs (P12, P5, P26)

### Phase 6 — Qualité
- [x] Build, lint, typecheck verts ; parité ; SEO (site de l'offre 11/11, Lausanne 60/60, Bruxelles 45/45)
- [ ] SEO de `demo1` (1/12) et `demo2` (3/8) : titles trop longs, antérieurs à la refonte — **contenu, à valider**
- [ ] Vitest, Playwright, axe, Lighthouse (dépendances à valider), en-têtes de sécurité (CSP compatible avec des pages statiques)
- [ ] 404 des démos lisible sans JavaScript (R10)

### Phase 7 — Nettoyage
- [ ] Suppression de `demo1` … `demo4` (sur accord explicite ; l'historique git les garde) ; plans, journaux et maquettes déplacés dans `sites/<slug>/docs/`
- [ ] Script `npm run new-site -- <slug> --from <slug>`
- [ ] Configuration Vercel à un seul projet (V13 à revoir)

## 3. Vérifier

```bash
npm run build
npm run parity
npm run seo
npm run start   # puis, dans un autre terminal :
npm run check:assets
npm run lint
npm run typecheck
```

`npm run parity` suppose les builds des anciennes démos (`cd demoN && npx next build`) ; il compare chaque page après normalisation du préfixe, du domaine, des fichiers hachés, des identifiants React et des deux écarts voulus (favicon de `demo1`, lien du bandeau démo).
