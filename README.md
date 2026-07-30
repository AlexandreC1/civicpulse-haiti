# CivicPulse Haiti

A multilingual civic accountability platform for tracking Haitian election candidates, parties, campaign pledges, and progress over time. The public experience supports Kreyol Ayisyen, French, and English; editors get an authenticated administration workspace and every pledge status change keeps an evidence-backed audit trail.

## Product capabilities

- Public election dashboard, candidate and party profiles, pledge explorer, comparison view, charts, search filters, sharing, and CSV/JSON export
- Full admin CRUD for candidates, parties, elections, pledges, user roles, and pledge-status evidence
- Haitian Creole, French, and English localization with localized database content and metadata
- PostgreSQL + Prisma 7, Auth.js Google OAuth, REST API, responsive PWA shell, loading and error states
- Production security headers, service worker, manifest, generated icons, and Vercel configuration

## Local setup

```bash
npm install
docker compose up -d
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open `http://localhost:3000`. The default locale is Haitian Creole.

Copy `.env.example` to `.env` and set:

- `DATABASE_URL` - PostgreSQL connection string
- `AUTH_SECRET` - generate with `npx auth secret`
- `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` - Google OAuth credentials
- `NEXT_PUBLIC_APP_URL` - canonical application URL

The seed creates realistic demo categories, parties, candidates, elections, pledges, and an admin user. Promote the Google account you use for administration to `ADMIN` in the `users` table after its first sign-in.

## Verification

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## Deployment

See [DEPLOY.md](./DEPLOY.md). Apply migrations with `npx prisma migrate deploy`, seed once with `npx prisma db seed`, and then deploy. Installing the Vercel CLI with `npm i -g vercel` unlocks `vercel env pull`, deployment, and log inspection.

## API

- `GET /api/v1/stats`
- `GET /api/v1/candidates`
- `GET /api/v1/pledges`
- `GET /api/v1/export?format=csv|json`

## License

No license has been specified.
