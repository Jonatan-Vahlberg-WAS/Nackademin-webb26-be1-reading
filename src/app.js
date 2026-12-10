import express from 'express';
import { env } from './config/env.js';
import { logRequest } from './middlewares/logger.js';

import { booksRouter } from './routes/books.js';
import { loansRouter } from './routes/loans.js';
import { reviewsRouter } from './routes/reviews.js';
import { openingHoursRouter } from './routes/openingHours.js';

/**
 * Build the Express application (routes + middleware) without listening.
 * Listening happens in index.js *after* connectDb() (lesson 4).
 *
 * Lesson 4 end state — café parallels (same ideas, bibliotek domain):
 *   connectDb / getDb                 → src/db/connect.js (native driver)
 *   menu list/get/create → Mongo      → books list/get/create → collection `books`
 *   menu update/delete (homework)     → books update/delete still in-memory here
 *   other stores (homework)           → loans / reviews still in-memory here
 *
 * HTTP surface from lesson 3 is unchanged (Zod, routers, `/api/v1` prefix).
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
