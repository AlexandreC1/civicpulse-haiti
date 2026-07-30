# Deploying CivicPulse Haiti to Vercel

## 1. Provision a Postgres database

Pick one (free tiers all work):
- **Neon** (recommended): https://neon.tech → create project → copy connection string
- **Vercel Postgres**: from your Vercel dashboard → Storage → Create
- **Supabase**: https://supabase.com → project → Settings → Database → URI

You'll need the full `postgresql://...?sslmode=require` URL.

## 2. Generate auth secret

```bash
npx auth secret
```
Copy the value it prints.

## 3. (Optional) Google OAuth credentials

Only needed if you want to log into the admin panel.
- https://console.cloud.google.com/apis/credentials → Create OAuth client (Web)
- Authorized redirect URI: `https://YOUR-DOMAIN.vercel.app/api/auth/callback/google`
- Save the Client ID + Secret

## 4. Deploy

### Option A — Vercel dashboard (easiest)
1. Go to https://vercel.com/new
2. Import `AlexandreC1/civicpulse-haiti`
3. Add env vars in the import screen:
   - `DATABASE_URL` — from step 1
   - `AUTH_SECRET` — from step 2
   - `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` — from step 3 (or skip)
   - `NEXT_PUBLIC_APP_URL` — leave blank, set after first deploy to your `https://...vercel.app` URL, then redeploy
4. Click Deploy

### Option B — Vercel CLI
```bash
npm i -g vercel
cd civicpulse-haiti
vercel
# follow prompts, then:
vercel env add DATABASE_URL
vercel env add AUTH_SECRET
vercel --prod
```

## 5. Run migrations + seed (one-time)

After the database is reachable:

```bash
# locally, with .env populated with the prod DATABASE_URL
npx prisma migrate deploy
npx prisma db seed
```

Or use Vercel's "Run command" / a one-off script.

## 6. Open it on Android

1. Visit `https://YOUR-DOMAIN.vercel.app` in Chrome on your phone
2. Tap the **⋮ menu → Add to Home screen** (or Chrome will prompt automatically)
3. Launches like a real app — fullscreen, app icon on the home screen

## Notes

- The service worker (`public/sw.js`) only registers in production builds
- PWA icons live in `public/icons/` — replace them with your own brand icons before launch
- The build command in `vercel.json` runs `prisma generate` before `next build`
