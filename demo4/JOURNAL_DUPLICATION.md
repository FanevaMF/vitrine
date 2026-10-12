# Journal de duplication demo3 → demo4

Chaque endroit où dupliquer `demo3` demande de toucher au **code** (et pas seulement à `site.config.ts`, au thème, au contenu ou aux images). Alimente P8 et la check-list de duplication.

| # | Date | Fichier | Problème | Correction dans demo4 | Reporter ? |
|---|---|---|---|---|---|
| D1 | 12/10/2026 | `package.json`, `package-lock.json`, `README.md` | Nom et description de `demo3` | Renommés, README réécrit | Non (normal) |
| D2 | 12/10/2026 | `i18n/config.ts`, `i18n/dictionary.ts`, `proxy.ts` | Langues `fr`/`en`/`de` et formats `-CH` écrits dans le code | `fr`/`nl`/`en`, `fr-BE`/`nl-BE`/`en-BE` : **trois lignes à changer**, le reste de l'architecture i18n a fonctionné tel quel | Non (attendu) |
| D3 | 12/10/2026 | `i18n/routes.ts`, `app/[lang]/*`, `app/sitemap.ts`, `lib/languageSwitch.ts`, `scripts/seo-check.mjs` | Clés de pages et éléments traduits propres au paysagiste (services, projets) | Nouvelles clés (soins, première visite, urgences…) ; table des slugs des soins | Prévoir une liste de pages déclarée **une seule fois** (aujourd'hui répétée dans 4 fichiers) |
| D4 | 12/10/2026 | `lib/booking.ts` (de `demo2`) | `label`, `maxGuests` propres au restaurant ; jours en minuscules forcées (faux en anglais) | Champs retirés ; option `lowercase` ; `nextSlot()` ajouté | Oui (`demo2`) |
| D5 | 12/10/2026 | `lib/appointment.ts`, `app/api/appointment` | Réservation de `demo2` : messages d'erreur en français dans le schéma | Erreurs = codes traduits (modèle du devis de `demo3`) ; motif en liste fermée, aucun champ de santé | Oui (`demo2`) |
| D6 | 12/10/2026 | `lib/seo.ts` | `areaServed` = communes ; pas d'horaires ni de langues dans le JSON-LD | `Dentist` : horaires depuis `booking`, `availableLanguage`, `medicalSpecialty` | Oui (horaires depuis `booking`) |
| D7 | 12/10/2026 | `app/[lang]/layout.tsx` | Conversion des clés de couleur : `halo1` devient `--halo-1` | Variables CSS alignées (`--color-halo1: var(--halo-1)`) | À savoir |
| D8 | 12/10/2026 | `components/*` | Composants du concept « Courbes de niveau » | Nouveau jeu pour le concept C (hero qui respire, galerie en parallaxe, récit de visite, exercice de respiration, panneau photo) ; textes en props | Disponibles pour toute démo |
| D9 | 12/10/2026 | `Header`, `MotionPause` | Un `Button` (classe `inline-flex`) ne se masque pas avec `hidden` (déjà noté en D15 de `demo3`) | Enveloppe `div hidden lg:block` ; classes d'affichage exclusives | **Oui** : règle générale |
| D10 | 12/10/2026 | `PageIntro` | Halos décoratifs qui débordaient à droite sur mobile (503 px pour 375) | `overflow-x: clip` sur l'en-tête de page ; `overflow-x: clip` sur `body` ne suffit pas | Oui (vérifier les autres démos) |
| D11 | 12/10/2026 | `Header` | En-tête translucide : liens gris à 4,13:1 au-dessus d'une section sombre | Fond à 92 % et liens couleur nuit | Oui (`demo3` pilule flottante à vérifier) |
| D12 | 12/10/2026 | `globals.css` | Boutons fixés en bas (barre mobile, pause) peuvent masquer l'élément qui a le focus | `scroll-padding-bottom` sur `html` (WCAG 2.4.11) | **Oui** (toutes les démos ont une barre mobile) |
| D13 | 12/10/2026 | `MotionPause` (nouveau) | `MotionToggle` de `demo3` ne met en pause qu'une zone | Pause **globale** (`html[data-paused]`), boutons synchronisés, bouton flottant | Oui |

**État de la copie (12/10/2026)** : `demo3` copié sans `node_modules`, `.next`, `public/images`, maquettes ni plan ; fichiers propres au paysagiste retirés ; `typecheck`, `lint`, `seo` (45/45) et `build` (52 pages statiques) verts.
