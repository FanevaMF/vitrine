# Journal de duplication demo2 → demo3

Chaque endroit où dupliquer `demo2` demande de toucher au **code** (et pas seulement à `site.config.ts`, au thème ou aux images). Alimente P8 et la check-list de duplication.

| # | Date | Fichier | Problème | Correction dans demo3 | Reporter ? |
|---|---|---|---|---|---|
| D1 | 05/10/2026 | `package.json`, `package-lock.json` | Nom `demo2` | Renommés `demo3` | Non (normal) |
| D2 | 05/10/2026 | `README.md` | Description du restaurant | À réécrire (phase 10) | Non (normal) |
| D3 | 05/10/2026 | `app/` entier, `site.config.ts` | Texte et pays écrits dans un seul fichier de config ; pages à la racine de `app/` | `app/[lang]/…`, `i18n/` (config, routes, dictionnaire, contenu par langue), `proxy.ts` ; config neutre | Oui, si une démo devient multilingue |
| D4 | 05/10/2026 | `next.config.ts`, `i18n/routes.ts` | `next.config.ts` ne résout pas l'alias `@/` | Imports relatifs dans les fichiers qu'il importe | — |
| D5 | 05/10/2026 | `lib/format.ts` | Mention TVA fixée par pays, en français ; locale du CHF imposée | `formatPrice` reçoit `taxLabels` (texte de la langue) ; CHF toujours « CHF 1'200.– » | Oui |
| D6 | 05/10/2026 | `lib/seo.ts` | Métadonnées sans langue ; image de partage unique | `buildMetadata({ seo, lang, paths })` : hreflang, `og:locale`, image par langue | Oui |
| D7 | 05/10/2026 | `Header`, `MobileMenu`, `Footer` | Lien d'accueil `/` en dur ; pas d'emplacement pour la langue ; horaires obligatoires | `homeHref`, `languageSwitcher` / `extra` facultatifs, horaires facultatifs | Oui |
| D8 | 05/10/2026 | `Button.tsx`, `globals.css` | Bouton principal en `text-white` sur l'accent ; focus en `--accent` | Contour de marque + texte de marque ; focus en `--brand-600` | Selon la palette |
| D9 | 05/10/2026 | `lib/types.ts` | Types de contenu (`Img`, `Faq`…) exportés par `site.config.ts` | Déplacés dans `lib/types.ts` | Oui |
| D10 | 05/10/2026 | `Header.tsx` | Deux mises en page seulement | Variante `floating` (pilule flottante) | Oui |
| D11 | 05/10/2026 | `MobileCallBar`, `Header` | Bouton plein en `text-white` sur l'accent : illisible si l'accent est clair | Texte de marque + contour | **Oui, en priorité** si une palette à accent clair est utilisée |
| D12 | 05/10/2026 | `Footer.tsx` | Fond uni | Courbes de niveau décoratives et angles supérieurs arrondis (variante `columns`) | Selon le concept |
| D13 | 05/10/2026 | `components/scene/*`, `HeroHerbier`, `SeasonSelector`, `ProjectsRail`, `ProofBand` | — | Nouveaux composants du concept « Courbes de niveau » (génériques : textes en props) | Disponibles pour toute démo |
| D14 | 05/10/2026 | `lib/quote.ts`, `lib/imageResize.ts`, `QuoteForm`, `app/api/quote` | Le devis de `demo1` : messages d'erreur en français dans le schéma, une seule photo, 5 Mo | Erreurs = codes traduits par la page ; jusqu'à 5 photos réduites côté navigateur ; vérification de la signature du fichier ; API indépendante de la langue | Oui (priorité : réduction des photos et signature des fichiers) |
| D15 | 05/10/2026 | `Header.tsx` (variante `floating`) | Les points de rupture pensés pour 3 liens courts | Menu complet à partir de xl, téléphone à partir de 2xl ; enveloppe `div` autour d'un `Button` à masquer (sa classe `inline-flex` l'emporte sur `hidden`) | Oui |
| D16 | 05/10/2026 | `ServiceCards`, `ProjectsRail`, pages projet et prestation, `about` | Visuels dessinés uniquement | Photo via `MediaFrame` avec repli (icône ou scène SVG) si le fichier est absent ; `imageAlt` dans le contenu de chaque langue | Oui |
| D17 | 05/10/2026 | `Breadcrumb.tsx` et pages | JSON-LD `BreadcrumbList` émis deux fois (composant + page) | Émis par le composant seulement ; style en pastille | **Oui** (vérifier `demo1` et `demo2`) |
| D18 | 05/10/2026 | `scripts/seo-check.mjs` | Longueurs des titles et descriptions vérifiées à la main | Script `npm run seo` qui lit le contenu des 3 langues | Oui (adapter au contenu de chaque démo) |

**État de la copie (05/10/2026)** : `demo2` copié sans `node_modules`, `.next`, `tsconfig.tsbuildinfo` ni `public/images` ; `npm install` fait ; `typecheck`, `lint` et `build` verts **avant** toute modification (16 routes de restaurant encore présentes). **Puis** (5 octobre) : pages du restaurant retirées, architecture multilingue en place, `typecheck`, `lint` et `build` verts (39 pages statiques).
