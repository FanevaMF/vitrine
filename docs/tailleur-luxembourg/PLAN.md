# Plan détaillé — démo n° 5 « tailleur sur mesure à Luxembourg » (mode)

> Version 0.2 — 14 octobre 2026 · **implémentée** (V49, V50) : voir § 6
> Métier, pays et ville **acceptés** par le porteur du projet (V48, « ok pour A »), avec la direction : **luxe, couleurs classiques, design original, beaucoup d'animation**. Tout le reste est **proposé** (§ 2) et sera consigné dans [decision.md](../../decision.md) au fil des validations.
> Références : [Cahier des charges](../../CAHIER_DES_CHARGES.md) · [Règles de design](../../REGLES_DE_DESIGN.md) · [Plan de la refonte](../refonte/PLAN_REFONTE.md) · [Plan de demo4](../../demo4/PLAN_DEMO4.md)
> Maquettes : [A — Fil d'or, v2 produit](maquettes/A-fil-d-or.html) ⭐ · [A v1 métier](maquettes/A-fil-d-or-v1-metier.html) · [B — Patron](maquettes/B-patron.html) · [C — Doublure](maquettes/C-doublure.html)
> Cases : ☐ à faire · ☑ fait

---

## 1. Rôle de la démo

Cinquième démo du catalogue, première construite **directement dans le projet unique** (V47) : `sites/tailleur-luxembourg/`, `app/(tailleur-luxembourg)/demo/tailleur-luxembourg/…`, `public/demo/tailleur-luxembourg/images/`.

1. **Ouvrir un quatrième pays** et prouver que « pays = paramètre » tient hors de la francophonie voisine : Luxembourg, `fr-LU` / `de-LU` / `en-LU`, EUR, code postal `L-1234`, téléphone `+352` sans indicatif régional.
2. **Ouvrir la mode et le luxe** : un artisan dont le site doit **faire désirer** autant qu'informer. C'est la démo la plus « image » du catalogue, celle qui montre le haut de gamme de l'offre.
3. **Un cinquième parcours de conversion** : `demo1` appeler, `demo2` réserver une table, `demo3` demander un devis avec photos, `demo4` prendre rendez-vous. Ici : **réserver une première séance de mesures** (motif, tissu envisagé, date de l'événement s'il y en a un).
4. **Tester la duplication** : une démo neuve créée par `sites/<slug>/` + groupe de routes + entrée du registre, sans toucher aux autres sites. Le journal de cette création alimente le futur script `new-site`.

| Élément | Valeur proposée |
|---|---|
| Entreprise | **« Atelier Pétrusse »** (nom fictif, P32), tailleur sur mesure homme et femme |
| Lieu | **Grund**, ville basse de Luxembourg, au bord de l'Alzette : adresse **fictive**, marquée comme telle |
| Pays / langues | Luxembourg · EUR · **français (défaut), allemand, anglais** (P33) |
| Type schema.org | `LocalBusiness` avec sous-type à trancher au validateur (`ClothingStore` le plus proche ; aucun type « tailleur » dédié) |
| Téléphone | Plage fictive luxembourgeoise **non vérifiée** (C5) : numéro trop court, marqué « fictif », comme la Suisse (P20) |
| Légal | RCS, autorisation d'établissement, TVA `LU…`, RGPD + CNPD : **bases à faire valider** (C2, C5) |
| Indexation | `noindex`, bandeau démo (entrée du registre `kind: "demo"`, `indexable: false`) |
| Conversion | Rendez-vous de mesures **en simulation**, logique de créneaux de Bruxelles (`lib/booking.ts`) |

### 1.1 Ce qu'on s'interdit (démo fictive)

- Aucun avis client, aucune célébrité habillée, aucun « tailleur de… » ; pas de `Review` / `AggregateRating`.
- **Aucun nom de drapier ou de marque réelle présenté comme partenaire** (pas de « tissus Loro Piana, Holland & Sherry… ») : on parle de laines, de grammages et d'origines (« drap anglais », « laine italienne ») sans marque.
- Aucune date de fondation ni « depuis 1952 » inventé et présenté comme vrai ; pas de faux héritage familial.
- Aucun visage identifiable présenté comme le tailleur : mains, gestes, ciseaux, tissus, ateliers.
- Prix présentés comme « exemple » (« à partir de… »), pas de promotion.

---

## 2. Décisions à prendre

| # | Décision | Recommandation | Bloque |
|---|---|---|---|
| D5-1 | Nom fictif (P32) | **« Atelier Pétrusse »** : lieu emblématique de la ville, se prononce en FR, DE et EN, sonne « maison ». À vérifier au registre RCS (LBR) avant tout usage réel. Alternative : « Maison Grund » | Phase 3 |
| D5-2 | Langues (P33) | **FR + DE + EN** : français et allemand sont des langues administratives, l'anglais touche la clientèle internationale (institutions européennes, finance). Le luxembourgeois (LB) peut s'ajouter plus tard grâce au moteur i18n | Phase 1 |
| D5-3 | Direction visuelle (P34) | **A « Fil d'or »** (§ 4) ; B et C en alternatives | Phase 4 |
| D5-4 | Point de départ du code | Copier `sites/dentiste-bruxelles/` (i18n à 3 langues, rendez-vous, `apiGuard`) en remplaçant `nl` par `de` ; reprendre de Lausanne les tables de slugs `de` | Phase 1 |
| D5-5 | Téléphone fictif | Même solution que la Suisse et la Belgique : numéro trop court d'un chiffre, marqué « fictif », bouton « Appeler » qui explique (C5) | Phase 3 |
| D5-6 | Photos | Mains, tissus, outils, ateliers, vues de Luxembourg (Grund, Pétrusse, pont Adolphe) **sans visage** ; planche présentée avant tout téléchargement | Phase 5 |
| D5-7 | Prix | Fourchettes « à partir de » marquées « exemple », en `fr-LU` / `de-LU` / `en-LU` | Phase 3 |

---

## 3. Phases

### Phase 1 — Socle (dans le projet unique)
- ☐ `sites/tailleur-luxembourg/` (base, config, i18n FR/DE/EN, `site.css` isolé, `lib/fonts.ts`), groupe de routes `app/(tailleur-luxembourg)/demo/tailleur-luxembourg/[lang]/…`, entrée `status: "draft"` dans `sites/registry.ts`
- ☐ Build, lint, `typecheck`, `npm run parity` (125/125 inchangé) et `npm run check:assets` verts **avant** tout contenu
- ☐ Journal de création (alimente le script `new-site`) dans `docs/tailleur-luxembourg/JOURNAL.md`

### Phase 2 — Luxembourg comme paramètre + modules mode
- ☐ `settings` : `country: "LU"`, `currency: "EUR"`, `timeZone: "Europe/Luxembourg"`
- ☐ `lib/format.ts` : branche LU testée — prix `fr-LU` / `de-LU` / `en-LU`, téléphone `+352`, code postal `L-1234`, RCS, TVA `LU12345678` (formats **à vérifier**, C5)
- ☐ Pages légales FR/DE/EN : mentions (RCS, autorisation d'établissement), confidentialité (RGPD, autorité **CNPD**) — bases à faire valider
- ☐ Modules génériques : `process` (les 3 rendez-vous), `fabrics` (nuancier : laine, grammage, saison, usage), `garments` (costume, veste, chemise, manteau, cérémonie, retouches), `lookbook` (galerie), `booking` (séance de mesures)

| Page | FR | DE | EN |
|---|---|---|---|
| Accueil | `/fr` | `/de` | `/en` |
| Pièces | `/fr/sur-mesure` · `/fr/sur-mesure/[slug]` | `/de/massanfertigung` | `/en/bespoke` |
| Le savoir-faire | `/fr/savoir-faire` | `/de/handwerk` | `/en/craft` |
| Les étoffes | `/fr/etoffes` | `/de/stoffe` | `/en/cloths` |
| Mariage et cérémonie | `/fr/mariage` | `/de/hochzeit` | `/en/wedding` |
| Retouches | `/fr/retouches` | `/de/aenderungen` | `/en/alterations` |
| L'atelier | `/fr/atelier` | `/de/atelier` | `/en/atelier` |
| Rendez-vous | `/fr/rendez-vous` | `/de/termin` | `/en/appointment` |
| Contact | `/fr/contact` | `/de/kontakt` | `/en/contact` |
| Légal | `/fr/mentions-legales` · `/fr/confidentialite` | `/de/impressum` · `/de/datenschutz` | `/en/legal-notice` · `/en/privacy` |

- ☐ Rendez-vous (zod partagé, serveur fait foi) : pièce, occasion et date éventuelle, langue, créneau, nom, e-mail, téléphone, consentement ; honeypot, jeton signé, délai, limite de débit

### Phase 3 — Contenu (FR, puis DE et EN)
- ☐ Six pièces : costume deux pièces, veste seule, chemise, manteau, tenue de cérémonie (homme et femme), retouches haut de gamme
- ☐ Savoir-faire : les 3 rendez-vous (mesures, essayage sur toile, livraison), durées indicatives, nombre d'heures de main **marqué « indicatif »**
- ☐ Étoffes : 6 familles (flanelle, laine froide, tweed, lin, coton chemise, velours) sans marque
- ☐ FAQ (8 à 10) : délai, nombre d'essayages, prix, tissu apporté, retouches d'un vêtement acheté ailleurs, mariage, langues, paiement
- ☐ Relecture DE et EN par un locuteur natif

### Phase 4 — Identité visuelle (§ 4)
- ☑ 3 maquettes HTML animées : `docs/tailleur-luxembourg/maquettes/` (13/10/2026)
- ☐ Choix du porteur du projet (P34)
- ☐ Options `theme.style` propres au concept retenu, contrastes calculés et consignés

### Phase 5 — Images
- ☐ Planche de 12 à 15 photos (Unsplash / Pexels) **présentée avant tout téléchargement**, sans visage identifiable
- ☐ WebP ≤ 150 Ko, `alt` FR/DE/EN, `CREDITS.md`

### Phase 6 — SEO
- ☐ Cibles FR : « tailleur sur mesure Luxembourg », « costume sur mesure Luxembourg », « retouches costume Luxembourg », « costume de mariage Luxembourg » ; DE : « Maßschneider Luxemburg », « Maßanzug Luxemburg » ; EN : « bespoke tailor Luxembourg », « made to measure suit Luxembourg »
- ☐ `npm run seo` vert (titles 50–60, descriptions 140–160, un `h1`), `hreflang` `fr-LU` / `de-LU` / `en-LU` + `x-default`, JSON-LD `LocalBusiness` (sous-type à trancher), `Service`, `FAQPage`, `BreadcrumbList`

### Phases 7 à 10
- ☐ Sécurité (en-têtes, audit), performance (LCP texte, îlots client limités), tests (formats LU, rendez-vous, langues, axe, Lighthouse), passage `status: "published"` et fiche dans le catalogue (`sites/agence/`)

---

## 4. Direction artistique (proposée, D5-3)

### 4.1 Se distinguer des quatre autres démos

| | Plombier | Restaurant | Paysagiste | Dentiste | **Tailleur** |
|---|---|---|---|---|---|
| Ambiance | Artisan rassurant | Maison éditoriale claire | Vivant, terrain | Respire, doux | **Luxe feutré, nocturne, précis** |
| Palette | Marine + orange | Ivoire + encre | Sapin + lime | Lait + prune | A : **nuit + or** · B : papier + bordeaux · C : vert anglais + cognac |
| Polices | Montserrat / Inter | Cormorant / Jost | Bricolage / Instrument Sans | Outfit / Atkinson | A : **Bodoni Moda / Hanken Grotesk** · B : Instrument Serif / Space Grotesk · C : Marcellus / Figtree |

Le restaurant est déjà « luxe clair » (ivoire, sérif, angles droits) : les trois concepts s'en écartent par un **fond sombre** (A, C) ou une **matière technique** (B, papier à patron et craie).

### 4.2 Les trois maquettes

| | Concept | Idée | Hero animé | Section signature |
|---|---|---|---|---|
| **A ⭐** | **Fil d'or** | La nuit d'un salon d'essayage, un fil d'or qui coud tout le site : les titres, les séparateurs, les étapes | Une aiguille coud le titre d'un point d'or ; échantillons de tissus qui flottent ; sceau « Fait main à Luxembourg » qui tourne | **Les trois rendez-vous** : récit au défilement, couture qui avance et grand chiffre qui change ; **nuancier en éventail** |
| B | **Patron** | Le papier à patron de l'atelier : quadrillage, traits de craie, cotes, épingles, et un tableau d'ardoise | Les pièces du patron d'une veste glissent et s'assemblent ; un mètre ruban se déroule ; les cotes s'affichent en comptant | **Vos mesures** : silhouette dont les points de mesure s'allument un à un |
| C | **Doublure** | Le luxe qui ne se voit pas : l'extérieur sobre, et la doublure bordeaux révélée | Les deux pans d'une veste s'ouvrent et dévoilent la doublure à motif ; boutons qui se posent | **Ce qui ne se voit pas** : vue éclatée d'une veste (étoffe, toile, crin, doublure) qui se sépare au défilement ; monogramme brodé point par point |

### 4.3 Concept recommandé : A « Fil d'or »

**Palette** (contrastes calculés le 13/10/2026, WCAG 2.1)

| Rôle | Couleur | Contraste |
|---|---|---|
| `bg` | Nuit `#0E1624` | — |
| `bgAlt` | Nuit bleutée `#16213A` | ivoire 13,73:1 |
| `text` | Ivoire `#F3EDE2` | 15,55:1 sur la nuit |
| `textMuted` | `#A8A196` | 7,08:1 (nuit), 6,25:1 (nuit bleutée) |
| **`accent`** (actions) | **Or `#C9A45C`**, texte nuit 7,72:1 ; survol `#D9B977` 9,63:1 | or sur nuit 7,72:1 |
| Sections claires | Ivoire `#F3EDE2`, texte nuit 15,55:1, atténué `#5E5649` 6,21:1, liens or foncé `#7E6129` 4,97:1 | — |

> ⚠️ L'or `#C9A45C` sur l'ivoire ne fait que 4,31:1 : sur fond clair, le texte doré passe à `#7E6129`.

**Typographie** : **Bodoni Moda** (didone de magazine de mode, titres très grands, italique pour les accents) + **Hanken Grotesk** (texte et interface). Auto-hébergées via `next/font` ; la maquette les charge depuis Google Fonts pour l'aperçu seulement.

**Mouvement** (tout en `transform` et `opacity`) : titres qui montent derrière un masque ; « couture » révélée par un cache qui glisse (pas de `stroke-dashoffset`) ; aiguille qui suit la couture ; échantillons et sceau en boucle **avec bouton pause global** (WCAG 2.2.2) ; reflet doré qui balaie les cartes au survol ; compteurs ; éventail du nuancier ; curseur-bobine sur ordinateur (décoratif, désactivé au tactile). `prefers-reduced-motion` coupe tout ; sans JavaScript, tout le contenu est visible ; le LCP reste le titre (texte).

**Photos** : B et C n'utilisent aucune photo (tissus en motifs CSS, illustrations SVG).

### 4.4 Retour du 13/10/2026 : A « montre le métier, pas le produit »

Le porteur du projet préfère A mais veut voir **le produit**, et garder le bloc « Le nuancier, à toucher du doigt ». La version 1 est conservée dans `maquettes/A-fil-d-or-v1-metier.html` ; la **v2** (`A-fil-d-or.html`) est centrée sur les vêtements :

| # | Section | Mouvement |
|---|---|---|
| 1 | **Hero vitrine** : « Un costume qui n'existe qu'une fois. », veste sur cintre dans une arche, 3 points d'intérêt (revers, poche, doublure) | Arche qui se dévoile, photo qui se dézoome, points qui pulsent et s'ouvrent au survol ou au toucher, échantillons et sceau flottants |
| 2 | Bandeau des pièces | Défilement continu |
| 3 | **La collection** en bento (costume, veste, tailleur femme, manteau, chemise, trois-pièces), prix « à partir de » (exemple) | Dévoilement, zoom, reflet doré, description qui se déplie |
| 4 | **Les détails** (boutonnières de manche, pochette, poignet mousquetaire, tombé, buste) | Bande horizontale avec flèches et barre de progression |
| 5 | **Pour elle, pour lui** (lookbook) | Deux colonnes en parallaxe inverse |
| 6 | **Le nuancier, à toucher du doigt** — conservé à l'identique | Éventail, fiche qui change |
| 7 | Trois rendez-vous (version courte) | Couture qui se trace |
| 8 | **Mariage et cérémonie** : bande photo | Parallaxe |
| 9 | Appel final, pied de page | Anneau qui tourne |

Photos : **affichées depuis Unsplash pour l'aperçu, rien n'est téléchargé** (même pratique que pour Bruxelles). Sélection sans visage du personnel ; deux photos du lookbook montrent un modèle partiellement (à remplacer si besoin). Liste (identifiants Unsplash) : `KU-XlxNzmcc` (hero), `hDANeGXvWRw`, `MujZAKea8Lw`, `Nb3ptC1E37Q`, `iIjResyhhW0`, `WdhmRPvMn7A`, `oW9ZOU06twA`, `rsrwFDJoICE`, `YxbwyTb5ijs`, `8QNq1440IvA`, `IunBGha7idU`, `RFhq0SrrgEg`, `VsmszkYR13E`, `I-m942x9Kdk`, `Ci_fZ5cL9Jo`, `G5RSe8i_Id8`, `ZHmES480_XE`. Planche avec photographes, licences et tailles à présenter avant tout téléchargement (D5-6).

---

## 5. Risques et parades

| Risque | Parade |
|---|---|
| Ressemblance avec le restaurant (luxe éditorial) | Fond sombre ou matière technique, autre didone, autres formes |
| Trop d'animation au détriment de la lisibilité et des Core Web Vitals | Ordre du projet : conversion > accessibilité > performance > mouvement ; boucles en pause possible ; budget JS limité aux îlots |
| Or illisible | Or en fond de bouton (texte nuit) ou sur fond sombre uniquement ; `#7E6129` sur ivoire |
| Mentions luxembourgeoises erronées | Formats et autorités marqués « à vérifier » (C5), relecture juridique (C2) |
| Marques de drapiers citées à tort | Aucune marque (§ 1.1) |
| Allemand approximatif | Relecture native ; libellés longs testés (« Maßanfertigung ») |

---

## 6. Implémentation (14/10/2026)

- ☑ Phase 1 — socle dans le projet unique (copie de Bruxelles, `nl` → `de`), registre, catalogue, captures
- ☑ Phase 2 — Luxembourg comme paramètre (`LU`, `+352`, `L-1234`, RCS / TVA / autorisation fictifs), modules pièces, étoffes, rendez-vous (pièce, occasion, date de l'événement)
- ☑ Phase 3 — contenu FR, DE, EN (☐ relecture native DE et EN)
- ☑ Phase 4 — maquette A v2 « produit » : hero vitrine, collection, détails, lookbook, nuancier, mariage
- ☑ Phase 5 — 17 photos Unsplash, WebP ≤ 150 Ko, `CREDITS.md`
- ☑ Phase 6 — SEO : `npm run seo` 48/48, `hreflang`, JSON-LD `ClothingStore` / `Service` / `FAQPage` / `BreadcrumbList`, `noindex`
- ☐ Phase 7 — en-têtes de sécurité, Lighthouse
- ☐ Phase 8 — tests (Vitest, Playwright, axe : P30)
- ☐ Phases 9–10 — déploiement, journal

Écarts avec le § 3 : pas de page « L'atelier » (son contenu est dans Savoir-faire et Contact) ; la collection compte un trois-pièces au lieu d'une page « cérémonie », traitée par la page Mariage.
