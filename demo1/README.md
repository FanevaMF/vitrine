# Martin Plomberie — demo1

Site vitrine de démonstration (plombier à Lyon, données fictives). Next.js (App Router), TypeScript strict, Tailwind v4, zod.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production (toutes les pages sont statiques sauf /api/devis)
npm run start      # sert le build
npm run lint
npm run typecheck
```

## Modifier le contenu

Tout se passe dans `site.config.ts` (textes, prix, coordonnées, SEO, couleurs) : aucun texte en dur dans les composants.

- `settings` : pays (`FR`/`CH`/`BE`), locale, devise, `isDemo` (bandeau démo), `indexable` (`false` = noindex + `robots.txt` en `Disallow: /` ; passer à `true` pour un site client).
- `theme.colors` : jeu de rôles (`brand`, `accent`, `accentHover`, `accentOnDark`, `accentSoft`, `bg`, `surface`, `bgAlt`, `text`, `textMuted`, `border`, `danger`…) injecté en variables CSS (`--brand`, `--accent-on-dark`…) par `app/layout.tsx` ; classes Tailwind `bg-brand`, `bg-accent`, `bg-alt`, `text-muted`, `border-line`… (voir `@theme` dans `app/globals.css`). Contrastes AA calculés, résultats en commentaire dans `site.config.ts`.
- `theme.fonts` : les polices sont chargées dans `lib/fonts.ts` (next/font impose des appels statiques) ; si le nom change, adapter ce fichier.
- `uiLabels` : libellés d'interface (aria, erreurs de formulaire...).
- Images : `public/images/` (voir `imageChecklist`). Si un fichier manque, un visuel de repli SVG (dégradé + motif) s'affiche à la place (`lib/images.ts`, `components/ui/MediaFrame.tsx`) : jamais d'image cassée.

## Design et animations

- `app/globals.css` : jetons de mouvement (`--ease-out`, `--dur-fast/base/slow`, `--stagger`), échelle typographique fluide, `prefers-reduced-motion` global.
- `components/ui/Reveal.tsx` et `CountUp.tsx` : IntersectionObserver, une seule fois. Le contenu est visible sans JS : l'état caché n'existe en CSS que sous `@media (scripting: enabled)` et sans reduced-motion.
- Icônes : `lucide-react`, mapping typé dans `lib/icons.ts` (champ `icon` des services et engagements).
- Seulement `transform` / `opacity` pour les animations (exceptions : hauteur de l'en-tête dans un conteneur de taille fixe, ouverture de la FAQ).

## Structure

`app/` routes (SSG) · `components/{ui,layout,sections,features}` · `lib/{seo,validation,format,utils,fonts}.ts`.

## Formulaire de devis

`components/features/QuoteForm.tsx` → `POST /api/devis` (validation zod serveur, honeypot, délai minimal, limite de débit en mémoire). L'envoi d'e-mail n'est pas encore branché (voir `.env.example`).

## Dupliquer pour un nouveau site

Copier le dossier, remplacer `site.config.ts` et les images, ajuster `lib/fonts.ts` si les polices changent.
