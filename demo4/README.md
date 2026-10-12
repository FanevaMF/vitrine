# demo4 — « Émail », cabinet dentaire à Etterbeek (Bruxelles, Belgique)

Site vitrine **fictif**, en **français, néerlandais et anglais**, concept C « Respire » (V44). Plan : [PLAN_DEMO4.md](PLAN_DEMO4.md) · journal : [JOURNAL_DUPLICATION.md](JOURNAL_DUPLICATION.md) · architecture multilingue reprise de `demo3` : [../demo3/ARCHITECTURE_I18N.md](../demo3/ARCHITECTURE_I18N.md).

```bash
npm install
npm run dev        # http://localhost:3000 → redirige vers /fr, /nl ou /en selon le navigateur
npm run typecheck && npm run lint && npm run seo && npm run build
```

- Données neutres (cabinet, thème, horaires, soins, photos) : `site.config.ts` · Texte : `i18n/content/{fr,nl,en}.ts` · Adresses traduites : `i18n/routes.ts`.
- Rendez-vous : règles d'ouverture `booking` (site.config.ts) → `lib/booking.ts` → formulaire, API `/api/appointment` (simulation), horaires affichés et JSON-LD.
- Variables d'environnement : `.env.example` (`FORM_SECRET` obligatoire en production pour le jeton du formulaire).
- Démo : `noindex` (meta + `X-Robots-Tag`), bandeau « démonstration », numéro du cabinet volontairement incomplet. Le numéro de la **garde dentaire bruxelloise** (02 426 10 26) est réel : à revérifier avant mise en ligne.
- Ton « information objective » (règles belges de publicité des soins de santé) : aucun avis, aucun avant/après, aucune promotion. Voir PLAN § 1.2.
- Photos : 13 photos Unsplash, crédits dans `public/images/CREDITS.md`.
