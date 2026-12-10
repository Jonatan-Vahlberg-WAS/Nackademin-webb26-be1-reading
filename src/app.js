import express from 'express';
import { env } from './config/env.js';
import { logRequest } from './middlewares/logger.js';
import { loansRouter } from './routes/loans.js';
import {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} from './data/books.js';

/**
 * Build the Express application (routes + middleware) without listening.
 * Listening happens in index.js so tests (later) can import createApp alone.
 *
 * Café parallel (same lesson ideas, different domain):
 *   /health          → /health
 *   /opening-hours   → /api/v1/opening-hours   (activation)
 *   /menu CRUD       → /api/v1/books CRUD      (along)
 *   /orders          → /api/v1/loans           (homework facit)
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

    // --- Health (along A) ----------------------------------------------------
    // Quick "is the server up?" probe. Café uses { ok: true }; we also echo env branding.
    app.get('/health', (req, res) => {
        res.status(200).json({
            status: 'ok',
            message: 'API is running',
            appName: env.appName,
            tagLine: env.libraryTagline,
        });
    });

    // --- Opening hours (activation variation) --------------------------------
    // Café: GET /opening-hours. Same shape, bibliotek domain + /api/v1 prefix.
    app.get('/api/v1/opening-hours', (req, res) => {
        res.status(200).json({
            weekday: '07:00 - 17:00',
            saturday: '08:00 - 15:00',
            sunday: 'Closed',
        });
    });

    // --- Books CRUD (along B — café menu parallel) ---------------------------

    // GET /api/v1/books — list all books from the in-memory store
    app.get('/api/v1/books', (req, res) => {
        const books = getBooks();
        res.status(200).json(books);
    });

    // GET /api/v1/books/:id — one book; 404 if missing
    // :id is a path parameter → available as req.params.id (string until you parse it)
    app.get('/api/v1/books/:id', (req, res) => {
        const id = parseInt(req.params.id, 10);
        const book = getBookById(id);
        if (book) {
            res.status(200).json(book);
        } else {
            res.status(404).json({ error: 'Book not found' });
        }
    });

    // POST /api/v1/books — create; require title + author (activation-B spirit: validate before write)
    app.post('/api/v1/books', (req, res) => {
        const title = req.body?.title;
        const author = req.body?.author;

        if (typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({ error: 'title must be a non-empty string' });
        }
        if (typeof author !== 'string' || author.trim() === '') {
            return res.status(400).json({ error: 'author must be a non-empty string' });
        }

        const book = createBook({ title: title.trim(), author: author.trim() });
        // 201 = Created (new resource), not plain 200
        res.status(201).json(book);
    });

    // PUT /api/v1/books/:id — full replace of title + author (café along often uses PATCH for partial)
    app.put('/api/v1/books/:id', (req, res) => {
        const id = parseInt(req.params.id, 10);
        const title = req.body?.title;
        const author = req.body?.author;

        if (typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({ error: 'title must be a non-empty string' });
        }
        if (typeof author !== 'string' || author.trim() === '') {
            return res.status(400).json({ error: 'author must be a non-empty string' });
        }

        const book = updateBook(id, { title: title.trim(), author: author.trim() });
        if (book) {
            res.status(200).json(book);
        } else {
            res.status(404).json({ error: 'Book not found' });
        }
    });

    // DELETE /api/v1/books/:id — 204 No Content on success (empty body is normal)
    app.delete('/api/v1/books/:id', (req, res) => {
        const id = parseInt(req.params.id, 10);
        const success = deleteBook(id);
        if (success) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Book not found' });
        }
    });

    // --- Loans (homework facit — café /orders parallel) ----------------------
    // Mounted router: every route inside loansRouter is prefixed with /api/v1/loans.
    app.use('/api/v1/loans', loansRouter);

    return app;
}
