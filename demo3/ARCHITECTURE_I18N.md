# Architecture multilingue (FR · EN · DE) — demo3

Suisse = trois langues d'usage. Le site est servi en **français (par défaut), anglais et allemand**, chaque langue ayant ses propres adresses, son propre contenu et ses propres formats. Tout est piloté par des fichiers de données : **ajouter une langue ne demande aucun changement dans les composants**.

## Principes

| # | Principe | Pourquoi |
|---|---|---|
| 1 | **Une langue = un préfixe d'adresse** : `/fr`, `/en`, `/de` | Une URL par langue = indexable, partageable, `hreflang` possible. Pas de cookie ni de détection cachée |
| 2 | **Adresses traduites** : `/fr/prestations`, `/en/services`, `/de/leistungen` | Le mot-clé du métier est dans l'adresse, dans la langue de la recherche (SEO) |
| 3 | **Données neutres ≠ texte** : `site.config.ts` (nom, adresse, couleurs, prestations…) et `i18n/content/<langue>.ts` (tout le texte) | Un texte n'est écrit que dans un fichier de langue ; une donnée n'est écrite qu'une fois |
| 4 | **Le type du français fait loi** : `Content = typeof fr` ; `en.ts` et `de.ts` sont typés `Content` | Une clé manquante ou en trop dans une traduction **fait échouer la compilation** |
| 5 | **Les composants ne connaissent pas les langues** : ils reçoivent du texte et des liens déjà prêts | Les composants de `demo1`/`demo2` restent réutilisables |
| 6 | **Jamais d'adresse écrite à la main** : tout lien passe par `routePath(lang, clé, …)` | Changer un slug = une ligne dans `i18n/routes.ts` |

## Arborescence

```
demo3/
  proxy.ts                    « / » → /fr, /en ou /de (Accept-Language) ; toute adresse sans langue → /fr/…
  next.config.ts              réécritures + redirections générées depuis i18n/routes.ts
  site.config.ts              données NEUTRES (entreprise, pays, thème, prestations, communes)
  i18n/
    config.ts                 langues, langue par défaut, balises Intl/hreflang, matchLocale()
    routes.ts                 pages + slug par langue ; routePath(), pathsInAllLocales(), réécritures
    dictionary.ts             getLocale() (segment [lang]) et getContent() (chargement à la demande)
    content/fr.ts en.ts de.ts tout le texte ; fr.ts définit le type
  lib/
    format.ts                 CHF « CHF 1'200.– », téléphone +41, NPA 4 chiffres, dates (par pays et par langue)
    seo.ts                    metadata, hreflang, JSON-LD (une langue à la fois)
    languageSwitch.ts         table (sections + slugs des éléments) pour le sélecteur de langue
  app/
    [lang]/layout.tsx         layout racine : <html lang>, en-tête, pied de page (par langue)
    [lang]/page.tsx, services/, contact/, legal/, privacy/, not-found.tsx, [...rest]/
    [lang]/opengraph-image.tsx   image de partage par langue
    sitemap.ts robots.ts icon.tsx   hors [lang] (une seule version)
```

## Pages et adresses (3 langues)

| Clé (dossier) | FR | EN | DE |
|---|---|---|---|
| `services` | `/fr/prestations` | `/en/services` | `/de/leistungen` |
| `projects` | `/fr/realisations` | `/en/projects` | `/de/referenzen` |
| `seasons` | `/fr/calendrier-du-jardin` | `/en/garden-calendar` | `/de/gartenkalender` |
| `area` | `/fr/zone-intervention` | `/en/service-area` | `/de/einsatzgebiet` |
| `about` | `/fr/atelier` | `/en/studio` | `/de/atelier` |
| `quote` | `/fr/devis` | `/en/quote` | `/de/offerte` |
| `contact` | `/fr/contact` | `/en/contact` | `/de/kontakt` |
| `legal` | `/fr/impressum` | `/en/legal-notice` | `/de/impressum` |
| `privacy` | `/fr/protection-des-donnees` | `/en/privacy` | `/de/datenschutz` |

Pages à éléments (slug traduit dans le contenu) : `services/[slug]` (6) et `projects/[slug]` (4).

## Comment une adresse traduite fonctionne

1. Le dossier s'appelle `app/[lang]/services/` (nom **interne** = clé de page, identique pour tous).
2. `i18n/routes.ts` donne le slug public : `services → { fr: "prestations", en: "services", de: "leistungen" }`.
3. `next.config.ts` **réécrit** `/de/leistungen/…` vers `/de/services/…` (invisible pour le visiteur) et **redirige** `/de/services` vers `/de/leistungen` (pas de doublon indexable).
4. Les pages à éléments (une page par prestation) ont un slug **par langue** dans le contenu (`services.items.drystone.slug` : `pierre-seche`, `dry-stone-walls`, `trockenmauern`) ; `generateStaticParams` produit toutes les combinaisons langue × élément (18 pages).

## SEO multilingue

- `buildMetadata()` écrit pour chaque page : `canonical` (sa propre langue), `hreflang` pour **chaque** langue (`fr-CH`, `en-CH`, `de-CH`) et `x-default` (français), `og:locale` et `og:locale:alternate`.
- `sitemap.xml` : une entrée par page et par langue, avec ses équivalents (`alternates`).
- JSON-LD : `inLanguage`, `knowsLanguage`, nom de la page dans la langue ; le numéro fictif n'est jamais publié.
- Le contenu **n'est pas traduit automatiquement à l'exécution** : les trois versions sont écrites et relues (les traductions EN et DE actuelles sont des bases à faire relire par un locuteur natif).

## Sélecteur de langue

Composant client (`LanguageSwitcher`) : des **liens** (`<a hreflang lang aria-current>`), sans cookie. Placé dans le layout, qui ignore la page affichée : il retrouve la page équivalente avec `usePathname()` et la table de `lib/languageSwitch.ts` (section + slug de l'élément). Page inconnue (404) → accueil de la langue.

## Ajouter ou modifier

| Je veux… | Je modifie |
|---|---|
| Une 4ᵉ langue (ex. italien pour le Tessin) | `i18n/config.ts`, `i18n/routes.ts` (un slug par page), `i18n/content/it.ts` (typé `Content`), `loaders` de `dictionary.ts` |
| Une nouvelle page | un dossier `app/[lang]/<clé>/`, la clé dans `routeKeys` + `slugs`, ses textes dans les 3 fichiers de contenu, `navigationKeys` ou `footerColumns` dans `site.config.ts`, le sitemap |
| Renommer une adresse | `slugs` dans `i18n/routes.ts` (réécritures, redirections, hreflang et sélecteur suivent) |
| Changer un texte | le fichier de la langue concernée (jamais un composant) |

## Limites connues

- `next/root-params` ne fonctionne pas dans les Route Handlers ni les composants client : l'API de formulaire recevra la langue dans le corps de la requête.
- `next.config.ts` ne résout pas l'alias `@/` : `i18n/routes.ts` n'importe que des chemins relatifs.
- Les adresses internes (`/fr/services`…) redirigent en 308 vers l'adresse publique.
- Traductions EN/DE : non relues par un natif.
