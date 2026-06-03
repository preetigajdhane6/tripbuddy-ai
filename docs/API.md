# TripBuddy AI — API Reference

Base URL: `http://localhost:5000/api`
All protected routes require `Authorization: Bearer <accessToken>`.
Responses share the envelope: `{ "success": boolean, "message": string, "data": <payload> }`.

Interactive docs: **`/api/docs`** (Swagger UI).

---

## Auth — `/auth`
| Method | Endpoint            | Body                              | Auth |
|--------|---------------------|-----------------------------------|------|
| POST   | `/register`         | `{ name, email, password }`       | —    |
| POST   | `/login`            | `{ email, password }`             | —    |
| POST   | `/refresh`          | `{ refreshToken }`                | —    |
| POST   | `/forgot-password`  | `{ email }`                       | —    |
| POST   | `/reset-password`   | `{ token, password }`             | —    |

`register` / `login` return `{ user, accessToken, refreshToken }`.

## Trips — `/trips` (auth required)
| Method | Endpoint     | Notes |
|--------|--------------|-------|
| GET    | `/`          | List current user's trips |
| POST   | `/`          | Create trip. Body: `{ source, destination, startDate, endDate, travelers, budget, generateItinerary }` |
| GET    | `/:id`       | Get a single trip |
| PATCH  | `/:id`       | Update `{ title?, status?, travelers?, budget? }` |
| DELETE | `/:id`       | Delete a trip |

`budget` ∈ `LOW | MEDIUM | HIGH | LUXURY`. Dates are ISO 8601.

## Travel — `/travel`
| Method | Endpoint                       | Query        |
|--------|--------------------------------|--------------|
| GET    | `/weather/current`             | `city`       |
| GET    | `/weather/forecast`            | `city`       |
| GET    | `/places/attractions`          | `city`       |
| GET    | `/places/hotels`               | `city`       |
| GET    | `/places/restaurants`          | `city`       |
| GET    | `/places/activities`           | `city`       |
| GET    | `/places/geocode`              | `city`       |
| GET    | `/currency/convert`            | `from,to,amount` |
| GET    | `/currency/rates`              | `base`       |

## Users — `/users` (auth required)
| Method | Endpoint                     | Notes |
|--------|------------------------------|-------|
| GET    | `/me`                        | Current profile |
| PATCH  | `/me`                        | `{ name?, password?, avatarUrl? }` |
| GET    | `/bookmarks`                 | List bookmarks |
| POST   | `/bookmarks/:destinationId`  | Add bookmark |
| DELETE | `/bookmarks/:destinationId`  | Remove bookmark |

## Reviews — `/reviews`
| Method | Endpoint                          | Auth | Notes |
|--------|-----------------------------------|------|-------|
| GET    | `/destination/:destinationId`     | —    | List reviews for a destination |
| GET    | `/hotel/:hotelId`                 | —    | List reviews for a hotel |
| POST   | `/`                               | ✅   | `{ rating(1-5), comment?, destinationId? | hotelId? }` |
| DELETE | `/:id`                            | ✅   | Delete own review |

## Admin — `/admin` (ADMIN role required)
| Method | Endpoint                  | Notes |
|--------|---------------------------|-------|
| GET    | `/users`                  | List all users |
| PATCH  | `/users/:id/role`         | `{ role: "USER" | "ADMIN" }` |
| DELETE | `/users/:id`              | Delete a user |
| POST   | `/destinations`           | Create a destination |
| DELETE | `/destinations/:id`       | Delete a destination |
| GET    | `/analytics`              | Totals + trips-by-status |

## Health
`GET /health` → `{ success: true, message: "TripBuddy API is healthy" }`

---

### Example: create a trip
```bash
curl -X POST http://localhost:5000/api/trips \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "source": "London",
    "destination": "Paris",
    "startDate": "2026-07-10T00:00:00.000Z",
    "endDate": "2026-07-14T00:00:00.000Z",
    "travelers": 2,
    "budget": "MEDIUM",
    "generateItinerary": true
  }'
```
