# Règles de design — Sites vitrines (demo1, demo2, …)

> Version 1.0 — 2 octobre 2026. Complète le [cahier des charges](CAHIER_DES_CHARGES.md) (§ 6).
> Ces règles s'appliquent à **tous** les sites. Elles sont appliquées par l'agent `vitrine-design` et vérifiées avant chaque mise en ligne.

---

## 0. Intention

Le rendu visé est celui d'un **site premium construit sur un CMS visuel moderne (type Webflow / Framer)** : sections très soignées, grandes typographies, espaces généreux, micro-interactions fluides, cohérence totale. Pas l'allure d'un site « fait maison » ni d'un vieux thème WordPress.

Ce rendu est obtenu **en code** (Next.js + Tailwind), donc sans le poids ni les limites d'un CMS.

**Hiérarchie des priorités quand deux règles s'opposent :**
1. Conversion (appel, devis) et lisibilité
2. Accessibilité (WCAG 2.1 AA)
3. Performance (Core Web Vitals)
4. Esthétique et mouvement

Une animation ne passe jamais avant l'un des trois premiers points.

---

## 1. Tendances retenues (et ce qu'on évite)

### À adopter
| Tendance | Application |
|---|---|
| **Typographie expressive** | Titres très grands (jusqu'à 72 px bureau), graisse forte, interlettrage serré ; un mot clé du titre mis en couleur |
| **Espaces généreux** | Sections de 96–128 px de hauteur verticale sur bureau, 56–72 px sur mobile |
| **Bento grid** | Grilles de cartes de tailles variées pour services, engagements, chiffres clés |
| **Cartes douces** | Rayons 16–24 px, ombres diffuses et peu opaques, bordures 1 px très discrètes |
| **Dégradés subtils et grain léger** | Fonds de hero et de CTA ; jamais de dégradé arc-en-ciel |
| **Mouvement au scroll sobre** | Apparition progressive, parallaxe légère, compteurs animés (voir § 4) |
| **Chiffres clés mis en avant** | Années d'expérience, délai, note, nombre d'interventions |
| **Photo authentique + traitement uniforme** | Photos réelles du pro, même cadrage, même étalonnage, coins arrondis |
| **Badges et pastilles** | « Intervention en 2 h », « Devis gratuit », « Disponible 7j/7 » |
| **Mode clair par défaut** | Le mode sombre n'est pas requis (V1) ; si ajouté, il doit respecter les mêmes contrastes |

### À éviter
- Carrousels automatiques, pop-ups, bandeaux envahissants, sons, vidéos en lecture auto avec son.
- Glassmorphism en excès, néons, effets « 3D » lourds, scroll-jacking (détournement du défilement).
- Animations qui bloquent la lecture ou retardent l'accès au numéro de téléphone.
- Clichés de banque d'images (poignée de main, ampoule, casque de chantier posé sur fond blanc).
- Plus de 2 polices, plus de 3 couleurs d'accent.

---

## 2. Couleurs

### 2.1 Règles
1. **Structure 60 / 30 / 10** : 60 % neutres (fonds clairs), 30 % couleur de marque (titres, fonds foncés), 10 % accent (boutons d'action, éléments cliquables clés).
2. **Une couleur d'accent unique** réservée aux actions (appel, devis). Rien d'autre n'utilise l'accent, pour que l'œil sache où cliquer.
3. **Contraste AA obligatoire** : texte normal ≥ 4,5:1, grand texte et composants d'interface ≥ 3:1. Les couleurs sont validées par calcul, pas à l'œil.
4. **Sémantique** : vert pour succès, rouge pour erreur, jamais utilisés comme couleur de marque.
5. Couleur et information : jamais de couleur seule pour porter un sens (ajouter icône ou texte).
6. Les couleurs vivent dans `theme.colors` de `site.config.ts` et sont exposées en variables CSS. **Aucune couleur en dur dans les composants.**

### 2.2 Jeu de variables standard (chaque site définit ces rôles)

| Rôle | Variable | Usage |
|---|---|---|
| Marque foncée | `--brand` | Titres, fonds de sections sombres, footer |
| Marque moyenne | `--brand-600` | Liens, icônes |
| Accent action | `--accent` | Boutons principaux |
| Accent survol | `--accent-hover` | Survol et état actif |
| Accent clair | `--accent-soft` | Pastilles, surlignages (fond) |
| Fond | `--bg` | Fond de page |
| Surface | `--surface` | Cartes (blanc ou très clair) |
| Fond alternatif | `--bg-alt` | Sections alternées |
| Texte | `--text` | Corps de texte |
| Texte atténué | `--text-muted` | Légendes (≥ 4,5:1 sur le fond) |
| Bordure | `--border` | Séparateurs, contours de cartes |

### 2.3 Correctif immédiat pour `demo1`
Le bouton actuel (blanc sur `#EA580C`) a un contraste de **3,56:1 : insuffisant** pour du texte normal.

| Combinaison | Contraste | Verdict |
|---|---|---|
| Blanc sur `#EA580C` (actuel) | 3,56 | ✗ échoue AA |
| Blanc sur **`#C2410C`** | 5,18 | ✓ AA — **nouvel accent** |
| Blanc sur `#B93C0A` | 5,65 | ✓ AA — survol |
| Blanc sur `#0B2545` (marque) | 15,39 | ✓ AAA |
| `#0B2545` sur `#F4F6F8` | 14,20 | ✓ AAA |
| `#0B2545` sur `#FB923C` (accent clair sur fond marine) | 6,80 | ✓ AA — bouton sur section sombre |
| `#5B6472` sur blanc (texte atténué) | 5,98 | ✓ AA |

Règle : sur fond **clair**, bouton `#C2410C` + texte blanc. Sur fond **foncé**, bouton `#FB923C` + texte `#0B2545`.

### 2.4 Palettes recommandées par univers (contrastes calculés)

| Univers | Marque | Accent (fond bouton, texte blanc) | Contraste accent | Ambiance |
|---|---|---|---|---|
| Plomberie, chauffage | Marine `#0B2545` | Orange brûlé `#C2410C` | 5,18 | Fiabilité, urgence maîtrisée |
| Électricité | Anthracite `#111827` | Jaune `#FBBF24` avec texte `#111827` | 10,63 | Énergie, sécurité |
| Rénovation, bâtiment | Bleu profond `#1D4ED8` → marque, base `#0F172A` | Teal `#0F766E` | 5,47 | Sérieux, moderne |
| Jardin, paysagiste, bio | Vert forêt `#166534` | Ambre brûlé `#B45309` | 5,02 | Nature, naturel |
| Santé, bien-être | Teal profond `#115E59` | Violet `#6D28D9` | 7,10 | Calme, confiance |
| Artisans haut de gamme | Anthracite `#111827` | Or sombre `#9A3412` | 7,31 | Sobriété, qualité |

Chaque nouvelle palette est **recalculée** avant adoption (outil : script de contraste du projet, voir § 9).

---

## 3. Typographie

1. **Deux familles maximum**, chargées via `next/font` (auto-hébergées, pas de requête externe) : une pour les titres, une pour le texte.
2. Association par défaut : **Montserrat / Inter** (`demo1`). Alternatives modernes : *Plus Jakarta Sans*, *DM Sans*, *Outfit* (titres), *Inter* ou *Manrope* (texte).
3. **Échelle fluide** (`clamp`) :

| Niveau | Mobile | Bureau | Graisse |
|---|---|---|---|
| Hero (h1) | 36 px | 64–72 px | 700–800, interlettrage −0,02 em |
| Titre de section (h2) | 28 px | 44 px | 700 |
| Sous-titre (h3) | 20 px | 24 px | 600 |
| Corps | 16–17 px | 18 px | 400 |
| Légende | 14 px | 14 px | 500 |

4. Interligne : 1,1–1,2 pour les titres, 1,6 pour le corps. Longueur de ligne ≤ 70 caractères.
5. **Surlignage d'un mot clé** dans le h1 (couleur d'accent clair ou soulignement dessiné), un seul par titre.
6. Pas de texte en majuscules au-delà de 3 mots ; petits sur-titres (« eyebrow ») en capitales espacées autorisés.

---

## 4. Animation et motion design

### 4.1 Principes
- **Le mouvement guide l'attention et rassure**, il ne décore pas.
- **Rapide et discret** : 150–250 ms pour les interactions, 400–700 ms pour les apparitions.
- **Cohérent** : un seul jeu de courbes et de durées pour tout le site (jetons ci-dessous).
- **Optionnel** : tout contenu reste accessible et lisible **sans** animation.

### 4.2 Jetons de mouvement (variables CSS / Tailwind)
| Jeton | Valeur | Usage |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Apparitions, entrées |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Transitions de panneau |
| `--dur-fast` | 150 ms | Survol, focus, boutons |
| `--dur-base` | 300 ms | Cartes, menus |
| `--dur-slow` | 600 ms | Apparition de section |
| `--stagger` | 70 ms | Décalage entre éléments d'une liste |

### 4.3 Catalogue des animations autorisées
| Où | Animation | Détail |
|---|---|---|
| **Hero** | Entrée en cascade | Titre → sous-titre → boutons → image, 60–70 ms de décalage, fondu + montée de 16 px |
| **Sections** | Révélation au scroll | Fondu + montée de 24 px, déclenchée une seule fois à l'entrée dans l'écran (`IntersectionObserver`) |
| **Cartes** | Survol | Montée de 4 px, ombre renforcée, léger zoom de l'image (1,04) |
| **Boutons** | Survol / appui | Changement de teinte, flèche qui glisse de 4 px, légère réduction à l'appui (0,98) |
| **Bouton d'appel** | Pulsation douce de l'icône | Rare : 2 cycles à l'arrivée, puis arrêt ; jamais en boucle infinie |
| **Chiffres clés** | Compteur animé | De 0 à la valeur en 1,2 s à l'entrée dans l'écran ; la valeur finale est dans le HTML |
| **Défilement de logos / marques** | Bandeau lent | Uniquement si pertinent ; pause au survol et au focus |
| **Avant/après** | Poignée glissante | Suit le doigt/souris, clavier avec flèches, indication « Glissez » qui disparaît à la première interaction |
| **FAQ** | Ouverture fluide | Hauteur animée ; `<details>` natif conservé |
| **Menu mobile** | Panneau coulissant | 250 ms, fond assombri, focus piégé |
| **En-tête** | Rétrécissement au scroll | Hauteur réduite et ombre légère après 40 px ; apparition de la barre d'appel |
| **Transition de page** | Fondu discret | ≤ 200 ms (API View Transitions si disponible), sinon aucune |
| **Images** | Fondu au chargement | Avec flou de remplacement (`blurDataURL`) |

### 4.4 Interdit
- Animation en boucle infinie sur du contenu lisible.
- Parallaxe forte, rotation, effet « rebond » excessif, clignotement.
- Mouvement qui change la mise en page (provoque du CLS) : animer **uniquement** `transform` et `opacity`.
- Animation qui retarde l'affichage du texte du hero ou du numéro de téléphone (le **LCP** ne doit jamais attendre une animation).

### 4.5 Accessibilité du mouvement
- **`prefers-reduced-motion: reduce`** : on supprime déplacements, parallaxe et compteurs (valeur finale affichée) ; on conserve au plus un fondu court. Obligatoire.
- Aucun élément ne clignote plus de 3 fois par seconde.
- Les éléments interactifs gardent un **état focus visible**, indépendant de l'animation.

### 4.6 Implémentation technique
- **CSS d'abord** (transitions, `@keyframes`, `animation-timeline: view()` quand supporté) : zéro JavaScript.
- Pour la révélation au scroll et les compteurs : **un petit composant client** `Reveal` / `CountUp` basé sur `IntersectionObserver` (≈ 1 Ko), pas de bibliothèque.
- Bibliothèque seulement si le besoin le justifie : **`motion`** (version allégée, `LazyMotion`) pour des enchaînements complexes. Pas de GSAP ni de Lottie par défaut (poids).
- Les composants d'animation sont **génériques et sans contenu** (`components/ui/Reveal.tsx`, `CountUp.tsx`).
- Les animations ne doivent pas faire dépasser les budgets du cahier des charges (§ 1.3) : mesure Lighthouse avant/après.
- Contenu rendu côté serveur **visible par défaut** ; l'état « caché avant révélation » n'est appliqué que si JavaScript est actif (sinon le contenu resterait invisible).

---

## 5. Mise en page et composition

1. **Mobile d'abord** : conception à 360 px.
2. **Grille** : conteneur max 1200 px, marges ≥ 16 px mobile / 32 px bureau, grille 12 colonnes sur bureau.
3. **Rythme vertical** : multiples de 8 px (8, 16, 24, 32, 48, 64, 96, 128).
4. **Alternance de fonds** : clair → alternatif → foncé → clair, pour rythmer le défilement et séparer les blocs.
5. **Ordre type d'une page d'accueil** : Hero → badges de confiance → services (bento) → engagements → étapes → réalisations (avant/après) → avis → zone d'intervention → FAQ → CTA final.
6. **Un appel à l'action principal par écran**, toujours visible : numéro cliquable en en-tête, dans le hero, dans la barre mobile et en fin de page.
7. **Hero** : titre + promesse chiffrée + deux boutons (appeler / devis) + 3 preuves de confiance + visuel fort. Visible sans défiler sur mobile.
8. **Cartes** : image 4:3, titre, une phrase, prix « à partir de », lien. Même structure partout.
9. **Séparateurs de sections** : formes douces (courbes, diagonales légères) autorisées, en SVG inline, une seule forme par site.

---

## 6. Composants et états

| Composant | Règles |
|---|---|
| **Bouton principal** | Fond accent, texte blanc (ou foncé sur fond sombre), hauteur ≥ 48 px, rayon 12 px ou pleine pilule (un seul choix par site), icône à gauche (téléphone) |
| **Bouton secondaire** | Contour 2 px couleur marque, fond transparent |
| **Cartes** | Surface blanche, bordure 1 px, rayon 16–24 px, ombre diffuse, survol : élévation |
| **Icônes** | Un seul jeu (ex. Lucide), trait 1,75–2 px, taille 24 px, coloré par `--brand-600` ; icônes de services dans une pastille arrondie `--accent-soft` |
| **Formulaires** | Champs hauteur ≥ 48 px, libellés visibles, focus anneau 2 px accent, erreurs en rouge **+ icône + texte**, case de consentement claire |
| **Avis** | Étoiles (SVG), prénom + ville, service, date, mention « exemple » dans les démos |
| **Badges** | Pastilles `--accent-soft` + texte foncé, rayon pleine pilule |
| **Barre d'appel mobile** | Fixe en bas, hauteur 64 px + zone sûre iOS, deux boutons (Appeler / Devis), ne masque jamais le pied de page |
| **États** | Chaque élément interactif a : repos, survol, focus visible, actif, désactivé |

---

## 7. Images et médias

1. **Authenticité d'abord** : photos réelles du professionnel, du chantier, de l'équipe, du véhicule. Les visuels génériques ne servent qu'en démo.
2. **Traitement uniforme** : même ratio, même étalonnage, mêmes coins arrondis ; pas de filtres fantaisistes.
3. Avant/après : **cadrage identique**, même lumière autant que possible.
4. **Optimisation** : `next/image`, AVIF/WebP, ≤ 150 Ko par visuel, `priority` uniquement sur l'image du hero, `alt` en français.
5. **Vidéo** : jamais en lecture automatique avec son ; boucle muette courte (≤ 5 Mo) autorisée en fond de hero sur desktop uniquement, avec image de repli ; sinon lien vers une vidéo.
6. **Banques de photos libres (démos uniquement)** : Unsplash et Pexels.
   - Licences : usage commercial autorisé, attribution non obligatoire (créditer reste une bonne pratique). Interdit : revendre les photos telles quelles ou les proposer comme un service concurrent de la banque.
   - **Téléchargées et auto-hébergées** dans `public/images/` (jamais de lien direct vers la banque : performance, vie privée, risque de suppression).
   - Garder un fichier `public/images/CREDITS.md` : fichier, photographe, banque, URL d'origine, date de téléchargement.
   - Privilégier : mains, outils, intérieurs, détails, véhicules sans plaque lisible, sans logo de marque visible. Visages identifiables : autorisés **dans les démos uniquement** (décision V14), avec le bandeau démo visible et les mentions « fictif » ; jamais sur un site client (photos réelles du professionnel).
   - Avant/après : ne pas associer deux photos différentes comme si c'était le même chantier. En démo, préférer des paires clairement illustratives ou une seule photo « après » avec légende « exemple ».
   - Pour un **site client** : remplacer par les photos réelles du professionnel dès que possible (§ 7.1).
7. **Visuels de remplacement** (démos tant que les photos manquent) : dégradés de marque + motifs SVG + icônes, jamais d'image cassée.

---

## 8. Ton et micro-textes (UX writing)

- Phrases courtes, concrètes, orientées bénéfice : « Un plombier chez vous en 2 h » plutôt que « Nous sommes une entreprise de plomberie ».
- Vouvoiement, ton chaleureux et professionnel.
- Boutons : verbe + résultat (« Appeler le 04 65 71 23 45 », « Recevoir mon devis gratuit »).
- Chiffres précis plutôt qu'adjectifs (« 2 h », « 15 ans », « 4,9/5 »).
- Messages d'erreur utiles et sans jargon.

---

## 9. Contrôle qualité du design

À vérifier avant chaque livraison :
- [ ] Contrastes validés par calcul (script du projet) pour toutes les paires de couleurs.
- [ ] Aucune couleur, police ou durée d'animation en dur dans les composants.
- [ ] `prefers-reduced-motion` testé (mouvement supprimé, contenu intact).
- [ ] Contenu lisible avec JavaScript désactivé.
- [ ] Aucune animation hors `transform` / `opacity` ; CLS ≤ 0,1.
- [ ] LCP ≤ 2,5 s avec les animations activées.
- [ ] Cibles tactiles ≥ 44 px, focus visible partout, navigation clavier complète.
- [ ] Vérifié sur 360 px, 768 px, 1280 px, 1920 px.
- [ ] Un seul accent d'action ; icônes d'un seul jeu ; 2 polices maximum.
- [ ] Cohérence : deux pages au hasard paraissent issues du même système.

---

## 10. Variation entre sites (pour que chaque démo soit unique)

Les règles ci-dessus sont **communes**, mais deux sites ne doivent pas se ressembler. Chaque site varie sur :
1. la **palette** (§ 2.4) ;
2. le **couple de polices** ;
3. le **style de rayon** (angles francs 8 px, doux 16 px, pilule) ;
4. la **forme de séparateur** de sections ;
5. le **style du hero** (image plein cadre, image côte à côte, motif / dégradé) ;
6. le **ton des photos**.

Le code reste identique ; seuls `theme` et les images changent.

**Règle validée (V23) : chaque site a sa propre palette**, jamais reprise d'un autre site. Le style se règle dans `theme.style` (angles, ombres, décor, graisse et casse des titres, libellés, boutons, logo) et la variante du hero dans `pages.home.hero.variant` (`split` ou `immersive`).

**Adapter le style au métier.** Un artisan d'urgence (`demo1`) : contrastes francs, boutons d'appel pleins, chiffres clés. Une table gastronomique (`demo2`) : codes des grandes maisons relevés sur leurs sites (Le Petit Nice Passedat, Mirazur, Ducasse, octobre 2026) — hero plein écran, titres serif, petits libellés en capitales espacées, angles droits, aucune ombre, palette retenue, beaucoup de blanc.

**Changer la palette ne suffit pas (retour du 02/10/2026)** : deux sites doivent aussi différer par la **structure** — en-tête (`theme.style.header`), pied de page (`footer`), cartes ou filets (`cards`), en-têtes de page (`pageIntro`) et hero (`pages.home.hero.variant`). Présenter des maquettes de concepts avant de coder une identité.

---

## 11. Application au projet

| Étape | Action |
|---|---|
| 1 | Mettre à jour `theme` de `demo1` : accent `#C2410C`, survol `#B93C0A`, accent clair sur fond sombre `#FB923C`, jeu complet de variables (§ 2.2) |
| 2 | Ajouter les jetons de mouvement et `prefers-reduced-motion` dans `globals.css` |
| 3 | Créer `Reveal` et `CountUp` (composants clients, `IntersectionObserver`) |
| 4 | Refondre Hero, bento services, engagements, étapes, avis, FAQ, footer selon § 5 et § 6 |
| 5 | Remplacer le slider avant/après par une version glissable |
| 6 | Ajouter un jeu d'icônes et les visuels de remplacement |
| 7 | Contrôle qualité § 9 et mesure Lighthouse |
| 8 | Reporter le système sur `demo2` avec une palette et un style différents |
