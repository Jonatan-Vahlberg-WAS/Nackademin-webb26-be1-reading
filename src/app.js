import express from 'express';
import { env } from './config/env.js';
import { logRequest } from './middlewares/logger.js';

import { booksRouter } from './routes/books.js';
import { loansRouter } from './routes/loans.js';
import { reviewsRouter } from './routes/reviews.js';
import { openingHoursRouter } from './routes/openingHours.js';

/**
 * Build the Express application (routes + middleware) without listening.
 * Lesson 3 end state: health inline; resources mounted from route files.
 *
 * @returns {express.Application}
 */
export function createApp() {
    const app = express();

    // Built-in middleware: read JSON bodies into req.body
    app.use(express.json());

    // Custom middleware: log every request, then continue
    app.use(logRequest);

    // Health stays inline (small probe)
    app.get('/health', (req, res) => {
        res.status(200).json({
            status: 'ok',
            message: 'API is running',
            appName: env.appName,
            tagLine: env.libraryTagline,
        });
    });

    // Route files — each mount path prefixes the router’s routes
    app.use('/api/v1/opening-hours', openingHoursRouter);
    app.use('/api/v1/books', booksRouter);
    // Nested reviews (homework facit): mergeParams so :bookId is visible inside the router
    app.use('/api/v1/books/:bookId/reviews', reviewsRouter);
    app.use('/api/v1/loans', loansRouter);

    return app;
}
