# Journal des décisions

> Mis à jour le 14 octobre 2026.
> **Règle :** une décision n'est marquée « Validée » que si le porteur du projet l'a confirmée. Les recommandations de Claude restent « Proposée » tant qu'elles ne sont pas validées.
> Statuts : ✅ Validée · 🟡 Proposée (en attente) · ❌ Rejetée · 🔁 Remplacée

---

## 1. Décisions validées

| # | Date | Décision | Détail |
|---|---|---|---|
| V1 | 02/10/2026 | **Objectif du projet** | Créer des sites vitrines **référencés (SEO)** et proposer un service de création de sites web à des professionnels en **France, Suisse et Belgique** |
| V2 | 02/10/2026 | 🔁 **Un dossier = un site** (remplacée par V47) | `demo1`, `demo2`… sont chacun un site vitrine complet et autonome |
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
| V15 | 02/10/2026 | **Plan détaillé de `demo2`** | Fichier `demo2/PLAN_DEMO2.md` (version proposée) ; ne valide ni P8, ni P9, ni P10 |
| V16 | 02/10/2026 | **`demo2` = restaurant gastronomique à Marseille (France)** | Valide P10 (remplace la proposition « électricien à Genève »). Même pays que `demo1` : la Suisse et la Belgique sont reportées à une démo suivante. Téléphone dans la plage ARCEP `04 65 71 xx xx` |
| V17 | 02/10/2026 | 🔁 **Noms fictifs de `demo2` : restaurant « Posidonie »** (remplacé par V21), **chef « Camille Ferrand »** | Choix délégué à Claude par le porteur du projet ; recherche web du 02/10/2026 : aucun restaurant « Posidonie » à Marseille ni chef « Camille Ferrand » trouvé (un hôtel « Posidonia » existe à Nice). Valide P13, modifiable |
| V18 | 02/10/2026 | **Réservation de `demo2` : formulaire maison en mode simulation** | Valide P15 |
| V19 | 02/10/2026 | **Démarrer `demo2` tout de suite**, sans attendre la fin de `demo1` | Les corrections ultérieures de `demo1` seront reportées à la main (voir `demo2/JOURNAL_DUPLICATION.md`) |
| V20 | 02/10/2026 | **Portrait du chef de `demo2` : photo Unsplash** | Choix de la photo (avec ou sans visage) à valider sur la liste présentée ; P14 reste ouverte sur ce point |
| V21 | 02/10/2026 | **Nom du restaurant de `demo2` : « Le Havre »** | Choisi par le porteur du projet ; remplace « Posidonie » (V17). Recherche web du 02/10/2026 : aucun restaurant « Le Havre » à Marseille. Point d'attention SEO : homonyme de la ville du Havre (Normandie) → toujours associer le nom à « Marseille » dans les titles, le JSON-LD et les textes |
| V22 | 02/10/2026 | **Portrait du chef de `demo2` : mains qui dressent une assiette, sans visage** | Unsplash `-eKZLpj7U0E` (Jason Leung) → `demo2/public/images/chef.jpg` ; valide P14 |
| V23 | 02/10/2026 | **Une palette propre à chaque site** | Demandé par le porteur du projet : aucune démo ne reprend les couleurs d'une autre ; consigné dans `REGLES_DE_DESIGN.md` § 10 |
| V24 | 02/10/2026 | **`demo2` : design « luxe et classe », inspiré des sites de grandes tables** | Demandé par le porteur du projet ; la direction précise (P18) reste à valider |
| V25 | 02/10/2026 | **`demo2` : concept A « Maison éditoriale »** | Choisi parmi 3 maquettes (A éditorial, B nuit étoilée, C Riviera) : ivoire et encre, logo centré entre les liens, nom géant sur la photo, sections numérotées I, II, III, blocs séparés par des filets, pied de page éditorial. Remplace la direction « nuit et laiton » (P18), jugée trop proche de `demo1` |
| V26 | 02/10/2026 | **Photos de `demo2` : 7 photos Unsplash validées** | Hero (assiette et vin), salle, poisson, dressage, dessert, vin (noir et blanc), Vallon des Auffes ; détail dans `demo2/public/images/CREDITS.md` |
| V27 | 02/10/2026 | **Hero de `demo2` : concept C « L'horizon qui se referme »** | Choisi parmi 3 maquettes animées (A arche, B assiette en orbite, C horizon) : photo plein écran qui se resserre en tableau au défilement, lettres de « LE HAVRE » qui montent une à une. Photo du hero : l'assiette et le verre de vin (choix du porteur du projet) ; le Vallon des Auffes reste dans la galerie. Bandeau animé placé juste au-dessus de la table tournante (« II — La carte ») |
| V28 | 02/10/2026 | **Table tournante dans « II — La carte » (`demo2`)** | D'après le croquis du porteur du projet : table ronde vue du dessus, 4 assiettes sur le bord, rotation infinie (60 s par tour), titre fixe au centre. Améliorée : assiettes posées à cheval sur le bord de la nappe (orbite 0,46, taille 0,34 du diamètre) avec marli fin (4,5 %), filet intérieur et ombre portée, table jusqu'à 42 rem, texte gravé sur la nappe (`menusSection.ringText`), zoom du plat au survol |
| V29 | 02/10/2026 | **Photo du poisson remplacée** | Choix C du porteur du projet : pavé de saumon, fenouil et agrumes (liuyun wu, Unsplash `dhxtgSdwgyo`) → `galerie/saumon.jpg`, utilisée dans la galerie et sur la table tournante ; ancienne photo (Jessica Hearn) supprimée |
| V30 | 02/10/2026 | **Table tournante en hero de la page « La carte »** | Demande du porteur du projet : même table (assiettes et texte gravé de l'accueil), « La carte du moment » (h1) et sur-titre au centre, introduction dessous ; remplace l'en-tête de page centré |
| V31 | 05/10/2026 | **Nouvelle photo du hero de l'accueil** | Choix du porteur du projet : filet de poisson et coquillages au bouillon safrané, assiette blanche entre couteau et fourchette, verres de vin blanc (Sebastian Coman, Unsplash `dUqX2Eq-2jk`) → `hero-bouillon.jpg`. Ancienne photo du hero (`hero-assiette.jpg`, Aurelia Redenica) **supprimée du projet** à la demande du porteur du projet ; remplacée sur la table tournante par `chef.jpg` |
| V32 | 05/10/2026 | **`demo3` = paysagiste à Lausanne (Suisse)** | Option A choisie par le porteur du projet parmi trois propositions (B : architecte d'intérieur à Bruxelles, C : ostéopathe à Genève). Première démo suisse : CHF, `fr-CH`, IDE, Impressum, nLPD |
| V33 | 05/10/2026 | **Plan détaillé de `demo3`** | Fichier `demo3/PLAN_DEMO3.md` (version proposée) ; demande d'un design « complètement différent » de `demo1` et `demo2`, original, tendance et adapté au métier et à la ville. Ne valide ni D3-1 à D3-7, ni P8, ni P9 |
| V34 | 05/10/2026 | **Nom fictif de `demo3` : « Atelier Molasse »** | Choix délégué à Claude par le porteur du projet (« improviser vous-même ») ; la molasse est la roche de Lausanne. Recherche web du 05/10/2026 : aucune entreprise de paysage « Atelier Molasse » ou « Molasse Paysage » trouvée à Lausanne (recherche non exhaustive : **vérifier Zefix avant tout usage réel**). Écartés : « Strates » (strates.ch et Atelier Strates, France). Modifiable |
| V35 | 05/10/2026 | **`demo3` : 3 maquettes animées validées, code copié de `demo2`** | Maquettes A « Courbes de niveau », B « Herbier », C « Béton et mousse » (`demo3/maquettes/`). Demande du porteur du projet : **design, sections et structure entièrement nouveaux**, différents de `demo1` et `demo2` ; on copie `demo2` pour le socle seulement, puis on reprend le formulaire de devis avec photos de `demo1`. Le choix du concept (P19) reste à faire |
| V36 | 05/10/2026 | **`demo3` : concept A « Courbes de niveau » + deux emprunts à B « Herbier »** | Choix du porteur du projet : (1) **hero animé de B** (planche d'herbier posée avec ruban adhésif, plante qui se dessine, feuilles qui apparaissent, étiquette avec nom latin) ; (2) **section « Les planches de l'atelier »** de B (prestations en spécimens scotchés avec nom latin) à la place du bento de A. Le reste suit A (palette sapin / brume / lime, Bricolage Grotesque + Instrument Sans, pilule flottante, courbes de niveau, saisons, réalisations, pied de page carte). Valide P19 ; le bleu Léman et la police Fraunces de B ne sont **pas** repris (un seul accent) |
| V37 | 05/10/2026 | **`demo3` : site en français, anglais et allemand** | Demandé par le porteur du projet (« pour la Suisse, ajouter l'option de langue FR, anglais et allemand ») ; Claude choisit l'architecture (T34 à T40). Valide P9 pour `demo3` ; l'italien n'est pas prévu mais l'architecture l'accepte |
| V38 | 05/10/2026 | **Photos de `demo3` : 12 photos Unsplash validées** | Liste présentée avant téléchargement et validée par le porteur du projet : hero (vignes en terrasses de Lavaux, Oksana Bürki), 6 prestations, 4 projets, page de l'atelier. Aucune photo « Unsplash+ ». Aucune n'est un chantier de l'entreprise fictive : lieux réels (Lavaux, Guatemala, Bretagne, Prague…) consignés dans `demo3/public/images/CREDITS.md` ; les saisons restent des illustrations dessinées |
| V39 | 05/10/2026 | **4 photos de saisons (Unsplash) validées** | Printemps (Justin Dyer), été (NEXTERA), automne (Wendi Wells), hiver (Elena Saburova) ; WebP carrés ≤ 150 Ko, crédits dans `CREDITS.md`. Le sélecteur de saisons affiche la photo (fondu en `opacity`), la scène dessinée reste en repli. Corrigé au passage : les photos des projets avaient une hauteur nulle (conflit `relative` / `absolute`) |
| V40 | 05/10/2026 | **Logo, page « L'atelier », nouvelles photos** | Logo maison (arche sapin + terrasses lime + soleil) dans l'en-tête, le pied de page et les icônes ; page atelier réécrite (+ « Pour qui nous travaillons ») ; photo de l'atelier remplacée (floue) et 4 photos de saisons remplacées par des scènes de travail (semis, arrosage, feuilles, taille d'hiver), choisies par le porteur du projet sur planche |
| V41 | 05/10/2026 | **Logo « Feuille-terrasses »** | Choisi parmi 3 propositions (feuille-terrasses, monogramme M, courbes de niveau) : feuille sapin, trois terrasses lime et soleil ; remplace l'arche de V40 partout (en-tête, pied de page, icônes) |
| V42 | 12/10/2026 | **`demo4` = cabinet dentaire à Bruxelles (Belgique)** | Option A proposée par Claude et acceptée par le porteur du projet (« créer un plan et un design adapté à cela ») ; alternatives écartées : architecte d'intérieur à Gand/Anvers, serrurier à Liège. Première démo belge et premier site de santé |
| V43 | 12/10/2026 | **Plan détaillé et maquettes de `demo4`** | Demandés par le porteur du projet (« plan et design adapté, original ») : `demo4/PLAN_DEMO4.md` (version proposée) et 3 maquettes animées dans `demo4/maquettes/` (A « Ligne claire », B « Sgraffite », C « Respire »). Ne valide ni D4-1 à D4-9, ni P21 à P23 |
| V44 | 12/10/2026 | **`demo4` : concept C « Respire », avec plus de motion design, de visuels et de photos** | Choix du porteur du projet (« j'opte pour C, ajouter des motion design, plus de visuel et plus d'images ») ; valide P21 (Claude recommandait A). Lait `#F5F3FB`, nuit `#1E2340`, accent prune `#6A3FB5` ; Outfit + Atkinson Hyperlegible. Maquette C refaite en page d'accueil complète (cercle qui respire, bandeau, galerie en parallaxe, première visite en récit au défilement, soins en photos, exercice de respiration guidé, accès) : détail dans `demo4/PLAN_DEMO4.md` § 4.5 |
| V45 | 12/10/2026 | **Photos de `demo4` validées et implémentation lancée** | « C'est bon, faire l'implémentation » : valide P24 (les 13 photos de `demo4/maquettes/planche-photos.html`). Implémentation du concept C à partir du socle de `demo3` (D4-4). Le nom « Émail » (P23) et les langues FR/NL/EN (P22) sont utilisés comme proposés, modifiables dans `site.config.ts` et `i18n/` |
| V46 | 12/10/2026 | **Hero de `demo4` : molaire animée au lieu du ciel qui respire** | Demande du porteur du projet (« plus descriptif du dentaire, toujours animé », puis « enlever la brosse à dents ») : molaire qui flotte, bulles qui montent, éclats qui scintillent, ondes et cartes flottantes conservées ; « Inspirez / Expirez » retirés du hero (l'exercice de respiration reste plus bas) |
| V47 | 13/10/2026 | **Un seul projet : site de l'offre, catalogue et démos** | Demande du porteur du projet : regrouper les 4 sites de démonstration dans **un seul projet** ; objectif : proposer un service de création de sites web à des professionnels **en Europe** (élargit V1, qui visait la France, la Suisse et la Belgique) et présenter **un catalogue de sites de démonstration ou de références**. Remplace V2, tranche P8 (code mutualisé) ; le déploiement « chaque démo depuis son sous-dossier » de V13 est à revoir. Restent à valider : l'architecture (Claude recommande une application Next.js avec un layout racine par site ; prototype du 13/10/2026 concluant), les adresses, les langues du site de l'offre et l'ordre de migration. Mise en œuvre : `PROMPT_REFONTE.md` |
| V48 | 13/10/2026 | **Démo n° 5 = tailleur sur mesure à Luxembourg-ville (Luxembourg), dans la mode** | Option A proposée par Claude et acceptée par le porteur du projet (« ok pour A ») ; alternatives écartées : créatrice de robes de mariée à Paris, concept store à Anvers. Premier pays hors France, Suisse et Belgique. Direction demandée : **design luxe aux couleurs classiques, original, avec beaucoup d'animation**. Slug proposé `tailleur-luxembourg`. Plan et maquettes : `docs/tailleur-luxembourg/` |
| V49 | 13–14/10/2026 | **Démo n° 5 : maquette A « Fil d'or », version produit, et implémentation** | Retour du porteur du projet sur A : « cela montre plutôt le métier mais pas le produit », garder le bloc « Le nuancier, à toucher du doigt » → v2 centrée sur les vêtements (collection, détails, lookbook, mariage), v1 conservée ; puis « implementer » (14/10). Valide P34. Le nom « Atelier Pétrusse » (P32) et les langues FR / DE / EN (P33) sont utilisés comme proposés, modifiables dans `site.config.ts` et `i18n/` |
| V50 | 14/10/2026 | **Photos de la démo n° 5 validées** | « Oui, télécharger les 17 » : 17 photos Unsplash (liste, photographes et usages dans `public/demo/tailleur-luxembourg/images/CREDITS.md`), converties en WebP ≤ 150 Ko |
| V51 | 14/10/2026 | **Démo n° 5 : nuancier en thème nuit et nouvelle photo du hero** | Le bloc « Le nuancier, à toucher du doigt » (section ivoire) « ne suit pas le thème du site » → fond nuit, étiquettes et filets dorés, halo or (accueil et page Étoffes). Hero : photo n° 1 de `docs/tailleur-luxembourg/maquettes/planche-hero.html` choisie par le porteur du projet (Pablo Lancaster Jones, noir et blanc, 5504 × 8256 px) ; points d'intérêt revus (revers, boutonnière, manche) ; l'ancienne photo est retirée |
| V52 | 15/10/2026 | **Démo n° 5 : hero avec un homme en costume, nouveau tailleur femme** | Tailleur femme : choix D de `docs/tailleur-luxembourg/maquettes/planche-hero-femme.html` (Nassim Boughazi, tailleur-pantalon noir croisé), recadré sous le visage. Hero : demande « un homme avec un costard classe, élégant » → choix n° 1 de `planche-hero-homme.html` (Ali Morshedlou, costume noir, bras croisés ; visage visible, photo d'illustration jamais présentée comme le tailleur ou un client) ; points d'intérêt replacés (revers, boutonnière, manche à la montre) ; `hero-geste-noir.webp` retirée (remplace la photo de V51). Puis photo jugée « un peu sombre » : nouveau choix n° 1 de `planche-hero-homme-2.html` (Brock Wegner, costume noir sur fond blanc), points d'intérêt replacés, `hero-costume-noir.webp` retirée ; enfin remplacée par la veste beige à fines rayures (Abdullah Raafat, n° 4 de la même planche, « photo 0 » de l'aperçu) ; enfin, photo fournie par le porteur du projet (« utiliser cette image pour le hero ») : smoking noir en noir et blanc d’Alvin Mahmudov (Unsplash ZHmES480_XE, déjà utilisée pour la bande Mariage), recadrée sans visage, points d'intérêt replacés |
| V53 | 15/10/2026 | **Démo n° 5 : veste qui se rhabille dans le nuancier** | Demande : « lorsqu'on choisit le type de tissu, de l'autre côté une veste de costume avec le tissu ». Prompt reformulé puis validé ; maquette `docs/tailleur-luxembourg/maquettes/nuancier-veste.html` (3 styles, 2 transitions) → choix du porteur du projet : **style 2 « illustration ombrée »** (cintre doré, point sellier doré) et **transition « le tissu tombe »**. Implémenté : `JacketPreview` (SVG maison, motif `.cloth-<id>` découpé par un masque), accueil et page Étoffes, textes alternatifs FR/DE/EN ; changement immédiat si mouvement réduit ou animations en pause. Puis jugée « dessin animé » : remplacée par une **photo réelle** (Pexels 6213709, Vladimir Gladkov, accord « Oui, télécharge la photo A ») de veste claire détourée, sur laquelle le motif de l'étoffe est appliqué (multiply dans le masque de la veste, reflets en soft-light) ; même transition. Correction (15/10) : la photo coupait la veste à droite et l'ombre y masquait le tissu → veste recomposée symétrique (miroir de la moitié gauche) et éclairage égalisé. Rayure craie retravaillée (trait poudré, drap marine au grain de sergé), validée. Bloc remonté en 2e position de l'accueil, juste après le hero (« plus en haut pour être plus visible ») |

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
| T20 | 02/10/2026 | `demo2` : accueil composé depuis `pages.home.sections` (liste ordonnée) ; retirer une clé masque la section | Base des sections optionnelles (P16), sans dupliquer la page |
| T21 | 02/10/2026 | `demo2` : règles de réservation (`booking`) en fonctions pures dans `lib/booking.ts` : fuseau `Europe/Paris`, services et créneaux, jours d'ouverture, congés, 8 personnes max, 60 jours max, 2 h de délai minimal | Une seule source pour l'affichage des horaires, le formulaire, l'API et le JSON-LD |
| T22 | 02/10/2026 | `demo2` : `/api/reservation` avec les protections de `/api/devis` (jeton signé, honeypot, 3 s, limite de débit, corps ≤ 20 Ko) ; `settings.formMode = "simulation"` ; mode `"email"` renvoie 503 tant que Resend n'est pas branché | Cadre de V18 ; testé par requêtes directes le 02/10/2026 |
| T23 | 02/10/2026 | Protections de formulaire extraites dans `lib/apiGuard.ts` ; jeton et secret renommés `/api/form-token` et `FORM_SECRET` | Réutilisables par tout formulaire ; à reporter dans `demo1` |
| T24 | 02/10/2026 | `demo2` : allergies en champ libre facultatif, couvertes par une case de consentement explicite (donnée de santé possible, art. 9 RGPD) ; conservation proposée : 3 mois, allergies supprimées le lendemain du repas | Minimisation des données — **à faire valider** (C2) |
| T25 | 02/10/2026 | `demo2` : JSON-LD `Restaurant` (horaires par service, `acceptsReservations`, `hasMenu`) et `Menu` / `MenuSection` / `MenuItem` ; aucun `Review` | SEO restaurant ; cadre de T15 |
| T26 | 02/10/2026 | 🔁 `demo2` : palette et polices de `demo1` gardées provisoirement | Remplacée par T27 |
| T27 | 02/10/2026 | `theme.style` (rayons, ombres, décor, titres, libellés, boutons, logo) exposé en variables CSS et attributs de `<html>` ; utilitaires `font-display`, `eyebrow`, `btn-type` ; hero `immersive` ; barre mobile avec bouton mis en avant configurable | Changer l'allure d'un site par la config, sans toucher aux composants (principe n° 5) |
| T28 | 02/10/2026 | Styles de base de `globals.css` placés dans `@layer base` | Hors couche, la couleur des titres écrasait `text-white` : titres invisibles sur fond foncé (constaté dans `demo2`, très probable dans `demo1`) |
| T29 | 02/10/2026 | `theme.style` complété : `header` (classic / centered), `footer` (columns / editorial), `cards` (box / rule), `pageIntro` (band / centered) ; hero `editorial` ; sur-titres numérotés automatiquement (`pages.home.kickers`) ; palette ivoire `#F6F2EA` / encre `#161513`, contrastes ≥ 5,6:1 | Mise en œuvre de V25 sans dupliquer les composants |
| T30 | 02/10/2026 | `demo2` : motion design « éditorial » (`theme.style.motion`) — zoom lent et parallaxe du hero, titres qui montent derrière un masque, photos dévoilées en rideau puis zoom au survol, bandeau défilant (`pages.home.marquee`), boutons à remplissage glissant, grand nom du pied de page qui se lève. Seulement `transform`/`opacity`, coupé si `prefers-reduced-motion`, parallaxe en CSS natif (`animation-timeline`) sans JS ; LCP = photo du hero, non retardée | Demande du porteur du projet (« pas d'animation ni de motion design ») ; cadre de V5 et T13 |
| T31 | 02/10/2026 | Hero `horizon` : scène collante, rétrécissement (`scale`) et fondus (`opacity`) pilotés par le défilement en CSS natif (`animation-timeline: scroll(root)`), aucun JS ; sans prise en charge ou avec mouvement réduit : photo plein écran fixe et texte clair, sans zone de défilement. Texte clair en haut sur mobile (bandeau démo), en bas sur ordinateur | Mise en œuvre de V27 dans le cadre de T13 / T30 |
| T32 | 02/10/2026 | Composant `RotatingTable` (transform seul ; chaque assiette suit sa propre orbite `plate-orbit` en restant droite — la contre-rotation entre deux éléments se décalait dans le temps ; pause au survol) ; bouton `MotionToggle` sur toute boucle infinie (table et bandeau) | WCAG 2.2.2 (« Pause, arrêt, masquage ») : une animation de plus de 5 s doit pouvoir être arrêtée ; masqué si mouvement réduit ou sans JS |
| T33 | 05/10/2026 | Police Jost chargée en **variable** (sans liste de graisses) dans `lib/fonts.ts` | Le build Turbopack échouait le 05/10/2026 (« next/font/google queries have exactly one entry ») avec les graisses 400/500 ; un seul fichier variable couvre 100–900, vérifié dans le navigateur. À surveiller dans `demo1` (Inter, Montserrat) |
| T34 | 05/10/2026 | `demo3` : **une langue = un préfixe d'adresse** (`/fr`, `/en`, `/de`), dossier `app/[lang]`, langue lue avec `next/root-params` ; français par défaut | Une URL par langue (indexable, `hreflang`), recommandation de la documentation Next.js 16 ; aucune bibliothèque i18n ajoutée |
| T35 | 05/10/2026 | `demo3` : **données neutres dans `site.config.ts`, tout le texte dans `i18n/content/<langue>.ts`** ; `Content = typeof fr`, `en.ts` et `de.ts` typés `Content` | Une traduction manquante ou en trop fait échouer la compilation ; une donnée n'est écrite qu'une fois |
| T36 | 05/10/2026 | `demo3` : **adresses traduites** (`/de/leistungen`) : table `slugs` dans `i18n/routes.ts`, réécritures et redirections générées dans `next.config.ts`, slugs d'éléments dans le contenu | SEO dans la langue de la recherche ; pas de doublon (l'adresse interne redirige en 308) |
| T37 | 05/10/2026 | `demo3` : **aucun cookie de langue** ; `proxy.ts` choisit la langue d'après `Accept-Language` seulement sur « / » ; sélecteur = simples liens | Cohérent avec « aucun cookie non essentiel » ; l'URL fait foi |
| T38 | 05/10/2026 | `demo3` : sélecteur de langue client (`usePathname`) alimenté par une table `lib/languageSwitch.ts` | Il vit dans le layout, qui ignore la page affichée ; renvoie la page équivalente, sinon l'accueil |
| T39 | 05/10/2026 | `demo3` : formats suisses — CHF « CHF 1'200.– » dans toutes les langues, mention TVA traduite (`TVA incl.` / `inkl. MWST` / `incl. VAT`), IDE au lieu du SIRET, Impressum et nLPD, orthographe suisse allemande (sans ß, « Offerte ») | Usage suisse ; les libellés de TVA viennent du contenu |
| T40 | 05/10/2026 | `demo3` : bouton « Appeler » = lien vers `#telephone` de la page contact (explication « numéro fictif ») tant que `business.phoneIsFictional` | Applique P20 sans fenêtre modale ; sur un site client, le lien devient `tel:` |
| T41 | 05/10/2026 | `demo3` : bouton principal = lime avec **contour** de la couleur de marque ; contour de focus en `brand-600` (plus en `accent`) | Le lime n'a que 1,12:1 sur fond clair (WCAG 1.4.11) |
| T42 | 05/10/2026 | `demo3` : **accueil refait selon V36** — en-tête en pilule flottante (`theme.style.header = "floating"`), hero `HeroHerbier` (planche scotchée qui se pose, bandes qui dévoilent la scène par terrasses, plante qui se dessine, étiquette au nom latin, pastille rotative avec pause), bandeau de preuves, « planches de l'atelier » (`ServiceCards`), sélecteur de saisons (WAI-ARIA tabs), réalisations en défilement `scroll-snap`, pied de page à courbes de niveau | Mise en œuvre de V36. Illustrations SVG (`components/scene/`) en attendant les photos ; une photo `public/images/hero.jpg` remplace automatiquement la scène du hero |
| T43 | 05/10/2026 | Plante du hero : tiges animées en `scaleY` (et non `stroke-dashoffset`), feuilles en `scale` + `opacity` ; bandes du hero glissant chacune jusqu'au bas du cadre (`--k`) ; tout coupé en mouvement réduit | Respect de « seulement transform et opacity » (T13) ; une première version laissait trois bandes visibles (bug repéré à l'écran) |
| T44 | 05/10/2026 | Barre mobile et boutons : lime + texte de marque + contour (jamais de texte blanc sur le lime) | Le blanc sur lime est quasi illisible (~1,1:1) ; bug repéré sur la barre mobile |
| T45 | 05/10/2026 | `demo3` : pages réalisations (liste + 4 fiches), calendrier du jardin, zone d'intervention, atelier, devis — **chaque page dans les 3 langues**, slugs traduits (`/de/referenzen/einheimische-hecke`), `hreflang`, sitemap (60 URL) | Phase 2 du plan ; les réalisations sont des exemples illustratifs (aucune adresse, aucun client réel) |
| T46 | 05/10/2026 | Devis : validation zod **partagée client/serveur** dont les erreurs sont des **codes** traduits par chaque langue ; `/api/quote` indépendante de la langue (jeton signé, honeypot, délai 3 s, limite de débit, corps plafonné) ; photos réduites dans le navigateur (≤ 1600 px, JPEG) puis plafonnées à 5 photos / 4 Mo au total, type vérifié sur la signature du fichier ; mode simulation (P11) | Vercel limite une requête à 4,5 Mo ; le type MIME annoncé par le client ne prouve rien. **Envoi réel (Resend) non branché : 503 tant que `formMode = "email"`** |
| T47 | 05/10/2026 | En-tête flottant : menu complet à partir de 1280 px seulement, numéro de téléphone à partir de 1536 px ; 4 liens (la zone d'intervention reste dans le pied de page) | En allemand les libellés sont plus longs : la pilule débordait de 270 px à 1280 px (mesuré). Le téléphone reste dans le menu mobile, le pied de page et la page contact |
| T48 | 05/10/2026 | Photos : originaux 2000 px téléchargés puis convertis avec `sharp` en WebP **≤ 150 Ko** (qualité 58–76, largeur 800–1600 px selon le détail) ; `alt` écrits en français, anglais et allemand dans le contenu (`imageAlt`) ; chaque photo garde un visuel de repli (`MediaFrame` / scène SVG) si le fichier manque | Contrainte de poids du cahier des charges ; accessibilité ; jamais d'image cassée |
| T49 | 05/10/2026 | En-tête flottant : téléphone en **icône ronde** (numéro en infobulle et pour les lecteurs d'écran), pilule élargie à 1280 px dès 1536 px de large | Débordement signalé par le porteur du projet (capture). Place restante mesurée : 19 px au plus juste (allemand, 1280 px) |
| T50 | 05/10/2026 | **Fil d'Ariane en pastille** (accueil avec icône, séparateurs en chevron, page courante en pastille sapin / lime) ; le JSON-LD `BreadcrumbList` n'est plus émis qu'une fois (il était doublé sur les pages intérieures) | Demande du porteur du projet (style à changer) ; correction SEO trouvée au passage |
| T51 | 05/10/2026 | **Contenu de la phase 3** en FR/EN/DE : détail des 6 prestations (introduction, « ce que nous faisons », « bon à savoir », FAQ propre avec JSON-LD `FAQPage`, liens vers les autres prestations), FAQ générale passée à 8 questions, **6 règles locales sourcées** (laurier-cerise, abattage à Lausanne, nidification, herbicides, Lavaux, subventions lausannoises) affichées sur les prestations concernées et sur le calendrier, avec lien officiel et date de consultation | Sources dans `site.config.ts` (`ruleSources`). Formulations prudentes : la page de la Ville de Lausanne sur l'abattage n'a pas pu être lue directement (accès refusé) et la page des subventions n'a été vue que par son titre — **à relire avant toute mise en ligne réelle** (C2) |
| T52 | 05/10/2026 | SEO : title et description propres à chaque prestation et projet ; script `npm run seo` (titles 50–60, descriptions 140–160, 3 langues) → **60/60 conformes** | Exigence du cahier des charges ; contrôle reproductible |
| T53 | 13/10/2026 | **Architecture du projet unique (option A)** : une seule application Next.js à la racine ; chaque site a son groupe de routes et son propre layout racine (`app/(<slug>)/demo/<slug>/…`, site de l'offre dans `app/(agence)/`) | Mise en œuvre de V47 sur la demande « implémente de suite ». Prototype puis build réel : CSS et polices isolés par site, toutes les pages statiques, `next/root-params` sous `demo/<slug>/[lang]`. Option B (monorepo) écartée tant que rien ne l'impose. **À confirmer** |
| T54 | 13/10/2026 | Registre unique `sites/registry.ts` (slug, préfixe, type démo / client, statut, indexation, langues) lu par `next.config.ts`, `proxy.ts` et le catalogue ; préfixe de chaque site dans `sites/<slug>/base.ts` (`SITE_BASE`) | Une seule déclaration par site (défaut D3 du journal de `demo4`) ; `next.config.ts` impose des imports relatifs |
| T55 | 13/10/2026 | Migration **à l'identique** (copie privée du code de chaque démo), puis factorisation famille par famille ; contrôle `npm run parity` : HTML de chaque page et CSS chargé comparés aux anciennes démos | **125/125 pages identiques** (après normalisation du préfixe, du domaine et des fichiers hachés) ; aucune dépendance (Playwright reste à valider) |
| T56 | 13/10/2026 | CSS isolé par site : `sites/<slug>/site.css` avec `@import "tailwindcss" source(none)` et `@source` du site, de son groupe de routes et de `core/` | Les 4 `globals.css` définissaient les mêmes classes et `@keyframes` avec des contenus différents |
| T57 | 13/10/2026 | Images sous `public/demo/<slug>/images/`, API sous `/demo/<slug>/api/…`, un seul `FORM_SECRET` (`demo1` abandonne `QUOTE_FORM_SECRET`) ; `/demo` redirige vers `/exemples` | Tout ce qui appartient à une démo vit sous son préfixe (le `noindex` couvre aussi ses images) |
| T58 | 13/10/2026 | Origine des URL absolues : `PLATFORM_URL` (espace réservé `https://www.votredomaine.fr`, remplacé par `NEXT_PUBLIC_SITE_URL`) ; canonical des démos = `<domaine>/demo/<slug>/…` ; `url` du JSON-LD de l'entreprise = accueil de la démo | Les démos vivent désormais sur le domaine du site de l'offre (P5) |
| T59 | 13/10/2026 | Site de l'offre : palette graphite / cobalt propre (contrastes calculés, de 5,66 à 17,28) et **polices système** en attendant les maquettes ; `noindex` (`agency.indexable = false`) ; formulaire de contact en simulation | V23 ; aucune police téléchargée sans accord ; pas d'indexation avant l'identité légale réelle |
| T60 | 13/10/2026 | Bandeau des démos : « Vous voulez le même ? » mène à la fiche de la démo dans le catalogue (avant : un e-mail) | Seul changement visible apporté aux démos ; écart déclaré dans le contrôle de parité |
| T61 | 13/10/2026 | `core/` amorcé avec les fichiers strictement identiques : `lib/utils`, `Container`, `JsonLd` (4 sites), `lib/apiGuard`, `lib/formToken` (3 sites) | Parité intacte après le déplacement ; les fichiers divergents restent à fusionner (phase 4) |
| T62 | 13/10/2026 | Captures du catalogue générées par Chrome headless (protocole DevTools, mouvement réduit) et converties en WebP par `sharp` : `npm run captures` | Aucune image téléchargée ; 8 captures de 34 à 54 Ko |
| T63 | 13/10/2026 | `npm run seo` commun à tous les sites, sur le HTML généré (title 50–60, description 140–160, un `h1`, canonical, titles uniques) | Site de l'offre 11/11, Lausanne 60/60, Bruxelles 45/45 ; `demo1` 1/12 et `demo2` 3/8 (écarts antérieurs, non corrigés : contenu) |
| T64 | 13/10/2026 | 404 des démos par attrape-tout `[...rest]` + `not-found.tsx` du site | Avec plusieurs layouts racines, Next rend ces 404 en coquille puis par JavaScript (statut et titre corrects) ; c'était déjà le cas de `demo3`/`demo4`, pas de `demo1`/`demo2`. **À reprendre** |
| T65 | 13/10/2026 | Images de partage servies par une route stable `share-image` (par site, et par langue pour les sites multilingues) ; `proxy.ts` laisse passer tout fichier | Dans un groupe de routes, Next suffixe `opengraph-image` ; les images des démos multilingues étaient redirigées (R17, R18) |
| T66 | 13/10/2026 | Contrôle `npm run check:assets` : ressources et liens internes de toutes les pages, sur serveur lancé | La parité HTML ne voit pas un fichier non servi (R19) ; 621/621 ressources, 140/140 liens |
| T67 | 13/10/2026 | Bouton « Retour à Vitrine » (traduit : Back to, Zurück zu, Terug naar) dans le bandeau de chaque démo, vers l'accueil du site de l'offre (`/`, donc `http://localhost:3000/` en local) ; composant `core/components/BackToPlatform`, libellés dans `sites/registry.ts` (`platformHome`), nom tiré de la config du site de l'offre | Demande du porteur du projet ; adresse relative pour rester valable une fois en ligne. Sur mobile, le bandeau gagne une ligne |
| T68 | 14/10/2026 | Démo n° 5 créée dans le projet unique à partir du code de Bruxelles (i18n, rendez-vous, garde-fous du formulaire) : `sites/tailleur-luxembourg/`, `app/(tailleur-luxembourg)/`, registre (`status: "published"`, `noindex`), fiche du catalogue (secteur « Mode et couture », pays LU), captures | Duplication prévue par le principe 5 de `CLAUDE.md` ; 48 pages (10 pages + 6 pièces, × 3 langues) |
| T69 | 14/10/2026 | Formats luxembourgeois dans `lib/format.ts` (copie du site) : téléphone sans préfixe national « 0 » (fixes 4 à 8 chiffres, mobiles 9, à vérifier, C5), code postal `L-1234` ; le formulaire accepte aussi tout numéro international `+indicatif` (clientèle frontalière) | Le schéma belge supposait un « 0 » initial |
| T70 | 14/10/2026 | Type schema.org `ClothingStore` (aucun type « tailleur »), `priceRange`, aucun avis ; pièces publiées en `Service` | À confirmer au validateur de données structurées |
| T71 | 14/10/2026 | Mouvement : l'arche du hero se dévoile par un cache qui glisse (transform) au lieu d'un `clip-path` ; parallaxe du lookbook et du mariage en CSS natif (`animation-timeline: view()`) ; photos principales des fiches et de la page Mariage affichées sans animation (LCP) | Règle « transform et opacity seulement » et « le LCP n'attend jamais une animation » |
| T72 | 14/10/2026 | Site de l'offre : « Quatre » → « Cinq » démos (catalogue, FAQ des pays avec le Luxembourg) ; positionnement « France, Suisse, Belgique » de l'accueil et des pages légales laissé tel quel | Seuls les textes devenus faux ont été corrigés ; le positionnement reste à décider (P26) |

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
| P8 | ~~Mutualisation du code entre démos~~ | → tranchée par V47 (un seul projet, code commun ; architecture à valider) | | |
| P9 | Langues | Français seul en V1 | Bilingue dès `demo2` | `demo2` (**`demo3` : FR + EN + DE, voir V37**) |
| P10 | ~~Métier et pays de `demo2`~~ | → validée (V16) : restaurant gastronomique à Marseille | | |
| P11 | Mode du formulaire en démo | Simulation (aucun e-mail envoyé) | Envoi réel vers une boîte de test | Phase 4 |
| P12 | Nom commercial de l'offre et tarifs | À définir | — | Offre commerciale |
| P13 | ~~Nom fictif du restaurant et du chef~~ | → validée (V17) | | |
| P14 | ~~Portrait du chef (`demo2`)~~ | → validée (V22) | | |
| P15 | ~~Réservation (`demo2`)~~ | → validée (V18) | | |
| P16 | Sections optionnelles dans `site.config.ts` | Rendre le modèle de contenu modulaire (carte, réservation, galerie…) et reporter dans `demo1` | Modèle propre à chaque démo | `demo2` phase 2 |
| P18 | ~~Direction visuelle de `demo2`~~ → remplacée par V25 | « Nuit et laiton » : vert nuit `#14211C`, ivoire `#FAF7F1`, laiton `#7A5A2E` (boutons) / champagne `#D9BF8C` (sur fond sombre) ; Cormorant Garamond + Jost ; angles droits, sans ombre | Bleu nuit et or ; noir et blanc éditorial ; bordeaux | `demo2` phase 4 |
| P17 | Vin et alcool (loi Évin) | Accords mets-vins sobres + message sanitaire, à faire valider | Aucune mention d'alcool | `demo2` phase 3 |
| P19 | ~~Direction visuelle de `demo3`~~ → validée (V36) | Concept « Courbes de niveau » : vert sapin `#14302A`, brume `#EEF1E9`, accent lime `#C9F26B` (contour sapin sur fond clair) ; Bricolage Grotesque + Instrument Sans ; arches, bento, hero « Strates » | « Herbier », « Béton et mousse » (maquettes à présenter) | `demo3` phase 4 |
| P20 | Téléphone fictif suisse (`demo3`) | Numéro trop court d'un chiffre, marqué « fictif », `tel:` remplacé en démo par une fenêtre « Numéro fictif » | Numéro complet masqué (`021 XXX XX XX`) | `demo3` phase 3 |
| P21 | ~~Direction visuelle de `demo4`~~ → validée (V44) : concept C « Respire » | | | |
| P22 | Langues de `demo4` | FR (défaut) + NL + EN, architecture de `demo3` (`de` → `nl`) | FR + NL seulement | `demo4` phase 1 |
| P23 | Nom fictif de `demo4` | « Émail », à Etterbeek. Recherche web du 12/10/2026 : aucun cabinet de ce nom trouvé à Bruxelles (non exhaustive : vérifier BCE et INAMI). « Lambermont » écarté (boulevard de Schaerbeek) | Autre nom | `demo4` phase 3 |
| P24 | ~~Photos de `demo4`~~ → validée (V45) | | | |
| P25 | Adresses du site de l'offre et des démos | Catalogue `/exemples`, fiche `/exemples/<slug>`, démo `/demo/<slug>/…` ; slugs métier-ville (`plombier-lyon`, `restaurant-marseille`, `paysagiste-lausanne`, `dentiste-bruxelles`) — en place | `/demos` ; sous-domaines par démo | Mise en ligne |
| P26 | Identité de l'offre | Nom (provisoire : « Vitrine »), domaine, e-mail et identité légale réelle (pays d'établissement, forme, numéro d'entreprise, adresse) à fournir ; les pages légales affichent « à compléter » | — | Mise en ligne (avec P5, P12) |
| P27 | Langues du site de l'offre | Français seul pour commencer, moteur i18n des démos prêt pour DE / NL / EN ; trancher le préfixe de la langue par défaut avant la mise en ligne | FR + EN tout de suite | Mise en ligne |
| P28 | Direction artistique du site de l'offre | Présenter 3 maquettes animées ; la version actuelle (graphite, cobalt, polices système) est une première proposition | Garder la version actuelle | Phase 5 |
| P29 | Suppression des dossiers `demo1` … `demo4` | Après validation de la parité par le porteur du projet ; plans, journaux et maquettes déplacés dans `sites/<slug>/docs/` | Les garder un temps | Phase 7 |
| P30 | Dépendances de test | Installer Playwright (+ Chromium), `@axe-core/playwright`, Vitest et Lighthouse CI (liste et tailles à présenter avant) | Tests manuels seulement | Phase 6 |
| P31 | Déploiement | Un seul projet Vercel à la racine du dépôt (remplace « chaque démo depuis son sous-dossier » de V13) | Un projet par site | Mise en ligne |
| P32 | Nom fictif de la démo n° 5 | « Atelier Pétrusse » (vallée de la Pétrusse, au cœur de Luxembourg-ville) ; à vérifier au RCS (LBR) avant usage | « Maison Grund » | Phase 3 (`docs/tailleur-luxembourg/PLAN.md`) |
| P33 | Langues de la démo n° 5 | FR (défaut) + DE + EN, architecture i18n de Lausanne / Bruxelles | Ajouter le luxembourgeois (LB) ; FR + EN seulement | Phase 1 |
| P34 | ~~Direction visuelle de la démo n° 5~~ → validée (V49) | Concept A « Fil d'or » (nuit + or). **13/10 :** le porteur du projet préfère A mais veut « le produit, pas le métier » et garder le bloc « Le nuancier, à toucher du doigt » → v2 produit proposée (`A-fil-d-or.html`, v1 gardée), à valider | B « Patron » (papier + bordeaux), C « Doublure » (vert anglais + cognac) | Phase 4 |

---

## 4. Points à vérifier avant usage

| # | Point | Raison |
|---|---|---|
| C1 | Plages de numéros fictifs **suisse** et **belge** | **Suisse (recherche du 05/10/2026)** : l'OFCOM ne réserve aucune plage aux fictions ; il recommande des numéros trop courts d'un chiffre ou plus, avec un indicatif inutilisé (voir P20). **Belgique (recherche du 12/10/2026)** : aucune plage fictive trouvée sur le site de l'IBPT/BIPT (recherche non exhaustive) ; proposé : même solution que la Suisse (D4-5 de `demo4/PLAN_DEMO4.md`) |
| C2 | Mentions légales et politiques de confidentialité par pays | Bases à faire valider par un juriste ; pas de conseil juridique |
| C4 | Publicité des soins de santé en Belgique (`demo4`) | Cadre résumé dans `demo4/PLAN_DEMO4.md` § 1.2 (loi du 15/04/1958, arrêt CJUE C-339/15, art. 127 § 2 de la loi du 14/07/1994) ; **statut actuel de la loi de 1958 non établi** : à vérifier par un juriste avant tout usage réel |
| C3 | Conditions des licences Unsplash / Pexels au moment du téléchargement | Les licences peuvent évoluer ; noter la version consultée dans `CREDITS.md` |
| C5 | Mentions légales et numéros au Luxembourg (démo n° 5) | Format RCS (« B 123456 »), autorisation d'établissement, TVA « LU » + 8 chiffres, autorité CNPD, plage de numéros fictifs (ILR) : **non vérifiés** au 13/10/2026, à confirmer avant usage ; proposé : même solution que la Suisse (numéro trop court, marqué « fictif ») |

---

## 5. Historique des changements de ce fichier

| Date | Changement |
|---|---|
| 15/10/2026 | Ajout de V53 (veste du nuancier) |
| 15/10/2026 | Ajout de V52 (photos du hero et du tailleur femme) |
| 14/10/2026 | Ajout de V51 (nuancier sombre, photo du hero) |
| 14/10/2026 | Ajout de V49, V50 (démo n° 5 : version produit, implémentation, photos) et T68–T72 ; P34 validée |
| 13/10/2026 | Ajout de V48 (démo n° 5 : tailleur à Luxembourg), P32–P34 et C5 |
| 13/10/2026 | Ajout de V47 (un seul projet : site de l'offre, catalogue et démos) ; V2 remplacée, P8 tranchée |
| 13/10/2026 | Ajout de T53–T64 (mise en œuvre du projet unique) et P25–P31 ; puis T65–T66 (images des démos multilingues, contrôle des ressources) et T67 (bouton de retour) |
| 12/10/2026 | Ajout de V46 (hero dentaire de `demo4`) |
| 12/10/2026 | Ajout de V45 (photos validées, implémentation) |
| 12/10/2026 | Ajout de V44 (concept C enrichi, valide P21) et P24 (photos) |
| 12/10/2026 | Ajout de V42, V43 (`demo4` cabinet dentaire à Bruxelles, plan et maquettes), P21–P23, C4 ; C1 complété pour la Belgique |
| 02/10/2026 | Création : V1–V8, T1–T16, P1–P12, C1–C3 |
| 02/10/2026 | Ajout de V14 (portrait avec visage) |
| 02/10/2026 | Ajout de V15 (plan de `demo2`) |
| 02/10/2026 | Ajout de V16 (restaurant gastronomique à Marseille, valide P10) et de P13–P17 |
| 02/10/2026 | Ajout de V17–V20 (noms, réservation, démarrage, portrait Unsplash) |
| 02/10/2026 | Ajout de V21 (nom « Le Havre », remplace « Posidonie ») |
| 02/10/2026 | Ajout de V22 (portrait du chef sans visage, valide P14) |
| 02/10/2026 | Ajout de T20–T26 (phase 2 de `demo2`) |
| 02/10/2026 | Ajout de V23, V24, T27, T28, P18 (identité visuelle de `demo2`) |
| 02/10/2026 | Ajout de V25 et T29 (concept A pour `demo2`) ; P18 remplacée |
| 02/10/2026 | Ajout de V26 (photos de `demo2`) |
| 02/10/2026 | Ajout de T30 (motion design éditorial de `demo2`) |
| 02/10/2026 | Ajout de V27 et T31 (hero « horizon ») |
| 02/10/2026 | Ajout de V28 et T32 (table tournante, bouton pause) |
| 02/10/2026 | Ajout de V29 (photo du saumon) |
| 02/10/2026 | Ajout de V30 (table tournante en hero de « La carte ») |
| 05/10/2026 | Ajout de V31 (photo du hero de l'accueil) et T33 (police Jost variable) |
| 05/10/2026 | Ajout de T49–T52 (en-tête, fil d'Ariane, contenu de la phase 3, SEO) |
| 05/10/2026 | Ajout de V38 et T48 (photos de `demo3`) |
| 05/10/2026 | Ajout de T45–T47 (pages intérieures et devis de `demo3`) |
| 05/10/2026 | Ajout de T42–T44 (accueil de `demo3` selon V36) |
| 05/10/2026 | Ajout de V37 et T34–T41 (trilingue, architecture i18n, formats suisses) |
| 05/10/2026 | Ajout de V36 (concept A + hero et planches de B, valide P19) |
| 05/10/2026 | Ajout de V34, V35 (nom « Atelier Molasse », maquettes de `demo3`) |
| 05/10/2026 | Ajout de V32, V33 (`demo3` paysagiste à Lausanne et son plan), P19, P20 ; C1 complété pour la Suisse |
| 02/10/2026 | Ajout de T17–T19 (corrections de la relecture de code) ; T7 remplacée par T17 |
