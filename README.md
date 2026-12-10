# Library API

A simple library management API built with Node.js and Express 5. This is the **reading** repo for Backend 1 — commented reference code you open per lesson branch (not the café write-along).

## Lesson branches

| Branch | Meaning |
|---|---|
| `lesson-1` | End of lesson 1 |
| `lesson-2` | End of lesson 2 (this tip: Express + books CRUD + opening-hours + loans homework facit) |
| `lesson-3` | End of lesson 3 (built on top of `lesson-2`) |

```bash
git fetch
git switch lesson-2
```

## Starting the server

1. Copy `.env.example` to `.env` and adjust values if you want.
2. Install and run:

```bash
npm install
npm run dev
```

`npm run dev` starts with `--watch` and loads `.env` via Node’s `--env-file`.

## Code map (lesson 2)

- `src/index.js` — process entry; creates the app and `listen`s
- `src/app.js` — Express app: middleware, health, opening-hours, books CRUD, mounts loans
- `src/config/env.js` — required env vars → `env` object
- `src/middlewares/logger.js` — request logger middleware
- `src/data/books.js` — in-memory books store (café: menu)
- `src/data/loans.js` — in-memory loans store (café: orders / homework)
- `src/routes/loans.js` — loans `GET`/`POST` router mounted at `/api/v1/loans`

Inline comments in the source explain the “why”, not only the “what”.
