# Plan détaillé — demo2 « restaurant gastronomique à Marseille » (France)

> Version 0.2 — 2 octobre 2026
> Métier, pays, ville et type **validés** (V16). Les autres points restent « proposés » (voir § 2).
> Références : [Cahier des charges](../CAHIER_DES_CHARGES.md) · [Règles de design](../REGLES_DE_DESIGN.md) · [Décisions](../decision.md) · [Plan demo1](../demo1/PLAN_DEMO1.md)
> Cases : ☐ à faire · ☑ fait

---

## 1. Rôle de demo2

Deuxième démo de l'offre : prouver qu'on ne fait pas que des sites d'artisans. Là où `demo1` pousse à **appeler en urgence**, `demo2` doit donner **envie de réserver** : ambiance, carte, chef, expérience.

Elle sert aussi à **rendre le socle générique** : les sections propres à un métier (devis, avant/après, carte, réservation) deviennent optionnelles et pilotées par `site.config.ts`.

| Élément | Valeur |
|---|---|
| Établissement | **Le Havre**, restaurant gastronomique fictif à Marseille (V21) ; chef **Camille Ferrand** (fictif, V17) |
| Pays / langue | France · `fr-FR` · EUR · français seul (P9, proposé) |
| Téléphone | Plage fictive ARCEP `04 65 71 xx xx` (même plage que `demo1`) |
| Légal | LCEN, RGPD/CNIL ; SIRET fictif signalé comme tel |
| Indexation | `noindex` (`settings.indexable = false`), bandeau démo |
| Réservation | Formulaire maison en mode simulation, aucun e-mail envoyé (V18) |
| Hébergement | Vercel, projet relié au sous-dossier `demo2` (V10, V13) |

**Ce qu'on s'interdit (démo fictive)**
- Aucune distinction inventée présentée comme réelle (étoiles, toques, guides, prix). Si besoin : mention « exemple » visible.
- Aucun avis présenté comme réel ; pas de `Review` / `AggregateRating` dans le JSON-LD.
- Aucune adresse correspondant à un vrai restaurant.

---

## 2. Décisions à prendre

| # | Décision | Recommandation | Bloque |
|---|---|---|---|
| P8 | Partage du code entre démos | Copie de `demo1` + généralisation des sections ; template partagé plus tard | Phase 1 |
| P9 | Langues | Français seul en V1 (l'anglais aurait du sens pour la clientèle touristique : à garder pour plus tard) | Phase 3 |
| D2-1 | Nom de l'établissement et du chef (fictifs) | À choisir ; vérifier l'absence d'homonyme à Marseille | Phase 3 |
| D2-2 | Portrait du chef | Photo sans visage identifiable (mains, dressage) ; sinon décision explicite comme V14 | Phase 5 |
| D2-3 | Réservation | Formulaire maison en simulation (alternative : lien vers un outil externe type TheFork / Zenchef, à ne pas intégrer en démo) | Phase 2 |
| D2-4 | Mentions sur le vin (loi Évin) | Accords mets-vins sobres, avec le message sanitaire ; à faire valider | Phase 3 |
| D2-5 | Démarrer avant la fin de `demo1` ? | Finir d'abord la phase 6 (sécurité) de `demo1` | Phase 1 |

---

## 3. Phases

### Phase 1 — Socle copié depuis demo1 ☑ (terminée le 02/10/2026, voir `JOURNAL_DUPLICATION.md`)
**Agent :** `vitrine-architecture` · **Durée :** 0,5 jour

- ☑ Copier `demo1` sans `node_modules`, `.next`, `tsconfig.tsbuildinfo` ni `public/images`
- ☑ `npm install` ; build, lint et `tsc` verts avant modification
- ☑ Retirer toute trace de plomberie / Lyon hors `site.config.ts`
- ☑ **Journal de duplication** : noter chaque changement de code (et pas seulement de config) → alimente la phase 9 de `demo1` et P8

---

### Phase 2 — Modèle de contenu générique ☑ (terminée le 02/10/2026)
**Agent :** `vitrine-architecture` · **Dépend de :** D2-3 · **Durée :** 1 à 1,5 jour

Le type de `site.config.ts` est aujourd'hui pensé pour un artisan. On le rend modulaire, sans casser `demo1` (à reporter ensuite).

- ☑ Sections optionnelles déclarées dans la config (`sections: [...]`) : une démo n'affiche que ce qu'elle déclare
- ☑ Nouveaux types et composants génériques :
  | Module | Contenu |
  |---|---|
  | `menu` | Menus (dégustation, déjeuner), sections, plats, prix TTC, mentions végétarien et allergènes (codes) |
  | `hours` | Horaires par service (midi / soir), jours de fermeture, congés |
  | `reservation` | Formulaire : date, service, heure, nombre de couverts, nom, téléphone, e-mail, allergies / occasion, consentement RGPD |
  | `gallery` | Galerie photo (salle, plats, cuisine), sans carrousel automatique |
  | `chef` | Présentation du chef et de la démarche |
  | `access` | Adresse, transports, stationnement, accessibilité PMR |
  | `privatisation` | Événements privés, demande par formulaire ou téléphone |
- ☑ Schéma zod de réservation partagé client / serveur ; route `/api/reservation` avec les protections de `/api/devis` (jeton signé, honeypot, délai, limite de débit, plafond de taille)
- ☑ Règles de validation : date future, couverts 1–12 (au-delà → privatisation), créneaux issus de `hours`
- ☑ Mode simulation : confirmation affichée avec mention de démo
- ☑ Routes proposées : `/`, `/la-carte`, `/le-chef`, `/reserver`, `/privatisation`, `/infos-pratiques`, `/mentions-legales`, `/confidentialite`, `404`

---

### Phase 3 — Contenu (`site.config.ts`) — première version rédigée, relecture à faire
**Dépend de :** D2-1, D2-4 · **Durée :** 1 jour

- ☑ `settings` : `country: "FR"`, type schema.org `Restaurant`
- ☑ Concept : cuisine méditerranéenne de saison, produits de la mer et du marché
- ☑ Carte fictive : 1 menu dégustation, 1 menu déjeuner, carte courte ; prix TTC, service compris
- ☑ Allergènes : légende des **14 allergènes réglementaires** (règlement INCO) + mention « informations disponibles auprès du personnel »
- ☐ Accords mets-vins sobres et message sanitaire (loi Évin) — **à faire valider**
- ☐ Ancrage local réel : quartier choisi (ex. Vallon des Auffes, Endoume, Vieux-Port), accès, produits méditerranéens — sans affirmation invérifiable
- ☑ FAQ : réservation, allergies et régimes, enfants, tenue, accessibilité, cartes cadeaux (sans vente en ligne)
- ☐ Numéro `04 65 71 xx xx`, SIRET et adresse fictifs signalés comme tels

---

### Phase 4 — Identité visuelle (distincte de demo1) ☑ concept A « Maison éditoriale » validé et appliqué (V25)
**Agent :** `vitrine-design` · **Durée :** 1 à 2 jours

| Élément | demo1 | demo2 (proposé) |
|---|---|---|
| Ambiance | Artisan rassurant, action rapide | Gastronomique, calme, éditorial |
| Palette | Marine + orange `#C2410C` | Crème / sable + vert profond ou bleu nuit, accent cuivre ou terracotta pour « Réserver » |
| Polices | Montserrat / Inter | Serif élégante pour les titres (ex. Cormorant, Fraunces) + sans-serif lisible, via `next/font` |
| Hero | Photo + 2 boutons + preuves | Grande photo d'ambiance, titre court, bouton unique « Réserver une table » |
| Mouvement | Révélations, compteurs | Plus lent et discret (fondus, légère parallaxe), mêmes jetons et `prefers-reduced-motion` |

- ☑ Contrastes **calculés** (≥ 4,5:1 texte, ≥ 3:1 graphiques), consignés dans `site.config.ts` (`theme`)
- ☑ Barre d'action mobile : « Réserver » (plein) + « Appeler »
- ☑ Références étudiées : Le Petit Nice Passedat, Mirazur, Ducasse (hero plein écran, serif, capitales espacées, angles droits, accent métal)
- ☐ Revue visuelle 360 / 768 / 1280 / 1920 px

---

### Phase 5 — Images ☑ (8 photos intégrées le 02/10/2026, V22 et V26)
**Dépend de :** validation de la liste · en parallèle de la phase 4

- ☑ Liste présentée **avant tout téléchargement** (fichier, photographe, banque, URL, taille)
- ☑ Visuels : hero, chef, galerie (salle, poisson, dressage, dessert, vin, Vallon des Auffes) ; `og-image` et favicon générés depuis la config. ☐ Plan d'accès SVG maison (facultatif)
- ☑ Même étalonnage chaud sur toutes les photos ; aucune enseigne ni logo lisible
- ☑ ≤ 150 Ko, AVIF/WebP, `alt` en français décrivant le plat, `public/images/CREDITS.md`

---

### Phase 6 — SEO
**Agent :** `vitrine-seo` · **Durée :** 0,5–1 jour

- ☐ Cibles : « restaurant gastronomique Marseille », « restaurant + quartier », « menu dégustation Marseille », « restaurant poisson Marseille »
- ☐ Titles 50–60, descriptions 140–160, un seul `h1`, canonicals absolues (mesuré le 02/10 : un seul h1 partout ; titles trop longs sur `/` 66, `/le-chef` 64, `/infos-pratiques` 63, `/confidentialite` 63 ; descriptions courtes sur les pages légales)
- ☐ JSON-LD : `Restaurant` (`servesCuisine`, `priceRange`, `acceptsReservations`, `openingHoursSpecification`, `geo`, `hasMenu`), `Menu` / `MenuSection` / `MenuItem`, `FAQPage`, `BreadcrumbList` ; pas de `Review`
- ☐ Pages légales LCEN et politique de confidentialité RGPD (données de réservation, allergies = donnée sensible possible : collecte minimale, durée courte) — **bases à faire valider**

---

### Phases 7 à 10 — Comme demo1
- **7. Sécurité / performance** : en-têtes, `npm audit`, budget JS (attention au poids de la galerie)
- **8. Tests** : unitaires (validation réservation, créneaux, formats — 19 cas de `lib/booking.ts` déjà vérifiés par script le 02/10, à porter en Vitest), E2E (réservation succès / erreurs / honeypot, carte, menu mobile), axe, Lighthouse CI
- **9. Déploiement** : projet Vercel sur `demo2/`, `noindex` vérifié en production
- **10. Documentation** : README, check-list de duplication mise à jour avec les sections optionnelles

---

## 4. Ordre

```
Décisions ─► 1 (socle) ─► 2 (modèle générique) ─► 3 (contenu) ─┬─► 4 (design) ─┐
                                                                └─► 5 (images) ─┴─► 6 (SEO) ─► 7 ─► 8 ─► 9 ─► 10
```

## 5. Définition de « terminé »

Identique à `demo1` : tests verts, Lighthouse mobile Perf ≥ 90 / A11y ≥ 95 / BP ≥ 95 / SEO 100, LCP ≤ 2,5 s, CLS ≤ 0,1, 0 erreur axe, 0 image manquante, réservation testée de bout en bout (simulation), déployé en `noindex` avec bandeau démo.

## 6. Risques et parades

| Risque | Parade |
|---|---|
| Photos lourdes (galerie) → LCP dégradé | Hero seul prioritaire, galerie en chargement différé, ≤ 150 Ko |
| Généralisation qui casse `demo1` | Sections optionnelles rétrocompatibles ; build de `demo1` relancé après report |
| Distinctions ou avis fictifs pris pour réels | Interdits sauf mention « exemple » visible ; pas de `Review` en JSON-LD |
| Homonyme d'un vrai restaurant marseillais | Recherche du nom avant validation |
| Nom « Le Havre » confondu avec la ville normande | Toujours écrire « Le Havre, restaurant gastronomique à Marseille » dans les titles, descriptions, `og:title` et JSON-LD (`address` marseillaise) |
| Alcool (loi Évin), allergènes | Mentions sobres, à faire valider |
| Données d'allergie dans le formulaire | Champ libre facultatif, collecte minimale, rien dans les logs |
