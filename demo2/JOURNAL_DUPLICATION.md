# Journal de duplication demo1 → demo2

Chaque endroit où dupliquer `demo1` a demandé de toucher au **code** (et pas seulement à `site.config.ts`, au thème ou aux images). Sert à la check-list de duplication (phase 9 de `demo1`) et à la décision P8.

| # | Date | Fichier | Problème | Correction dans demo2 | Reporter dans demo1 ? |
|---|---|---|---|---|---|
| J1 | 02/10/2026 | `app/opengraph-image.tsx` | Le build échoue si la photo du hero n'existe pas encore (lecture du fichier sans repli) ; type MIME forcé en JPEG | Repli « texte seul » via `imageAvailable`, MIME selon l'extension | Oui |
| J2 | 02/10/2026 | `app/icon.svg`, `app/favicon.ico` | Couleur `#0B2545` et lettre « M » en dur : l'icône reste celle de Martin Plomberie | Remplacés par `app/icon.tsx` généré depuis `business.name` et `theme.colors.brand` | Oui |
| J3 | 02/10/2026 | `README.md`, `package.json` | Nom et description propres à demo1 | Réécrits | Non (normal) |
| J4 | 02/10/2026 | `lib/fonts.ts` | Polices en appels statiques (contrainte `next/font`, T6) | À changer en phase 4 | Non (attendu) |
| J5 | 02/10/2026 | `QuoteForm`, `/api/devis`, `BeforeAfterSlider`, `ServicesGrid`… | Sections propres à un artisan, toujours affichées | Accueil piloté par `pages.home.sections` (liste ordonnée de clés) ; composants d'artisan retirés de demo2 | Oui (P16) |
| J6 | 02/10/2026 | `components/sections/Hero.tsx` | Icône de repli `Wrench` (clé à molette) en dur ; bouton secondaire obligatoire | Props `fallbackIcon` et `secondaryCta` facultatif | Oui |
| J7 | 02/10/2026 | `Header`, `MobileMenu`, `MobileCallBar`, `layout.tsx` | Prop `quote` (devis) : l'action principale n'est pas toujours un devis | Renommée `action` ; `ctas.primary*` dans la config | Oui |
| J8 | 02/10/2026 | `components/layout/Footer.tsx` | Assurance et zone d'intervention obligatoires | Remplacées par `badge` et `extra` facultatifs | Oui |
| J9 | 02/10/2026 | `app/api/devis/route.ts` | Limite de débit, lecture plafonnée du corps et IP client codées dans la route | Extraites dans `lib/apiGuard.ts`, réutilisables par tout formulaire | Oui |
| J10 | 02/10/2026 | `/api/devis/token`, `QUOTE_FORM_SECRET` | Jeton et secret nommés « devis » | `/api/form-token` et `FORM_SECRET` | Oui (penser à la variable sur Vercel) |
| J11 | 02/10/2026 | `business.hours` (texte) | Horaires saisis à la main, sans lien avec le JSON-LD ni le formulaire | Calculés depuis `booking` (`lib/booking.ts`, `lib/hours.ts`) | Si utile pour un artisan |
| J12 | 02/10/2026 | `components/sections/Reviews.tsx` | Note moyenne obligatoire (risque d'en inventer une) ; champs `city`/`service` d'artisan | `average` facultatif ; champ `context` | Oui |
| J13 | 02/10/2026 | `lib/format.ts` | Pas de formatage d'heure ni de date calendaire | `formatTime` (FR « 19 h 30 », CH/BE « 19h30 ») et `formatIsoDate` | Oui |
| J14 | 02/10/2026 | `app/globals.css` | Styles de base hors couche : `text-white` sans effet sur les titres (invisibles sur fond foncé) | Placés dans `@layer base` | **Oui, en priorité** (tâche proposée) |
| J15 | 02/10/2026 | `globals.css`, composants | Rayons, ombres, graisse des titres, casse des boutons, halos et pastille du logo écrits en dur | Pilotés par `theme.style` (variables CSS) ; `font-display`, `eyebrow`, `btn-type`, `decor-blob`, `logo-mark` | Oui |
| J16 | 02/10/2026 | `components/sections/Hero.tsx` | Une seule mise en page | Variante `immersive` (plein écran) en plus de `split` | Oui |
| J17 | 02/10/2026 | `MobileCallBar.tsx` | Le bouton plein est toujours « Appeler » | `emphasis: "call" \| "action"` | Oui |
| J18 | 02/10/2026 | `Header`, `Footer`, `Card`, `PageIntro`, `SectionTitle` | Une seule mise en page possible : tous les sites se ressemblent | Variantes pilotées par `theme.style` (`header`, `footer`, `cards`, `pageIntro`) et sur-titres `kicker` ; `HeaderNavSplit` | Oui (le défaut reste l'allure de `demo1`) |
| J19 | 02/10/2026 | `globals.css`, `Hero`, `Button`, `MediaFrame`, `Footer` | Mouvement limité aux apparitions au défilement | Niveau `theme.style.motion` (`subtle` / `editorial`) ; classes `hero-zoom`, `mask-line`, `media-frame`, `btn-sweep`, `footer-wordmark` ; section `Marquee` | Oui (`subtle` par défaut = rien ne change pour `demo1`) |
| J20 | 02/10/2026 | `Hero.tsx`, `globals.css` | — | Nouvelle variante `horizon` (défilement natif CSS) | Disponible pour toute démo |
| J21 | 02/10/2026 | `components/menu/RotatingTable.tsx`, `components/ui/MotionToggle.tsx` | Aucune pause possible sur les animations en boucle (WCAG 2.2.2) | Bouton pause générique (`data-motion-scope`) ; table tournante réutilisable | Oui pour `MotionToggle` si `demo1` ajoute une boucle |
