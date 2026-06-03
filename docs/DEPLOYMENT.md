# Deployment Guide

Recommended split: **Frontend on Vercel**, **Backend + PostgreSQL on Render**.
(Railway works too — see the note at the bottom.)

---

## 1. Backend + Database on Render

### Option A — Blueprint (one click)
The repo ships with `server/render.yaml`.
1. Push the repo to GitHub.
2. In Render → **New → Blueprint**, point it at your repo and pick `server/render.yaml`.
3. Render provisions a free PostgreSQL DB and the web service, wiring `DATABASE_URL` automatically.
4. Fill in the `sync: false` secrets in the dashboard: `CLIENT_URL`, `OPENWEATHER_API_KEY`,
   `GOOGLE_MAPS_API_KEY`, `EXCHANGE_RATE_API_KEY`, `OPENAI_API_KEY`.

### Option B — Manual
1. **New → PostgreSQL** → copy the *Internal Connection String*.
2. **New → Web Service** → root directory `server`.
   - Build: `npm install && npx prisma generate && npm run build`
   - Start: `npx prisma migrate deploy && npm start`
   - Health check path: `/api/health`
3. Add env vars from `server/.env.example` (set `NODE_ENV=production`, `DATABASE_URL`, JWT secrets, API keys, and `CLIENT_URL` = your Vercel URL).
4. (First deploy) open a Render Shell and run `npm run seed` to load demo data.

Your API will be live at `https://<your-service>.onrender.com/api`.

---

## 2. Frontend on Vercel

1. **Add New Project** → import the repo.
2. Set **Root Directory** to `client`. Vercel auto-detects Vite (`vercel.json` is included for SPA rewrites).
3. Environment variables:
   - `VITE_API_URL = https://<your-render-service>.onrender.com/api`
   - `VITE_GOOGLE_MAPS_API_KEY = <browser-restricted key>`
4. Deploy. Then set `CLIENT_URL` on Render to the resulting Vercel URL and redeploy the backend
   so CORS allows the frontend origin.

---

## 3. Post-deploy checklist
- [ ] `GET /api/health` returns success
- [ ] Swagger reachable at `/api/docs`
- [ ] Register/login works end-to-end from the deployed frontend
- [ ] `CLIENT_URL` on the backend matches the Vercel domain (CORS)
- [ ] Google Maps key is HTTP-referrer restricted to your Vercel domain
- [ ] Server API keys are key-restricted to the Maps/Places + Geocoding APIs

---

## Railway alternative (backend)
1. New Project → Deploy from GitHub → root `server`.
2. Add a PostgreSQL plugin; Railway injects `DATABASE_URL`.
3. Set the same env vars; build/start commands match Render's.
4. Expose the service and use its public URL as `VITE_API_URL`.

---

## Notes on free tiers
- Render free web services sleep after inactivity; the first request may be slow to wake.
- Run migrations with `prisma migrate deploy` in production (never `migrate dev`).
