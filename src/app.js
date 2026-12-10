import express from 'express';
import { env } from './config/env.js';
import { logRequest } from './middlewares/logger.js';

import { booksRouter } from './routes/books.js';
import { loansRouter } from './routes/loans.js';
import { reviewsRouter } from './routes/reviews.js';
import { openingHoursRouter } from './routes/openingHours.js';

/**
 * Build the Express application (routes + middleware) without listening.
 * Listening happens in index.js so tests (later) can import createApp alone.
 *
 * Lesson 3 end state — café parallels (same ideas, bibliotek domain):
 *   /health                         → /health
 *   /opening-hours                  → /api/v1/opening-hours   (route file)
 *   /menu CRUD (+ query filters)    → /api/v1/books           (route file + Zod)
 *   /menu/:menuId/reviews           → /api/v1/books/:bookId/reviews  (homework facit)
 *   /orders                         → /api/v1/loans           (carried from L2)
 *
 * Reading keeps an `/api/v1` prefix for resources; only /health stays at the root.
 *
 * @returns {express.Application}
 */
export function createApp() {
    const app = express();

    // Built-in middleware: read JSON bodies into req.body (needed for POST/PUT).
    app.use(express.json());

    // Custom middleware: log every request, then continue to the matching route.
    app.use(logRequest);

    // --- Health (along) ------------------------------------------------------
    // Small probe stays inline — not worth its own route file.
    app.get('/health', (req, res) => {
        res.status(200).json({
            status: 'ok',
            message: 'API is running',
            appName: env.appName,
            tagLine: env.libraryTagline,
        });
    });

    // --- Route files (lesson 3 focus) ----------------------------------------
    // Each app.use mount path prefixes every route inside that router.
    // Café mounts at /opening-hours and /menu; we keep /api/v1/… instead.
    app.use('/api/v1/opening-hours', openingHoursRouter);
    app.use('/api/v1/books', booksRouter);

    // Nested reviews (homework facit — café: /menu/:menuId/reviews).
    // mergeParams inside reviewsRouter makes :bookId visible to child handlers.
    app.use('/api/v1/books/:bookId/reviews', reviewsRouter);

    // Loans carried from lesson-2 homework (café /orders); Zod added in L3.
    app.use('/api/v1/loans', loansRouter);

    return app;
}
