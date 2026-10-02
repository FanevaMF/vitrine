# Journal des décisions

> Mis à jour le 2 octobre 2026.
> **Règle :** une décision n'est marquée « Validée » que si le porteur du projet l'a confirmée. Les recommandations de Claude restent « Proposée » tant qu'elles ne sont pas validées.
> Statuts : ✅ Validée · 🟡 Proposée (en attente) · ❌ Rejetée · 🔁 Remplacée

---

## 1. Décisions validées

| # | Date | Décision | Détail |
|---|---|---|---|
| V1 | 02/10/2026 | **Objectif du projet** | Créer des sites vitrines **référencés (SEO)** et proposer un service de création de sites web à des professionnels en **France, Suisse et Belgique** |
| V2 | 02/10/2026 | **Un dossier = un site** | `demo1`, `demo2`… sont chacun un site vitrine complet et autonome |
| V3 | 02/10/2026 | **Cahier des charges en `.md`** | Fichier `CAHIER_DES_CHARGES.md`, détaillé |
| V4 | 02/10/2026 | **Lancement de la phase 1 sur `demo1`** | Socle Next.js, sans attendre les décisions ouvertes |
| V5 | 02/10/2026 | **Règles de design** | Rendu de type « site premium sur CMS visuel » (Webflow/Framer), **animations et motion design**, **choix de couleurs réfléchi**, **suivre les tendances** → `REGLES_DE_DESIGN.md` |
| V6 | 02/10/2026 | **Photos libres de droits** | Utiliser Unsplash ou Pexels |
| V7 | 02/10/2026 | **Plan détaillé de `demo1`** | Fichier `demo1/PLAN_DEMO1.md` |
| V8 | 02/10/2026 | **Fichier de décisions** | Ce document |
| V9 | 02/10/2026 | **Avant/après des démos** | Paires illustratives marquées « exemple » (valide P6) |
| V10 | 02/10/2026 | **Hébergement : Vercel** | Valide P1 — à faire après la mise sur GitHub |
| V11 | 02/10/2026 | **E-mails du formulaire : Resend** | Valide P2 — à faire après la mise sur GitHub |
| V12 | 02/10/2026 | **Mettre le projet sur GitHub d'abord** | Avant Vercel et Resend |
| V13 | 02/10/2026 | **Un seul dépôt privé `FanevaMF/vitrine`** | Tout le dossier (documents + demo1 + demo2) ; Vercel déploiera chaque démo depuis son sous-dossier. Ne tranche pas P8 (partage du code entre démos), qui reste en attente |
| V14 | 02/10/2026 | **Portrait du gérant de `demo1` avec un visage** | Photo Unsplash `63TPRKUxhmA` (Divaris Shirichena), présentée comme le gérant fictif ; bandeau démo + mentions « fictif » ; à ne jamais réutiliser sur un site client (valide P7) |

---

## 2. Décisions techniques prises pendant la mise en œuvre (par Claude, à revoir si besoin)

Elles découlent de V4 et du cahier des charges. Le porteur du projet peut les contester.

| # | Date | Décision | Raison |
|---|---|---|---|
| T1 | 02/10/2026 | Next.js 16, React 19, Tailwind 4, zod 4, TypeScript strict | Choix de la stack du cahier des charges § 4.1 |
| T2 | 02/10/2026 | Le contenu vit dans `site.config.ts` ; aucun texte en dur dans les composants | Duplication rapide d'une démo à l'autre |
| T3 | 02/10/2026 | `settings` et `uiLabels` ajoutés à `site.config.ts` (pays, locale, devise, `isDemo`, `indexable`, type schema.org, libellés d'interface) | Rendre le pays et l'indexation configurables sans toucher au code |
| T4 | 02/10/2026 | Menu mobile en `<dialog>` modal natif, FAQ en `<details>` | Accessibilité (focus piégé, clavier) sans bibliothèque |
| T5 | 02/10/2026 | Couleurs injectées en variables CSS depuis `theme.colors` | Une seule source de vérité pour le thème |
| T6 | 02/10/2026 | Polices Montserrat et Inter via `next/font` ; appels statiques dans `lib/fonts.ts` | Contrainte de `next/font` (changer de police = modifier ce fichier) |
| T7 | 02/10/2026 | `demo1` en `noindex` via `settings.indexable = false` (meta + `robots.txt` `Disallow: /`) | Éviter qu'une démo fictive soit prise pour une vraie entreprise |
| T8 | 02/10/2026 | `lib/format.ts` gère prix, téléphone (E.164), adresse, code postal et date pour FR, CH et BE | Exigence multi-pays |
| T9 | 02/10/2026 | Formulaire : schéma zod partagé client/serveur ; `/api/devis` avec honeypot, délai minimal 3 s, limite de débit en mémoire, photo ≤ 5 Mo | Sécurité de base ; limite en mémoire à remplacer en production |
| T10 | 02/10/2026 | Dépôt git créé par `create-next-app` dans `demo1` supprimé | Le dossier parent n'est pas un dépôt ; pas de git imbriqué |
| T11 | 02/10/2026 | `AGENTS.md` et `CLAUDE.md` générés par Next conservés | Consignes officielles du framework |
| T12 | 02/10/2026 | Accent du bouton : passer de `#EA580C` (3,56:1, échoue AA) à **`#C2410C`** (5,18:1) ; survol `#B93C0A` ; accent sur fond sombre `#FB923C` | Contrastes calculés pour respecter WCAG 2.1 AA |
| T13 | 02/10/2026 | Animations : CSS d'abord, composants `Reveal` / `CountUp` maison, seulement `transform` et `opacity`, `prefers-reduced-motion` obligatoire, pas de GSAP/Lottie par défaut | Performance et accessibilité prioritaires sur l'esthétique |
| T14 | 02/10/2026 | Photos : téléchargées, auto-hébergées, `CREDITS.md`, pas de lien direct vers les banques ; visages de stock évités pour un « gérant » fictif ; avant/après illustratifs | Performance, vie privée, éviter de tromper (cadre de V6) |
| T15 | 02/10/2026 | Aucun avis `Review`/`AggregateRating` dans le JSON-LD des démos | Les avis sont fictifs |
| T16 | 02/10/2026 | `demo1` : France, Lyon, plomberie, entreprise fictive, numéro dans la plage ARCEP `04 65 71 xx xx` | Contenu existant, utilisé comme référence |

| T17 | 02/10/2026 | Démo non indexée : `robots.txt` **autorise** le crawl (sauf `/api/`) ; le `noindex` passe par la balise meta **et** l'en-tête `X-Robots-Tag` (remplace le `Disallow: /` de T7) | Un robot bloqué par `robots.txt` ne lit pas le `noindex` et peut indexer l'URL quand même |
| T18 | 02/10/2026 | Anti-robots du formulaire : jeton HMAC signé par le serveur (`/api/devis/token`), valable 24 h, délai minimal 3 s ; variable **`QUOTE_FORM_SECRET` obligatoire en production** | L'horodatage fourni par le navigateur pouvait être omis ou falsifié |
| T19 | 02/10/2026 | `/api/devis` : corps lu avec plafond réel (5 Mo + 100 Ko) même sans `Content-Length` ; IP lue dans `x-real-ip` puis dernière entrée de `X-Forwarded-For` ; éviction des IP les plus anciennes au lieu de tout vider | Corrections de la relecture de code (saturation mémoire, contournement de la limite de débit) |

> T12 et T13 sont appliqués (phase 2). T14 est appliqué pour 6 photos. T15 reste à vérifier en phase 5 (SEO).

---

## 3. Décisions proposées, en attente de validation

| # | Sujet | Recommandation de Claude | Alternatives | Bloque |
|---|---|---|---|---|
| P1 | ~~Hébergement~~ | → validée (V10) | | |
| P2 | ~~Envoi des e-mails~~ | → validée (V11) | | |
| P3 | Conservation des demandes de devis | Non : envoi par e-mail uniquement en V1 | Base de données | Phase 4 |
| P4 | Démos indexées ou `noindex` | `noindex` | Indexées | Phase 5 |
| P5 | Domaine de démo | Sous-domaine du prestataire | Domaine dédié | Phase 8 |
| P6 | ~~Avant/après des démos~~ | → validée (V9) | | |
| P7 | ~~Portrait du « gérant »~~ | → validée (V14) | | |
| P8 | Mutualisation du code entre démos | Copie manuelle en V1 | Monorepo, dépôt « template » | `demo2` |
| P9 | Langues | Français seul en V1 | Bilingue dès `demo2` | `demo2` |
| P10 | **Métier et pays de `demo2`** | Électricien à Genève (Suisse romande) | Belgique ; autre métier | `demo2` |
| P11 | Mode du formulaire en démo | Simulation (aucun e-mail envoyé) | Envoi réel vers une boîte de test | Phase 4 |
| P12 | Nom commercial de l'offre et tarifs | À définir | — | Offre commerciale |

---

## 4. Points à vérifier avant usage

| # | Point | Raison |
|---|---|---|
| C1 | Plages de numéros fictifs **suisse** et **belge** | Marquées « à vérifier » dans le cahier des charges ; ne pas les utiliser avant confirmation |
| C2 | Mentions légales et politiques de confidentialité par pays | Bases à faire valider par un juriste ; pas de conseil juridique |
| C3 | Conditions des licences Unsplash / Pexels au moment du téléchargement | Les licences peuvent évoluer ; noter la version consultée dans `CREDITS.md` |

---

## 5. Historique des changements de ce fichier

| Date | Changement |
|---|---|
| 02/10/2026 | Création : V1–V8, T1–T16, P1–P12, C1–C3 |
| 02/10/2026 | Ajout de V14 (portrait avec visage) |
| 02/10/2026 | Ajout de T17–T19 (corrections de la relecture de code) ; T7 remplacée par T17 |
