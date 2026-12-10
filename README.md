# Library API

A simple library management API built with Node.js and Express 5. This is the **reading** repo for Backend 1 — commented reference code you open per lesson branch (not the café write-along).

## Lesson branches

| Branch | Meaning |
|---|---|
| `lesson-1` | End of lesson 1 |
| `lesson-2` | End of lesson 2 (Express + books CRUD + opening-hours + loans homework facit) |
| `lesson-3` | End of lesson 3 (this tip: route files + params/query + Zod middleware + nested reviews) |

```bash
git fetch
git switch lesson-3
```

## Starting the server

1. Copy `.env.example` to `.env` and adjust values if you want.
2. Install and run:

```bash
npm install
npm run dev
```

`npm run dev` starts with `--watch` and loads `.env` via Node’s `--env-file`.

## Code map (lesson 3)

- `src/index.js` — process entry; creates the app and `listen`s
- `src/app.js` — Express app: middleware, health, mounts route files
- `src/config/env.js` — required env vars → `env` object
- `src/middlewares/logger.js` — request logger middleware
- `src/middlewares/validate.js` — reusable `validateBody` / `validateQuery` (Zod `safeParse`)
- `src/schemas/` — Zod schemas for books, loans, reviews
- `src/data/books.js` — in-memory books store (café: menu)
- `src/data/loans.js` — in-memory loans store (café: orders / L2 homework)
- `src/data/reviews.js` — in-memory reviews store (café: reviewStore / L3 homework)
- `src/routes/openingHours.js` — opening-hours router (activation-B parallel)
- `src/routes/books.js` — books CRUD + query filters + Zod
- `src/routes/loans.js` — loans `GET`/`POST` with Zod
- `src/routes/reviews.js` — nested reviews under `/api/v1/books/:bookId/reviews` (`mergeParams`)

Resources stay under `/api/v1` (reading convention); only `/health` is unprefixed. Inline comments explain the “why”, not only the “what”.
