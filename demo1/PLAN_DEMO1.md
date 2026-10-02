# Plan détaillé — demo1 « Martin Plomberie » (Lyon, France)

> Version 1.0 — 2 octobre 2026
> Références : [Cahier des charges](../CAHIER_DES_CHARGES.md) · [Règles de design](../REGLES_DE_DESIGN.md)
> Cases : ☐ à faire · ☑ fait

---

## 1. Rôle de demo1

Première démo **vitrine** de l'offre : prouver à un artisan français qu'on peut lui livrer un site rapide, beau, bien référencé, qui génère des appels. Elle sert aussi de **référence technique** : tout ce qui est validé ici est repris dans `demo2`.

| Élément | Valeur |
|---|---|
| Entreprise | Martin Plomberie (fictive), plombier à Lyon |
| Pays / langue | France · `fr-FR` · EUR |
| Style visuel | Marine `#0B2545` + accent orange brûlé `#C2410C`, Montserrat / Inter |
| Contenu | `site.config.ts` : 5 services, 8 réalisations, avis exemples, FAQ, 24 communes |
| Indexation | `noindex` (drapeau `settings.indexable`) |
| Hébergement cible | Vercel **[À DÉCIDER]** |

---

## 2. État actuel (au 2 octobre 2026)

### Fait ☑
- ☑ Contenu complet rédigé (`site.config.ts`, ~1135 lignes + `settings`, `uiLabels`)
- ☑ Socle Next.js 16 + React 19 + Tailwind 4 + zod ; build, lint et `tsc` OK
- ☑ Toutes les routes : `/`, `/services`, `/services/[slug]` (5), `/realisations`, `/a-propos`, `/contact`, `/mentions-legales`, `/confidentialite`, `sitemap`, `robots`, `404`
- ☑ Composants de base : en-tête, menu mobile (`<dialog>`), pied de page, barre d'appel mobile, bandeau démo, sections, slider avant/après minimal, formulaire de devis
- ☑ `lib/format.ts` (prix, téléphone, adresse FR/CH/BE), `lib/seo.ts`, `lib/validation.ts`
- ☑ `/api/devis` : validation serveur, honeypot, délai minimal, limite de débit mémoire
- ☑ JSON-LD de base : LocalBusiness, Service, FAQPage, BreadcrumbList

### À faire ☐
- Design premium et animations (règles de design)
- Images (aucune image n'existe encore)
- Envoi d'e-mail réel
- JSON-LD complet, contenu SEO affiné, pages légales finalisées
- En-têtes de sécurité
- Tests (aucun installé)
- Déploiement

---

## 3. Décisions à prendre avant d'avancer

| # | Décision | Recommandation | Bloque |
|---|---|---|---|
| D1 | Hébergement | Vercel | Phase 8 |
| D2 | Envoi d'e-mails du formulaire | Resend | Phase 4 |
| D3 | Conserver les demandes de devis en base ? | Non (e-mail seulement) en V1 | Phase 4 |
| D4 | Démo indexée ou `noindex` | `noindex` (évite la confusion avec une vraie entreprise) | Phase 5 |
| D5 | Domaine de démo | Sous-domaine du prestataire, ex. `plombier.<ton-domaine>` | Phase 8 |
| D6 | Photos | Unsplash / Pexels, auto-hébergées, `CREDITS.md` (voir règles de design § 7) | Phase 3 |
| D7 | Avant/après | Paires illustratives marquées « exemple » | Phase 3 |

---

## 4. Phases

### Phase 1 — Socle ☑ (terminée)
Voir § 2.

---

### Phase 2 — Design système et animations
**Agent :** `vitrine-design` · **Dépend de :** rien · **Durée indicative :** 1 à 2 jours

**2.1 Fondations**
- ☐ `theme` : accent `#C2410C`, survol `#B93C0A`, accent clair sur fond sombre `#FB923C`, jeu de variables complet (`--brand`, `--accent`, `--bg-alt`, `--text-muted`, `--border`…)
- ☐ Jetons de mouvement (`--ease-out`, `--dur-fast/base/slow`, `--stagger`) dans `globals.css`
- ☐ `prefers-reduced-motion` global
- ☐ Échelle typographique fluide (`clamp`), interlettrage des titres
- ☐ Jeu d'icônes unique (Lucide) ; brancher les champs `icon` des services et engagements

**2.2 Composants d'animation**
- ☐ `components/ui/Reveal.tsx` (IntersectionObserver, une seule fois, contenu visible sans JS)
- ☐ `components/ui/CountUp.tsx` (valeur finale dans le HTML)
- ☐ En-tête qui rétrécit au scroll (> 40 px)

**2.3 Refonte des sections**
- ☐ **Hero** : entrée en cascade, mot clé surligné, 2 boutons, 3 preuves, visuel plein cadre ; visible sans défiler sur mobile
- ☐ **Badges de confiance** : chiffres clés animés
- ☐ **Services** : grille bento, cartes avec image + icône + prix « à partir de »
- ☐ **Engagements** et **Étapes** : cartes numérotées, ligne de progression
- ☐ **Réalisations** : slider avant/après glissable (souris, tactile, clavier, `role="slider"`), **filtre par service**
- ☐ **Avis** : cartes + mention « exemple », étoiles SVG
- ☐ **Zone d'intervention** : carte + liste des communes en pastilles
- ☐ **FAQ** : `<details>` avec ouverture animée
- ☐ **CTA final** : fond marine, bouton `#FB923C`
- ☐ **Footer** : colonnes, liens, mention d'assurance
- ☐ **Barre d'appel mobile** : 64 px + zone sûre iOS, ne masque pas le footer
- ☐ Pages **Services**, **Service [slug]**, **À propos**, **Contact** : même système

**Critères de sortie**
- Lighthouse Accessibilité ≥ 95, CLS ≤ 0,1, contenu intact sans JS et avec `prefers-reduced-motion`
- Aucune couleur / durée en dur dans les composants
- Revue visuelle sur 360 / 768 / 1280 / 1920 px

---

### Phase 3 — Images
**Dépend de :** D6, D7 (peut se faire en parallèle de la phase 2)

**Liste des visuels** (`imageChecklist`) :
| Fichier | Format | Contenu |
|---|---|---|
| `hero-plombier.jpg` | 1920×1080 | Plombier au travail (cuisine, sans visage identifiable) |
| `gerant.jpg` | 4:5 | Portrait ou plan serré de dos / mains (voir D7 et règles § 7) |
| `carte-lyon.jpg` | 16:10 | Carte de Lyon et de la métropole (illustration SVG/PNG maison, **pas** de capture Google Maps) |
| `services/fuite.jpg` | 4:3 | Fuite sous évier |
| `services/debouchage.jpg` | 4:3 | Canalisation / siphon |
| `services/chauffe-eau.jpg` | 4:3 | Ballon d'eau chaude |
| `services/wc-robinetterie.jpg` | 4:3 | Robinet / WC |
| `services/salle-de-bain.jpg` | 4:3 | Salle de bain rénovée |
| `realisations/01…08-avant/apres.jpg` | 4:3 | 8 paires illustratives |
| `og-image.jpg` | 1200×630 | Image de partage |
| `favicon` + `apple-touch-icon` | — | Icône de marque |

**Tâches**
- ☐ Recherche Unsplash/Pexels, **sélection présentée pour validation** (photographe, lien, format, poids)
- ☐ Téléchargement des seules images validées
- ☐ Optimisation : AVIF/WebP + JPEG de repli, ≤ 150 Ko, `blurDataURL`
- ☐ Rangement selon `imageChecklist`, `alt` en français déjà dans la config
- ☐ `public/images/CREDITS.md` : fichier, photographe, banque, URL, date
- ☐ Visuels de remplacement SVG (dégradé + motif) tant qu'une image manque : jamais d'image cassée

**Critères de sortie :** 0 image 404, 0 image > 150 Ko, crédits complets, aucun logo de marque ni plaque lisible.

---

### Phase 4 — Formulaire de devis fonctionnel
**Agent :** `vitrine-architecture` · **Dépend de :** D2, D3 · **Durée :** 0,5 jour

- ☐ Brancher Resend dans `/api/devis` (clé `RESEND_API_KEY`, destinataire `QUOTE_TO_EMAIL`, expéditeur vérifié) — **aucun secret dans le dépôt**
- ☐ Échappement HTML du contenu de l'e-mail ; en-têtes protégés contre l'injection
- ☐ Limite de débit adaptée à la production (stockage partagé, ex. Upstash/Vercel KV, ou Turnstile) à la place de la mémoire locale
- ☐ Envoi de la photo jointe (≤ 5 Mo, jpeg/png/webp) ou suppression de l'option
- ☐ Amélioration progressive : formulaire utilisable **sans JavaScript** (Server Action)
- ☐ États chargement / succès / erreur, focus géré, `aria-live`
- ☐ Page de remerciement ou message de confirmation clair
- ☐ En démo : mode « simulation » (aucun e-mail envoyé, confirmation affichée avec mention de démo) pour ne pas recevoir de spam ni de vraies données

**Critères de sortie :** envoi réel testé de bout en bout, honeypot / délai / limite validés, aucune donnée personnelle en logs.

---

### Phase 5 — SEO
**Agent :** `vitrine-seo` · **Dépend de :** phases 2–3 (contenu et images stables), D4 · **Durée :** 0,5–1 jour

- ☐ Titles et descriptions uniques (50–60 / 140–160 caractères), un seul `h1`
- ☐ Canonicals absolues (`metadataBase`), Open Graph et Twitter Card avec `og-image`
- ☐ JSON-LD complet : `Plumber` (sous-type) avec `geo`, `priceRange`, `openingHoursSpecification`, `areaServed`, `sameAs` ; `Service` lié via `provider` ; `FAQPage` ; `BreadcrumbList`
- ☐ **Pas** de `Review`/`AggregateRating` en démo (avis fictifs)
- ☐ Sitemap avec `lastModified`, `robots` : `noindex` tant que `settings.indexable = false`
- ☐ Maillage interne : services ↔ réalisations ↔ zone ↔ contact, liens contextuels dans les textes
- ☐ Contenu local réel : quartiers, communes, particularités lyonnaises
- ☐ Pages légales France finalisées (LCEN) : éditeur, SIRET fictif, hébergeur, directeur de publication
- ☐ Politique de confidentialité (RGPD, CNIL) : données du formulaire, durée, droits
- ☐ Script de contrôle SEO (un seul H1, title/description uniques, canonical, JSON-LD valide)

**Critères de sortie :** validation du JSON-LD (Rich Results Test), Lighthouse SEO 100, 0 doublon title/description.

---

### Phase 6 — Sécurité et performance
**Agent :** `vitrine-architecture` · **Durée :** 0,5 jour

- ☐ En-têtes (`next.config.ts`) : CSP stricte, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`
- ☐ `npm audit` sans vulnérabilité haute ou critique
- ☐ Chasse au poids JS (le build actuel est ≈ 1 Mo non compressé) : n'importer que le nécessaire, composants clients minimaux, `next/dynamic` pour le slider si utile
- ☐ Budget : page d'accueil ≤ 500 Ko hors images différées
- ☐ Mesure Lighthouse mobile (Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO 100) avant et après animations

---

### Phase 7 — Tests et recette
**Agent :** `vitrine-test` · **Dépend de :** phases 2 à 6 · **Durée :** 1 jour

**Outils à installer :** Vitest, Playwright, axe-core, Lighthouse CI ; scripts `test`, `test:e2e`, `test:a11y`, `lighthouse`.

| Type | À couvrir |
|---|---|
| Unitaires | `format.ts` (prix, téléphone E.164, adresse), `validation.ts` (cas valides/invalides), intégrité du contenu (slugs uniques, liens internes valides, champs obligatoires) |
| E2E | Navigation complète, formulaire (succès / erreurs / honeypot / limite), menu mobile, slider avant/après (souris + clavier), liens `tel:` et `mailto:`, 404 |
| Accessibilité | axe sur toutes les pages, mobile et bureau ; clavier ; `prefers-reduced-motion` |
| Performance | Lighthouse CI avec seuils du cahier des charges |
| SEO | Script de contrôle (§ phase 5) |
| Visuel | Captures 360 / 768 / 1280 / 1920 px |

**Recette manuelle :** iPhone Safari, Android Chrome, bureau Chrome/Firefox ; lecteur d'écran sur l'accueil et le formulaire.

**Critères de sortie :** tous les tests verts, 0 erreur axe, seuils Lighthouse atteints.

---

### Phase 8 — Déploiement
**Dépend de :** D1, D5 · **Durée :** 0,5 jour

- ☐ Projet Vercel relié au dossier `demo1`, variables d'environnement renseignées
- ☐ Domaine / sous-domaine, DNS, SSL
- ☐ `settings.indexable = false` vérifié en production (`noindex`, `robots.txt`)
- ☐ Test du formulaire en production (mode démo)
- ☐ Lighthouse sur l'URL de production
- ☐ Bandeau démo visible ; lien « Vous voulez le même ? » pointe vers le vrai contact commercial

---

### Phase 9 — Documentation et passage de relais vers demo2
- ☐ `README.md` à jour : lancement, build, tests, déploiement, modification du contenu
- ☐ **Check-list de duplication** : fichiers à modifier (`site.config.ts`, images, thème), valeurs à remplacer, points légaux par pays
- ☐ Liste des composants communs vs spécifiques (base du futur template partagé)
- ☐ Capture d'écran et fiche portfolio de la démo

---

## 5. Dépendances et ordre

```
Phase 1 ☑ ──► Phase 2 (design) ──┐
                                  ├─► Phase 5 (SEO) ─► Phase 6 ─► Phase 7 (tests) ─► Phase 8 ─► Phase 9
Phase 3 (images) ─────────────────┤
Phase 4 (formulaire) ─────────────┘
```
Les phases 2, 3 et 4 peuvent avancer en parallèle (D2 requise pour la 4, D6/D7 pour la 3).

---

## 6. Définition de « terminé » pour demo1

1. Les 8 phases livrées, critères de sortie atteints.
2. Build, lint, `tsc` et tous les tests passent.
3. Lighthouse mobile : Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO 100 ; LCP ≤ 2,5 s ; CLS ≤ 0,1.
4. 0 erreur axe ; navigation clavier complète ; `prefers-reduced-motion` respecté.
5. 0 image manquante ; `CREDITS.md` complet.
6. Formulaire testé de bout en bout.
7. Site déployé, `noindex`, bandeau démo visible.
8. Documentation de duplication prête.

---

## 7. Risques et parades

| Risque | Parade |
|---|---|
| Animations qui dégradent le LCP / CLS | Seuls `transform` / `opacity`, mesure Lighthouse avant/après, hero sans attente d'animation |
| Poids JS élevé | Server Components par défaut, composants clients minimaux, audit du bundle |
| Photos de stock incohérentes | Sélection validée avec toi, même étalonnage, même ratio |
| Démo prise pour une vraie entreprise | Bandeau démo, `noindex`, mentions « fictif », numéros de la plage ARCEP |
| Spam sur le formulaire | Honeypot, délai, limite de débit partagée, Turnstile si nécessaire |
| Contenu fictif confondu avec du légal | Mentions « fictif » visibles dans les pages légales |
| Dérive de la démo vs template | Phase 9 : liste commun / spécifique, avant de lancer demo2 |
