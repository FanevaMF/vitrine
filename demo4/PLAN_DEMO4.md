# Plan détaillé — demo4 « cabinet dentaire à Bruxelles » (Belgique)

> Version 0.1 — 12 octobre 2026
> Métier, pays et ville **acceptés** par le porteur du projet (option A, 12/10/2026). Tout le reste est **proposé** (voir § 2) et sera consigné dans [decision.md](../decision.md) au fil des validations.
> Références : [Cahier des charges](../CAHIER_DES_CHARGES.md) · [Règles de design](../REGLES_DE_DESIGN.md) · [Décisions](../decision.md) · [Plan demo3](../demo3/PLAN_DEMO3.md) · [Architecture i18n de demo3](../demo3/ARCHITECTURE_I18N.md)
> Maquettes : [A — Ligne claire](maquettes/A-ligne-claire.html) · [B — Sgraffite](maquettes/B-sgraffite.html) · [C — Respire](maquettes/C-respire.html) ✅ **choisie (V44)** · [Planche photos](maquettes/planche-photos.html)
> Cases : ☐ à faire · ☑ fait

---

## 1. Rôle de demo4

Quatrième démo de l'offre, avec quatre objectifs :

1. **Ouvrir la Belgique** : `fr-BE` / `nl-BE`, numéro d'entreprise BCE (`0123.456.789`), TVA `BE0…`, RGPD + APD/GBA, téléphone `+32`, code postal à 4 chiffres. La Belgique est le seul des trois pays encore absent.
2. **Ouvrir le secteur de la santé**, qui impose ses propres règles. Un professionnel de santé belge ne fait pas de « publicité » libre : il donne une **information objective** (§ 1.2). Le site doit **informer et rassurer**, pas vendre. C'est une contrainte, mais aussi un argument commercial pour l'offre : « nous savons faire un site conforme pour une profession réglementée ».
3. **Montrer un quatrième parcours de conversion.** `demo1` pousse à **appeler**, `demo2` à **réserver une table** et `demo3` à **demander un devis avec photos**. `demo4` pousse à **prendre rendez-vous**, avec une page **urgences** qui répond vite.
4. **Réutiliser le multilingue de `demo3`** avec d'autres langues (FR / NL / EN), pour prouver que l'architecture i18n n'est pas propre à la Suisse.

| Élément | Valeur proposée |
|---|---|
| Entreprise | **Cabinet dentaire « Émail »** (nom fictif, D4-1) : l'émail des dents et les **plaques de rue émaillées** bilingues de Bruxelles |
| Lieu | **Etterbeek** (1040), près du quartier européen : public francophone, néerlandophone et international (D4-2) |
| Pays / langues | Belgique · EUR · **français (défaut), néerlandais, anglais** (D4-3) · `fr-BE`, `nl-BE`, `en-BE` |
| Type schema.org | `Dentist` (sous-type de `MedicalBusiness` et de `LocalBusiness`) |
| Téléphone | **Aucune plage fictive officielle trouvée en Belgique** (recherche du 12/10/2026, voir D4-5 et C1) |
| Légal | Mentions BCE, numéro INAMI fictif signalé, RGPD + APD/GBA : **bases à faire valider** (C2) |
| Indexation | `noindex` (`settings.indexable = false`), bandeau démo |
| Conversion | Prise de rendez-vous en **simulation** (P11), reprise de la logique de créneaux de `demo2` (`lib/booking.ts`) |
| Hébergement | Vercel, projet relié au sous-dossier `demo4` (V10, V13) |

### 1.1 Ce qu'on s'interdit (démo fictive)

- Aucun avis ni témoignage de patient, même marqué « exemple » ; pas de `Review` / `AggregateRating` (T15). **Ici c'est aussi une règle du secteur** (§ 1.2), pas seulement une règle de démo.
- **Aucune photo avant/après** de traitement, aucune photo de patient, aucune bouche en gros plan.
- Aucun visage présenté comme un dentiste du cabinet : l'équipe est présentée **sans portrait**, par ses rôles et ses langues (voir D4-6).
- Aucun numéro INAMI, BCE ou de TVA qui pourrait appartenir à quelqu'un : valeurs manifestement fictives et marquées « fictif ».
- Aucune promotion, remise, « gratuit », « offert », « meilleur dentiste », aucune comparaison avec d'autres cabinets.
- Aucun prix « ferme » ni promesse de remboursement : les honoraires et le conventionnement sont présentés comme une **information**, marquée « exemple » (D4-7).
- Aucun conseil médical personnalisé : les pages « urgences » et « soins » donnent des informations générales et renvoient vers un professionnel.

### 1.2 Cadre de la publicité des soins de santé en Belgique (à faire valider, C2)

Recherche du 12/10/2026, **pas un avis juridique** :

- La **loi du 15 avril 1958** relative à la publicité en matière de soins dentaires interdisait toute publicité des dentistes.
- La **Cour de justice de l'UE** (arrêt *Vanderborght*, C-339/15, 4 mai 2017) a jugé contraire au droit de l'Union une **interdiction générale et absolue** de toute communication commerciale par voie électronique, y compris par un site internet. Un encadrement des **formes** et des **modalités** reste possible.
- Le SPF Santé publique résume le cadre ainsi : une information **objective, pertinente, vérifiable, discrète et claire** ; sont proscrits la publicité trompeuse ou comparative, les témoignages de patients et les données couvertes par le secret médical. Les codes de déontologie s'appliquent.
- La loi coordonnée du 14 juillet 1994 (art. 127, § 2) interdit, selon un résumé d'avocats, la publicité qui met en avant la **gratuité** des prestations ou l'intervention de l'assurance soins de santé. **À lire dans le texte** avant d'écrire la page des honoraires.
- **Statut exact de la loi de 1958 aujourd'hui : non établi.** Il faut le vérifier (texte consolidé sur le site du *Moniteur belge* / Justel) avant toute mise en ligne réelle.

**Conséquence pour le design** : le ton est celui d'une **notice claire**, pas d'une publicité. Aucun superlatif, aucun « avant/après », aucun avis. La confiance vient de la **transparence** : ce qui se passe pendant la visite, combien de temps ça dure, quelles langues on parle, comment on y accède, que faire en urgence. Le concept A « Ligne claire » (§ 4) est construit sur cette idée.

---

## 2. Décisions à prendre

| # | Décision | Recommandation | Bloque |
|---|---|---|---|
| D4-1 | Nom fictif | **« Émail »** : court, lisible en FR, NL et EN, double sens (dent + plaque émaillée). Recherche web du 12/10/2026 : aucun cabinet « Émail » trouvé à Bruxelles (**non exhaustive** : vérifier la BCE et l'annuaire INAMI avant tout usage réel). Écarté : « Lambermont », nom d'un boulevard de Schaerbeek, donc risque de confusion avec de vrais cabinets | Phase 3 |
| D4-2 | Commune | **Etterbeek** : quartier européen (public international), maisons Art nouveau (dont la maison Cauchie et ses sgraffites), métro proche. Alternative : Schaerbeek (Art nouveau aussi, plus résidentiel) | Phase 3 |
| D4-3 | Langues | **FR + NL + EN** : FR et NL sont les deux langues de Bruxelles ; l'EN cible les expatriés (« English-speaking dentist Brussels » est une vraie recherche). On reprend l'architecture de `demo3` en remplaçant `de` par `nl`. Alternative : FR + NL seulement | Phase 1 |
| D4-4 | Point de départ du code (lié à P8) | Copier **`demo3`** (i18n, `apiGuard`, formulaire) et reprendre de `demo2` la logique de créneaux (`lib/booking.ts`) et `/api/reservation` | Phase 1 |
| D4-5 | Téléphone fictif | Même solution que la Suisse (P20) : numéro **trop court d'un chiffre** (`02 123 45 6`), marqué « fictif », bouton « Appeler » qui renvoie vers une explication en démo. **Exception** : le numéro de la **garde dentaire bruxelloise** (02 426 10 26, publié par la Ville de Bruxelles) est réel et utile ; il peut figurer avec sa source, après vérification | Phase 3 |
| D4-6 | Présentation de l'équipe | **Sans portrait** : rôles (dentiste généraliste, pédodontiste, parodontologue, assistante), langues parlées, jours de présence, illustrés en ligne claire. Pas de photo de stock présentée comme un praticien | Phase 3 |
| D4-7 | Honoraires et conventionnement | Page « Honoraires » purement informative : statut de conventionnement (exemple), principe du ticket modérateur, lien vers l'INAMI, fourchettes indicatives marquées « exemple ». **Formulation relue au regard de l'art. 127 § 2** (§ 1.2) | Phase 3 |
| D4-8 | ☑ **Concept C « Respire »**, enrichi en motion design, visuels et photos (V44, § 4.5) — ancien énoncé : concept A recommandé, B et C en alternatives | Phase 4 |
| D4-9 | Prise de rendez-vous | Formulaire maison **en simulation** (créneaux calculés, aucun envoi). Le motif est choisi dans une **liste courte non médicale** (contrôle, soin, enfant, urgence, autre) ; **aucun champ libre de santé** par défaut (art. 9 RGPD). Pour un vrai client : intégration de son agenda en ligne existant | Phase 2 |

---

## 3. Phases

### Phase 1 — Socle copié depuis demo3
**Agent :** `vitrine-architecture` · **Dépend de :** D4-3, D4-4 · **Durée :** 0,5 jour

- ☐ Copier `demo3` sans `node_modules`, `.next`, `tsconfig.tsbuildinfo` ni `public/images`
- ☐ `npm install` ; build, lint et `tsc` verts **avant** toute modification
- ☐ Remplacer la langue `de` par `nl` dans `i18n/config.ts`, `i18n/routes.ts` et `i18n/content/` (`nl.ts` typé `Content`) ; `proxy.ts` : FR par défaut, NL et EN selon `Accept-Language`
- ☐ Retirer les modules propres au paysagiste (saisons, réalisations, zone, règles locales, devis avec photos) de la config et des routes ; garder les composants génériques
- ☐ Reprendre de `demo2` : `lib/booking.ts` (créneaux, fuseau `Europe/Brussels`), `/api/reservation` branchée sur `lib/apiGuard.ts`
- ☐ Ouvrir `demo4/JOURNAL_DUPLICATION.md`

---

### Phase 2 — Belgique comme paramètre + modules santé
**Agent :** `vitrine-architecture` · **Durée :** 1 à 1,5 jour

**2a. Pays = BE, sans code spécifique dans les composants**
- ☐ `settings` : `country: "BE"`, `currency: "EUR"`, `timeZone: "Europe/Brussels"`, `schemaType: "Dentist"`
- ☐ `lib/format.ts` : relire et **tester** la branche BE prévue (T8) — prix `Intl` `fr-BE` / `nl-BE` (« 1 200,00 € » / « € 1.200,00 » : à vérifier), téléphone E.164 `+32` avec affichage `02 123 45 67`, code postal 4 chiffres, adresse « Rue n°, CP Commune » et **adresse bilingue** (« Rue X / X-straat »), numéro BCE `0123.456.789`, TVA `BE0123.456.789`
- ☐ Identifiants légaux par pays (`business.legal`) : `bce`, `vat`, et pour la santé `inami` (fictif, marqué)
- ☐ Pages légales : `/fr/mentions-legales`, `/nl/juridische-informatie`, `/en/legal-notice` et politique de confidentialité RGPD (autorité : **APD / GBA**), bases à faire valider (C2)
- ☐ Consentement du formulaire : finalité, durée, droits, hébergement hors UE éventuel (Vercel, Resend) **signalé**

**2b. Nouveaux modules génériques (sections optionnelles, T20)**

| Module | Contenu |
|---|---|
| `treatments` | Soins : nom, résumé, déroulé, durée indicative, nombre de séances, « bon à savoir », FAQ propre, praticien concerné (rôle) |
| `visitSteps` | Parcours de la première visite en 6 étapes, chacune avec une illustration (section signature du concept A) |
| `emergency` | Urgences : situations types (dent cassée, abcès, dent expulsée, douleur), que faire tout de suite, quand appeler le cabinet, la garde ou le 112 ; **informations générales relues** |
| `team` | Rôles, langues parlées, jours de présence, sans portrait (D4-6) |
| `fees` | Conventionnement, ticket modérateur, moyens de paiement, lien INAMI ; fourchettes marquées « exemple » (D4-7) |
| `access` | Plan illustré du quartier, transports en commun, accès PMR, stationnement vélo (données **à vérifier** pour une vraie adresse) |
| `booking` | Créneaux par praticien et par motif, jours d'ouverture, congés, délai minimal (repris de `demo2`) |

- ☐ Routes proposées (3 langues, slugs traduits) :

| Page | FR | NL | EN |
|---|---|---|---|
| Accueil | `/fr` | `/nl` | `/en` |
| Soins | `/fr/soins` · `/fr/soins/[slug]` | `/nl/behandelingen` | `/en/treatments` |
| Urgences | `/fr/urgence-dentaire` | `/nl/tandpijn-spoed` | `/en/dental-emergency` |
| Première visite | `/fr/premiere-visite` | `/nl/eerste-bezoek` | `/en/first-visit` |
| Honoraires | `/fr/honoraires` | `/nl/honoraria` | `/en/fees` |
| Le cabinet | `/fr/le-cabinet` | `/nl/de-praktijk` | `/en/the-practice` |
| Rendez-vous | `/fr/rendez-vous` | `/nl/afspraak` | `/en/appointment` |
| Contact et accès | `/fr/contact` | `/nl/contact` | `/en/contact` |
| Légal | `/fr/mentions-legales` · `/fr/confidentialite` | `/nl/juridische-informatie` · `/nl/privacy` | `/en/legal-notice` · `/en/privacy` |

- ☐ **Rendez-vous** (schéma zod partagé client/serveur, le serveur fait foi) : langue du rendez-vous, motif (liste fermée), praticien ou « peu importe », créneau, nom, téléphone, e-mail, « première visite oui/non », consentement ; honeypot, jeton signé, délai 3 s, limite de débit, corps plafonné (T18, T19, T23) ; **aucun champ de santé libre**
- ☐ Créneaux affichés côté client à partir de règles statiques ; aucune disponibilité inventée présentée comme réelle (mention « exemple de créneaux »)

---

### Phase 3 — Contenu (FR d'abord, puis NL et EN)
**Dépend de :** D4-1, D4-2, D4-5, D4-6, D4-7 · **Durée :** 1,5 à 2 jours

- ☐ **Soins (6)** : contrôle et détartrage · caries et soins conservateurs · enfants · gencives (parodontologie) · couronnes et prothèses · urgences. Pas de blanchiment ni d'esthétique « vendue »
- ☐ **Première visite** : 6 étapes concrètes (accueil, questionnaire, examen, radiographie si nécessaire, explication du plan de soins avec devis, prochain rendez-vous), avec les durées
- ☐ **Urgences** : quoi faire tout de suite, en termes prudents et généraux, **sources officielles** (SPF Santé publique, Ville de Bruxelles pour la garde, 112) notées et datées dans `site.config.ts` comme les règles de `demo3` (T51)
- ☐ **Peur du dentiste** : une section dédiée (ce que le cabinet fait concrètement : expliquer avant d'agir, signal convenu pour arrêter, rendez-vous plus longs) ; aucune promesse thérapeutique
- ☐ **FAQ (8 à 10)** : faut-il être conventionné ? combien coûte un contrôle ? (renvoi INAMI) que faire un dimanche ? à quel âge la première visite d'un enfant ? parlez-vous anglais ? accès PMR ? annulation ? paiement ?
- ☐ Coordonnées : **adresse fictive** (rue inventée, bilingue), BCE, TVA et INAMI fictifs marqués, téléphone selon D4-5
- ☐ Traductions NL et EN ; **relecture par un locuteur natif** avant mise en ligne réelle (comme `demo3`)

---

### Phase 4 — Identité visuelle (rupture avec demo1, demo2 et demo3)
**Agent :** `vitrine-design` · **Dépend de :** D4-8 · **Durée :** 2 jours

- ☑ 3 maquettes HTML animées (accueil, partie haute + sections clés) : `demo4/maquettes/` (12/10/2026)
- ☑ Choix du porteur du projet : **C « Respire »**, avec plus de motion design, de visuels et de photos (V44, 12/10/2026) ; maquette C refaite en page d'accueil complète (§ 4.5)
- ☐ Nouvelles options de `theme.style` (aucune couleur ni forme en dur dans les composants) : `outline: "ink"` (contour encre sur cartes et boutons), `shadow: "flat"` (ombre portée pleine, sans flou), `header: "plaque"`, `hero: "planche"`, `cards: "panels"`, `faq: "bubbles"`, `footer: "lastPanel"`, `motion: "panels"`
- ☐ Illustrations « ligne claire » en SVG maison (`components/illustrations/`), contour unique, aplats, couleurs lues dans les variables CSS
- ☐ Contrastes **calculés** et consignés dans `theme` (≥ 4,5:1 texte, ≥ 3:1 composants)
- ☐ Revue visuelle 360 / 768 / 1024 / 1280 / 1920 px, en FR, NL et EN (les libellés néerlandais sont plus longs)

---

### Phase 5 — Images
**Dépend de :** validation de la liste · en parallèle de la phase 4

~~Le concept A repose surtout sur des illustrations SVG maison.~~ Avec le concept C (V44), le site s'appuie sur **des photos d'ambiance** (ciel, lumière, lavande, thé, salle d'attente, instruments, modèles de dents) : jamais de patient, de bouche ni de visage de praticien.

- ◐ **Liste présentée avant tout téléchargement** : [planche-photos.html](maquettes/planche-photos.html), 13 photos + 5 alternatives (12/10/2026) — **en attente de validation (P24)**
- ☐ Besoins photo (≈ 5 à 7) : salle de soins vide et lumineuse, détail d'instruments propres, salle d'attente, façade bruxelloise Art nouveau (sans plaque ni enseigne lisible), rue d'Etterbeek ou du quartier (sans personne identifiable)
- ☐ Illustrations (≈ 15) : façade du cabinet, 6 soins, 6 étapes de la visite, plan du quartier, plaque émaillée du logo
- ☐ ≤ 150 Ko par visuel, AVIF/WebP, `alt` en FR/NL/EN, `public/images/CREDITS.md` ; `og-image` et favicon générés depuis la config

---

### Phase 6 — SEO
**Agent :** `vitrine-seo` · **Durée :** 1 jour

- ☐ Cibles FR : « dentiste Etterbeek », « dentiste Bruxelles conventionné », « urgence dentaire Bruxelles », « dentiste enfant Bruxelles » ; NL : « tandarts Etterbeek », « tandarts Brussel spoed » ; EN : « English speaking dentist Brussels », « dentist EU quarter Brussels »
- ☐ Une page par intention ; **pas de pages « commune » en copier-coller** : une seule page contact et accès au contenu riche (communes voisines, transports)
- ☐ Titles 50–60, descriptions 140–160 (script `npm run seo` de `demo3`, adapté aux trois langues), un seul `h1`, canonicals absolues, `hreflang` `fr-BE` / `nl-BE` / `en-BE` + `x-default`, sitemap
- ☐ JSON-LD : `Dentist` (`availableLanguage`, `openingHoursSpecification`, `medicalSpecialty`, `isAcceptingNewPatients`), `MedicalProcedure` ou `Service` par soin (à trancher au validateur), `FAQPage`, `BreadcrumbList` ; **aucun `Review`**
- ☐ Contrôle de conformité du ton : aucun superlatif, aucune comparaison, aucun « gratuit » (liste de mots interdits vérifiée par script)

### Phase 7 — Sécurité et performance
- ☐ En-têtes (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), `npm audit`
- ☐ Budget JS : îlots client limités au menu, au sélecteur de langue, au formulaire de rendez-vous et à la bande de la visite
- ☐ LCP = titre du hero (texte) ou illustration SVG en ligne : **aucune photo prioritaire** sur l'accueil

### Phase 8 — Tests
- ☐ Vitest : formats BE (prix FR/NL, téléphone, code postal, BCE, TVA), créneaux (fuseau, congés, délai), schéma du rendez-vous, routes traduites
- ☐ Playwright : rendez-vous (succès, erreurs, honeypot), changement de langue sur chaque page, menu mobile, FAQ au clavier, bande de la visite au clavier
- ☐ axe sur toutes les routes et les trois langues, Lighthouse CI mobile

### Phase 9 — Déploiement
- ☐ Projet Vercel sur `demo4/`, `noindex` vérifié en production (meta + `X-Robots-Tag`, T17)

### Phase 10 — Documentation et report
- ☐ README, journal de duplication, report dans les autres démos (formats BE, `theme.style` « outline » et « flat », créneaux génériques)

---

## 4. Direction artistique (proposée, D4-8)

### 4.1 Ce qui doit changer par rapport aux trois premières démos

| | demo1 — plombier, Lyon | demo2 — restaurant, Marseille | demo3 — paysagiste, Lausanne | **demo4 — dentiste, Bruxelles** |
|---|---|---|---|---|
| Ambiance | Artisan rassurant, urgence | Maison éditoriale, luxe calme | Vivant, tactile, « terrain » | **Clair, franc, bienveillant** : une notice illustrée qui enlève l'appréhension |
| Palette | Marine + orange | Ivoire + encre | Sapin + brume + lime | **Papier bleuté `#F3F6F9` + encre `#16181D` + bleu planche `#1B4F8C` + accent jaune `#FFD23F`** |
| Polices | Montserrat / Inter | Cormorant Garamond / Jost | Bricolage Grotesque / Instrument Sans | **Archivo** (titres en largeur étendue) / **Lexend** (texte, conçu pour la lisibilité) |
| Formes | Cartes arrondies | Angles droits, filets | Organiques, arches | **Cases de BD** : contour encre 2 px, ombre portée pleine sans flou, gouttières |
| En-tête | Classique | Logo centré | Pilule flottante | **Plaque émaillée** : logo dans un cartouche bleu à double filet, comme les plaques de rue |
| Hero | Photo + boutons | Plein écran qui se resserre | Planche d'herbier | **« La planche »** : une page de BD de 4 cases qui s'assemblent |
| Section signature | Avant/après | Table tournante | Sélecteur de saisons | **« Votre première visite en 6 cases »** : une bande dessinée qui raconte le rendez-vous |
| FAQ | Accordéon | Accordéon | Accordéon | **Bulles** : question et réponse en phylactères |
| Pied de page | Colonnes | Éditorial | Carte topographique | **« Dernière case »** : plan du quartier en ligne claire, adresse sur plaque bilingue |
| Mouvement | Révélations, compteurs | Lent, rideaux | Organique, strates | **Case par case** : les cases entrent dans l'ordre de lecture, aucune boucle |

### 4.2 Concept recommandé : A « Ligne claire »

**L'idée.** Bruxelles est la capitale de la bande dessinée, et la **ligne claire** belge en est le style le plus connu : contour net et régulier, aplats de couleur, aucune ombre hachurée, **tout est lisible du premier coup d'œil**. C'est exactement ce que doit être le site d'un dentiste en Belgique : une **information claire et objective** (§ 1.2), qui montre ce qui va se passer au lieu de vanter. Les illustrations remplacent aussi les photos qu'on ne peut pas utiliser : patients, bouches, avant/après, faux praticiens.

> On reprend un **style graphique**, jamais un personnage, une case ou un univers existant. Aucune référence à une œuvre ou à un auteur sur le site.

**Palette** (contrastes calculés le 12/10/2026, WCAG 2.1)

| Rôle | Couleur | Contraste |
|---|---|---|
| `bg` | Papier bleuté `#F3F6F9` (plus froid que l'ivoire de `demo2` et la brume de `demo3`) | — |
| `bgAlt` | Bleu calque `#E2EBF3` | encre 14,72:1 |
| `surface` | Blanc `#FFFFFF` | — |
| `ink` (texte, contours) | Encre `#16181D` | 16,37:1 sur le papier |
| `textMuted` | `#4A5361` | 7,17:1 (papier), 6,45:1 (calque), 7,77:1 (blanc) |
| `brand` (fonds sombres, titres) | Bleu planche `#1B4F8C` | 7,61:1 sur le papier ; blanc dessus 8,26:1 |
| `brand600` (liens) | `#2A64A8` | 5,55:1 sur le papier |
| **`accent`** (actions uniquement) | **Jaune aplat `#FFD23F`**, texte encre | 12,30:1 ; survol `#F5C211` 10,66:1 ; jaune sur le bleu planche 5,72:1 |
| `accentSoft` | `#FFF0B3` | encre 15,53:1 |
| Illustration seulement | Rose gencive `#F6C9C4`, blancs, bleus | décoratif |

> ⚠️ Le jaune sur le papier ne fait que 1,33:1. Sur fond clair, chaque bouton jaune a donc un **contour encre de 2 px** (16,37:1, WCAG 1.4.11). Ce contour fait partie du style « ligne claire » : tout objet est cerné. Le jaune n'est **jamais** utilisé pour du texte, ni dans les illustrations (il reste réservé aux actions).

**Typographie**
- Titres : **Archivo** variable (axes graisse et **largeur** 62–125), en largeur étendue et graisse forte, comme le lettrage d'un titre d'album ; interlettrage légèrement resserré
- Texte : **Lexend**, police conçue pour améliorer la fluidité de lecture, 17–18 px, interligne 1,6. C'est un vrai argument pour un public anxieux, âgé ou qui lit dans sa deuxième langue
- Sur-titres en **cartouche** : petit rectangle blanc cerné d'encre, comme les récitatifs de BD (« Etterbeek, 9 h 02 »)
- Les deux polices via `next/font`, auto-hébergées ; disponibilité en variable **à vérifier** (T33)

**Formes et matières**
- Contour encre 2 px sur cartes, boutons, champs et images ; rayon 14 px ; **ombre portée pleine** (`4px 4px 0` encre), sans flou, qui se réduit à l'appui
- Grilles de cases avec **gouttières** régulières : le « bento » devient une page de BD
- Illustrations SVG maison, contour unique 2 px, aplats, couleurs tirées des variables
- Aucun grain, aucun dégradé : des aplats, fidèles au style

**Hero « La planche »**
- Une page de BD de 4 cases, dans l'ordre de lecture :
  1. **Grande case de titre** : cartouche « Etterbeek, 9 h 02 », `h1` « Le dentiste, sans appréhension. », une phrase, boutons « Prendre rendez-vous » (jaune) et « Urgence dentaire » (lien)
  2. **Case haute** : la façade du cabinet (maison bruxelloise à bow-window) en ligne claire, plaque émaillée à la porte ; les fenêtres s'allument une à une (`opacity`)
  3. **Case « Prochain créneau »** : jour et heure, marquée « exemple »
  4. **Case « Urgence ce soir ? »** : renvoi vers la page urgences et la garde dentaire bruxelloise
- Animation : chaque case entre décalée de 90 ms (`translate` + `opacity`), 600 ms au total. Le `h1` est du **texte peint d'emblée** : le LCP n'attend rien
- Sans JS ou en mouvement réduit : la planche est affichée telle quelle

**Sections de l'accueil (ordre proposé)**
1. Hero « La planche »
2. **Bandeau d'informations** (pas de « preuves » chiffrées inventées) : langues parlées FR · NL · EN, conventionnement (exemple), accès PMR (à confirmer), métro le plus proche
3. **Soins en page de BD** : 6 cases de tailles différentes, illustration, durée indicative, lien
4. **Votre première visite en 6 cases** (section signature) : bande horizontale `scroll-snap`, chaque case = une étape avec récitatif et illustration, sans détournement du défilement ; boutons précédent / suivant et navigation au clavier
5. **Peur du dentiste ?** : une case large en bleu planche, trois engagements concrets
6. **Urgences** : ce qu'il faut faire tout de suite, en trois situations, lien vers la page
7. **L'équipe sans portrait** : rôles, langues, jours de présence, petites vignettes illustrées
8. **FAQ en bulles** : chaque question est une bulle qui s'ouvre (`<details>` natif, T4)
9. **Appel final** sur bleu planche : grand titre, bouton jaune
10. **Pied de page « Dernière case »** : plan illustré du quartier, adresse sur **plaque émaillée bilingue** (« Rue … / …straat »), horaires, liens légaux, mentions BCE et INAMI fictives

**Mouvement** (jetons communs, `transform` et `opacity` seulement, `prefers-reduced-motion` respecté)
- Entrées « case par case », dans l'ordre de lecture (gauche → droite, haut → bas)
- Boutons : l'ombre pleine se réduit et le bouton « s'enfonce » de 2 px à l'appui
- Cartes : au survol, la case se soulève (l'ombre s'allonge) ; jamais sur écran tactile
- Bande de la visite : chaque case se révèle à l'entrée dans l'écran (`animation-timeline: view()` si disponible, sinon `Reveal`)
- **Aucune boucle infinie** : rien à mettre en pause (WCAG 2.2.2 respecté par conception)

**Mobile d'abord**
- Barre d'action en bas : « Rendez-vous » (jaune, contour) + « Urgence » (contour)
- Planche du hero en une colonne : titre, puis façade, puis les deux petites cases côte à côte
- Bande de la visite en défilement horizontal au doigt ; sélecteur de langue visible dans l'en-tête (FR · NL · EN)

### 4.3 Les trois maquettes

| | Concept | En bref | Risque |
|---|---|---|---|
| **A ⭐** | **Ligne claire** | Ci-dessus : BD belge, cases, contours encre, aplats, jaune pour les actions ; illustrations au lieu de photos | Peut paraître « enfantin » si les illustrations sont naïves : dessin précis et adulte, peu de couleurs, pas de mascotte |
| B | **Sgraffite** | Art nouveau d'Etterbeek et de Schaerbeek : chaux `#F1E7D8`, vert-de-gris `#2F4F48`, brique `#9C3D24` (actions) ; ligne en « coup de fouet » qui se dessine, arcs outrepassés, frises de sgraffite ; serif contrasté + grotesque | Plus ornemental, proche de l'esprit éditorial de `demo2` ; la brique se rapproche de l'orange de `demo1` |
| C | **Respire** | Contre l'anxiété : lait `#F5F3FB`, nuit `#1E2340`, prune `#6A3FB5` (actions) ; un cercle qui respire dans le hero (« Inspirez… expirez »), grandes typographies arrondies, cartes très douces | Proche des codes « bien-être » et des sites de start-up santé ; le cercle animé est une boucle, donc il faut un bouton pause |

Contrastes calculés des alternatives : B — encre `#2B211C` sur chaux 12,84:1, brique sur chaux 5,52:1, blanc sur brique 6,76:1, texte atténué `#5E5248` 6,18:1. C — nuit sur lait 13,94:1, blanc sur prune 7,02:1, prune sur lait 6,38:1, texte atténué `#565A73` 6,15:1.

**Emprunt possible** : l'exercice de respiration de C peut devenir, dans A, une petite case facultative « Avant votre rendez-vous » (avec bouton pause), dans la section « Peur du dentiste ? ».


### 4.5 Décision V44 : concept C « Respire », enrichi

Choix du porteur du projet (12/10/2026) : **C**, avec « plus de motion design, plus de visuel et plus d'images ». La maquette [C-respire.html](maquettes/C-respire.html) devient une page d'accueil complète.

**Identité** (inchangée, contrastes calculés le 12/10/2026)

| Rôle | Couleur | Contraste |
|---|---|---|
| `bg` | Lait `#F5F3FB` | — |
| `bgAlt` | Lilas `#E6E0F5` | nuit 11,93:1 |
| `text` / fonds sombres | Nuit `#1E2340` | 13,94:1 sur le lait |
| `textMuted` | `#565A73` | 6,15:1 sur le lait |
| **`accent`** (actions) | **Prune `#6A3FB5`**, texte blanc 7,02:1 ; survol `#5A33A0` | prune sur lait 6,38:1 |
| Halos (décor seulement) | `#D9CCF4`, `#CFE3F2`, `#F6D9E6` | décoratif |

Polices : **Outfit** (titres) + **Atkinson Hyperlegible** (texte, conçue pour la lisibilité des personnes malvoyantes). Formes très arrondies (28–40 px), ombres douces, pilules.

**Sections de l'accueil**

| # | Section | Motion design | Photos |
|---|---|---|---|
| 1 | **Hero « Respirez. »** : titre, boutons, preuves | Lignes du titre qui montent derrière un masque ; **cercle qui respire** (8 s : 4 s inspiration, 4 s expiration) avec le ciel à l'intérieur ; ondes qui s'élargissent ; point-minuteur qui fait le tour ; « Inspirez… / Expirez… » en fondu ; deux cartes flottantes (prochain créneau, « une main levée ») ; halos qui dérivent | n° 1 (ciel) |
| 2 | **Bandeau défilant** : « On explique avant d'agir · On prend le temps · Une main levée suffit… » | Défilement continu, en pause avec le bouton global | — |
| 3 | **Trois engagements** (peur du dentiste) | Cartes qui apparaissent en cascade, se soulèvent au survol | — |
| 4 | **Le cabinet en images** : mosaïque de 4 formes (grand rectangle, arche, pilule, bande) | Photos qui se dévoilent (zoom avant → net), **parallaxe à vitesses différentes** en CSS natif (`animation-timeline: view()`) | n° 2, 3, 4, 5 |
| 5 | **Première visite, étape par étape** (section signature) | **Récit au défilement** : photo collante à gauche qui change en fondu à chaque étape, compteur « 2 / 5 », ligne de progression qui se remplit, pastille de l'étape active ; sur mobile, photo dans chaque étape | n° 4, 3, 5, 6, 7 |
| 6 | **Six soins** en cartes photo, urgences en carte nuit avec la garde | Zoom lent de la photo et flèche qui glisse au survol | n° 5, 6, 8, 9, 10 |
| 7 | **« Une minute pour respirer »** : exercice guidé sur fond de lavande | Lancé **par la personne** (6 respirations, bouton Arrêter, texte annoncé aux lecteurs d'écran) ; photo qui se dézoome au défilement | n° 11 |
| 8 | **Accès** : grande photo du Cinquantenaire, fiche d'adresse en verre dépoli | Dézoom au défilement | n° 12 |
| 9 | **FAQ** | Chevron qui pivote, réponse qui glisse | — |
| 10 | **Appel final** sur fond nuit | Halos prune et bleus qui dérivent | — |

**Règles de mouvement**
- Seulement `transform` et `opacity` (y compris le récit au défilement et la parallaxe) ; aucune animation de mise en page.
- **Bouton global « Mettre les animations en pause »** (et bouton « Pause » dans le hero) : toutes les boucles s'arrêtent (cercle, ondes, bandeau, halos) — WCAG 2.2.2.
- `prefers-reduced-motion` : tout est coupé, contenu affiché d'emblée, boutons de pause masqués.
- Sans JavaScript : tout le contenu est visible (les états cachés ne s'appliquent que sous `html.js`).
- LCP = titre du hero (texte) ; la photo du ciel n'est pas l'élément LCP. À mesurer avec Lighthouse en phase 7.
- Points de vigilance pour la mise en code : le cercle qui respire et le défilement du bandeau sont des **îlots client** légers ; la parallaxe reste en CSS pur (sans effet si le navigateur ne la prend pas en charge).

**Photos** : 13 photos Unsplash + 5 alternatives sur la [planche](maquettes/planche-photos.html). Dans la maquette, elles sont **affichées depuis Unsplash pour l'aperçu** ; rien n'est téléchargé avant validation (P24). Ensuite : WebP ≤ 150 Ko, auto-hébergées, `CREDITS.md`, `alt` en FR/NL/EN.

---

## 5. Ordre

```
D4-3, D4-4 ─► 1 (socle) ─► 2 (BE + modules) ─► 3 (contenu) ─┬─► 4 (design, D4-8) ─┐
                                                             └─► 5 (images) ───────┴─► 6 (SEO) ─► 7 ─► 8 ─► 9 ─► 10
```

Les maquettes sont prêtes : le choix du concept peut se faire **avant** la phase 1.

## 6. Définition de « terminé »

Identique aux autres démos : build, lint, `tsc` et tests verts ; Lighthouse mobile Perf ≥ 90 / A11y ≥ 95 / BP ≥ 95 / SEO 100 ; LCP ≤ 2,5 s ; CLS ≤ 0,1 ; 0 erreur axe ; navigation clavier complète (bande de la visite, FAQ, formulaire) ; 0 image manquante ; rendez-vous testé de bout en bout en simulation ; formats belges vérifiés ; trois langues complètes ; aucun mot interdit (§ 1.1) ; déployé en `noindex` avec bandeau démo.

## 7. Risques et parades

| Risque | Parade |
|---|---|
| Règles belges de publicité des soins de santé mal appliquées | Ton « information objective » ; ni avis, ni avant/après, ni promotion ; liste de mots interdits vérifiée par script ; **relecture juridique** (C2) et vérification du statut de la loi de 1958 |
| Données de santé collectées par le formulaire | Motif en liste fermée, aucun champ libre de santé, durée de conservation courte proposée ; à faire valider (C2) |
| Numéro belge fictif qui appartient à quelqu'un | Numéro trop court d'un chiffre, `tel:` désactivé en démo (D4-5) |
| Informations d'urgence fausses ou périmées | Sources officielles notées et datées ; formulations générales ; renvoi vers la garde et le 112 |
| Style « ligne claire » qui imite une œuvre protégée | Style seulement : aucun personnage, décor ni case existants ; dessins maison |
| Illustrations jugées enfantines | Trait précis, palette restreinte, pas de mascotte ni de dent qui sourit |
| Jaune illisible sur fond clair | Contour encre obligatoire, jamais de texte jaune (§ 4.2) |
| Néerlandais approximatif | Relecture par un locuteur natif ; libellés longs testés dans la mise en page |
| Généralisation (BE, nouveaux `theme.style`) qui casse les autres démos | Options rétrocompatibles ; journal de duplication ; build des autres démos relancé après report |

## 8. Sources consultées (12/10/2026)

- CJUE, arrêt *Vanderborght* (C-339/15), communiqué de presse : [curia.europa.eu](https://curia.europa.eu/jcms/upload/docs/application/pdf/2017-05/cp170045fr.pdf)
- SPF Santé publique, « La publicité par les professionnels des soins de santé » : [health.belgium.be](https://www.health.belgium.be/fr/la-publicite-par-les-professionnels-des-soins-de-sante) (page non lue directement : accès refusé ; contenu connu par le résultat de recherche)
- Résumé d'avocats (art. 127 § 2, témoignages, publicité comparative) : [cambieravocats.be](https://cambieravocats.be/pub-professionnels-sante/)
- Ville de Bruxelles, services de garde (garde dentaire 02 426 10 26) : [bruxelles.be](https://www.bruxelles.be/services-de-garde)
- Plage de numéros fictifs en Belgique : **aucune trouvée** sur le site de l'IBPT/BIPT (recherche non exhaustive)
