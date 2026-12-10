# Library API

A simple library management API built with Node.js and Express 5. This is the **reading** repo for Backend 1 — commented reference code you open per lesson branch (not the café write-along).

## Lesson branches

| Branch | Meaning |
|---|---|
| `lesson-1` | End of lesson 1 |
| `lesson-2` | End of lesson 2 (Express + books CRUD + opening-hours + loans homework facit) |
| `lesson-3` | End of lesson 3 (route files + params/query + Zod middleware + nested reviews) |
| `lesson-4` | End of lesson 4 along (native MongoDB driver: connect + books get/create) |

```bash
git fetch
git switch lesson-4
```

## Starting the server

1. Copy `.env.example` to `.env` and adjust values if you want.
2. Make sure a local MongoDB is running (`MONGODB_URI` / `MONGODB_DB` in `.env`).
3. Install and run:

```bash
npm install
npm run dev
```

`npm run dev` starts with `--watch` and loads `.env` via Node’s `--env-file`.

## Code map (lesson 4)

- `src/index.js` — `await connectDb()` then `listen`
- `src/db/connect.js` — shared `MongoClient`, `connectDb`, `getDb` (café parallel)
- `src/config/env.js` — includes `MONGODB_URI` + `MONGODB_DB`
- `src/app.js` — Express app: middleware, health, mounts route files
- `src/middlewares/logger.js` — request logger middleware
- `src/middlewares/validate.js` — reusable `validateBody` / `validateQuery` (Zod)
- `src/schemas/` — Zod schemas for books, loans, reviews
- `src/data/books.js` — Mongo list/get/create; update/delete still memory (homework)
- `src/data/loans.js` — in-memory loans (homework → Mongo)
- `src/data/reviews.js` — in-memory reviews (homework → Mongo)
- `src/routes/openingHours.js` — opening-hours router
- `src/routes/books.js` — books CRUD + query filters + Zod (`await` on get/create)
- `src/routes/loans.js` — loans `GET`/`POST` with Zod
- `src/routes/reviews.js` — nested reviews under `/api/v1/books/:bookId/reviews`

Resources stay under `/api/v1` (reading convention); only `/health` is unprefixed. Inline comments explain the “why”, not only the “what”.

**Compass tip:** after `POST /api/v1/books`, look under database `library`, collection `books`.
