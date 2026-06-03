# 🧭 TripBuddy AI

An AI-powered, full-stack trip planner. Enter a source, destination, dates and budget, and TripBuddy
generates a complete day-by-day itinerary alongside live weather, place recommendations, interactive
maps, and currency conversion.

Built as a portfolio-grade project with a clean MVC backend, typed React frontend, and Docker support.

---

## ✨ Features

- **Auth** — register, login, forgot/reset password, JWT access + refresh tokens, protected & admin routes
- **Trip planning** — source/destination, dates, budget, travelers, AI itinerary generation
- **Weather** — current conditions + multi-day forecast (OpenWeather)
- **Places** — attractions, hotels, restaurants, activities (Google Places)
- **Maps** — interactive map embed (Google Maps)
- **Currency** — conversion & rates (ExchangeRate API)
- **Dashboard** — saved/previous trips, profile management, bookmarks
- **Reviews & ratings** — rate destinations and hotels
- **Admin panel** — manage users, destinations, analytics dashboard
- **DX** — Swagger docs, centralized error handling, request validation (Zod), logging (Winston), rate limiting

---

## 🧱 Tech Stack

| Layer     | Technology |
|-----------|------------|
| Frontend  | React 18, TypeScript, Vite, Tailwind CSS, React Router, Redux Toolkit, Axios |
| Backend   | Node.js, Express, TypeScript, MVC architecture |
| Database  | PostgreSQL + Prisma ORM |
| Auth      | JWT (access + refresh), bcrypt |
| External  | OpenWeather, Google Maps/Places, ExchangeRate, OpenAI (optional) |
| Tooling   | Swagger, Winston, Zod, Docker / docker-compose |

---

## 📁 Project Structure

```
tripbuddy-ai/
├── client/                 # React + TS + Tailwind (Vite)
│   ├── src/
│   │   ├── api/            # axios instance + endpoint wrappers
│   │   ├── components/     # ui/, layout/, feature components
│   │   ├── hooks/          # typed redux hooks
│   │   ├── pages/          # route pages
│   │   ├── routes/         # ProtectedRoute, AdminRoute
│   │   ├── store/          # Redux Toolkit (authSlice)
│   │   └── types/          # shared TS types
│   ├── Dockerfile + nginx.conf
│   └── vercel.json
├── server/                 # Express + TS API (MVC)
│   ├── prisma/             # schema.prisma + seed.ts
│   ├── src/
│   │   ├── config/         # env, prisma, logger, swagger
│   │   ├── controllers/    # thin HTTP layer
│   │   ├── services/       # business logic + external APIs
│   │   ├── routes/         # express routers
│   │   ├── middleware/     # auth, validate, errorHandler, rateLimiter
│   │   ├── validators/     # Zod schemas
│   │   ├── utils/          # ApiError, jwt, asyncHandler, response
│   │   ├── app.ts          # express app factory
│   │   └── server.ts       # bootstrap
│   ├── Dockerfile
│   └── render.yaml
├── docs/                   # API.md, DEPLOYMENT.md
├── docker-compose.yml
└── README.md
```

---

## 🚀 Quick Start (local, without Docker)

### Prerequisites
- Node.js 20+
- PostgreSQL 14+ (or use the Docker DB: `docker compose up db -d`)

### 1. Backend
```bash
cd server
cp .env.example .env          # then fill in DATABASE_URL + API keys
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed                  # loads sample data + demo users
npm run dev                   # http://localhost:5000  (docs: /api/docs)
```

### 2. Frontend
```bash
cd client
cp .env.example .env          # set VITE_API_URL + VITE_GOOGLE_MAPS_API_KEY
npm install
npm run dev                   # http://localhost:5173
```

### Demo accounts (after seeding)
| Role  | Email                | Password     |
|-------|----------------------|--------------|
| Admin | admin@tripbuddy.ai   | Password123  |
| User  | demo@tripbuddy.ai    | Password123  |

---

## 🐳 Run everything with Docker

```bash
# create server/.env first (see .env.example)
docker compose up --build
# client → http://localhost:5173
# api    → http://localhost:5000/api
# db     → localhost:5432
```

---

## 🔑 Environment Variables

See `server/.env.example` and `client/.env.example`. You will need free API keys from:
- [OpenWeather](https://openweathermap.org/api)
- [Google Cloud — Maps & Places](https://console.cloud.google.com/)
- [ExchangeRate-API](https://www.exchangerate-api.com/)
- [OpenAI](https://platform.openai.com/) *(optional — a deterministic fallback itinerary is used if absent)*

> The app runs without the external keys; those features simply return a graceful error / fallback.

---

## 📚 API Documentation

- Interactive Swagger UI: `http://localhost:5000/api/docs`
- Written reference: [`docs/API.md`](docs/API.md)

## ☁️ Deployment

Frontend → Vercel, Backend + DB → Render. Full walkthrough in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

---

## 🧪 Sample Data

`npm run seed` (in `server/`) creates 2 users, 2 destinations, a hotel, activities, a trip with an
itinerary, a review and a bookmark — enough to exercise every screen.

---

## 📄 License

MIT — free to use for learning and portfolio purposes.
