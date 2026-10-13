# vitrine

Service de création de sites vitrines pour professionnels en Europe. Ce dépôt contient **une seule application Next.js** :

- le **site de l'offre** (`/`) avec son **catalogue** de démos (`/exemples`) ;
- les **sites de démonstration**, chacun sous `/demo/<slug>` avec son propre layout racine, ses polices et son CSS.

| Démo | Adresse | Métier · pays | Langues |
|---|---|---|---|
| Martin Plomberie | `/demo/plombier-lyon` | plombier · Lyon (FR) | fr |
| Le Havre | `/demo/restaurant-marseille` | restaurant gastronomique · Marseille (FR) | fr |
| Atelier Molasse | `/demo/paysagiste-lausanne/fr` | paysagiste · Lausanne (CH) | fr, en, de |
| Émail | `/demo/dentiste-bruxelles/fr` | cabinet dentaire · Bruxelles (BE) | fr, nl, en |

Les entreprises des démos sont **fictives** ; les démos sont en `noindex`. Le site de l'offre aussi, tant que sa mise en ligne n'est pas validée.

## Commandes

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run lint
npm run typecheck
npm run seo          # contrôle SEO de toutes les pages générées (après build)
npm run parity       # parité avec les anciennes démos demo1…demo4 (après leur build)
npm run check:assets # images, icônes, CSS et liens internes de toutes les pages (serveur lancé)
npm run captures     # captures du catalogue (serveur lancé : npm run start)
```

Variables d'environnement : voir `.env.example` (`NEXT_PUBLIC_SITE_URL`, `FORM_SECRET` obligatoire en production).

## Organisation

- `app/(agence)/` : pages du site de l'offre · `app/(<slug>)/demo/<slug>/` : pages d'une démo
- `sites/registry.ts` : registre des sites · `sites/<slug>/` : code, contenu et thème d'un site · `sites/agence/` : site de l'offre et catalogue
- `core/` : code commun sans contenu · `public/demo/<slug>/` : images d'une démo
- `docs/refonte/` : plan et journal de la refonte · `CLAUDE.md`, `decision.md`, `CAHIER_DES_CHARGES.md`, `REGLES_DE_DESIGN.md` : règles du projet

## Ajouter une démo (en attendant le script `new-site`)

1. Copier `sites/<modèle>/` vers `sites/<nouveau-slug>/` et `app/(<modèle>)/` vers `app/(<nouveau-slug>)/demo/<nouveau-slug>/` ; renommer le slug dans `base.ts` et dans les imports `@/sites/<modèle>/`.
2. Ajouter l'entrée dans `sites/registry.ts` (statut `draft` tant qu'elle n'est pas prête) et la fiche dans `sites/agence/catalogue.ts`.
3. Mettre les images dans `public/demo/<nouveau-slug>/images/` avec leur `CREDITS.md`.
4. Changer la config, le contenu, le thème et les polices ; ne jamais modifier `core/` pour un seul site.
5. `npm run build`, `npm run seo`, `npm run captures`.
