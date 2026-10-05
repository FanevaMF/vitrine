# demo2 — « Le Havre », restaurant gastronomique à Marseille

Site vitrine de démonstration (établissement **fictif**, données fictives). Next.js (App Router), TypeScript strict, Tailwind v4, zod. Socle copié depuis `../demo1` (phase 1).

- Plan : [PLAN_DEMO2.md](PLAN_DEMO2.md)
- Journal de duplication : [JOURNAL_DUPLICATION.md](JOURNAL_DUPLICATION.md)

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
npm run typecheck
```

Tout le contenu (textes, menus, prix, horaires, couleurs, SEO) vit dans `site.config.ts` :

- `pages.home.sections` : sections de l'accueil, dans l'ordre (en retirer une la masque) ;
- `menus`, `allergenLabels`, `menuNotes` : la carte (14 allergènes réglementaires) ;
- `booking` : services, créneaux, jours d'ouverture, congés — sert aux horaires affichés, au formulaire, à l'API et au JSON-LD ;
- `settings.formMode` : `"simulation"` (démo, rien n'est transmis) ou `"email"` (envoi réel, pas encore branché).

Réservation : `components/features/ReservationForm.tsx` → `POST /api/reservation` (jeton `/api/form-token`, honeypot, délai minimal, limite de débit, corps ≤ 20 Ko). Variable `FORM_SECRET` obligatoire en production (voir `.env.example`).
