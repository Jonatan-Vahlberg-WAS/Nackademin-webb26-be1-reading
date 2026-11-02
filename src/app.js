import express from 'express';
import { env } from './config/env.js';
import { logRequest } from './middlewares/logger.js';

import { booksRouter } from './routes/books.js';
import { loansRouter } from './routes/loans.js';
import { reviewsRouter } from './routes/reviews.js';

/**
 * Build the Express application (routes + middleware) without listening.
 * Lesson 3: most resources live in route files mounted with app.use.
 *
 * @returns {express.Application}
 */
export function createApp() {
    const app = express();

    // Built-in middleware: read JSON bodies into req.body
    app.use(express.json());

    // Custom middleware: log every request, then continue
    app.use(logRequest);

    // Health stays inline (small, not a lesson-3 extraction target)
    app.get('/health', (req, res) => {
        res.status(200).json({
            status: 'ok',
            message: 'API is running',
            appName: env.appName,
            tagLine: env.libraryTagline,
        });
    });

    // Opening-hours still inline here; a later lesson-3 commit moves it to a route file
    // (activation parallel: extract openingHours router).
    app.get('/api/v1/opening-hours', (req, res) => {
        res.status(200).json({
            weekday: '07:00 - 17:00',
            saturday: '08:00 - 15:00',
            sunday: 'Closed',
        });
    });

    // Mounted routers — each file owns its URL prefix
    app.use('/api/v1/books', booksRouter);
    // Nested reviews (homework facit): mergeParams so :bookId is visible inside the router
    app.use('/api/v1/books/:bookId/reviews', reviewsRouter);
    app.use('/api/v1/loans', loansRouter);

    return app;
}
