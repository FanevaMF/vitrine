# demo3 — « Atelier Molasse », paysagiste à Lausanne (Suisse)

Site vitrine **fictif**, en **français, anglais et allemand**. Démonstration de l'offre : voir [PLAN_DEMO3.md](PLAN_DEMO3.md) (plan), [ARCHITECTURE_I18N.md](ARCHITECTURE_I18N.md) (multilingue) et [JOURNAL_DUPLICATION.md](JOURNAL_DUPLICATION.md).

```bash
npm install
npm run dev        # http://localhost:3000 → redirige vers /fr, /en ou /de selon le navigateur
npm run typecheck && npm run lint && npm run build
```

- Données neutres : `site.config.ts` · Texte : `i18n/content/{fr,en,de}.ts` · Adresses : `i18n/routes.ts`.
- Variable d'environnement : voir `.env.example` (`FORM_SECRET` obligatoire en production pour le jeton du formulaire).
- Démo : `noindex`, bandeau « démonstration », numéro de téléphone volontairement incomplet.
