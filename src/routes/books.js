import { Router } from 'express';
import {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} from '../data/books.js';
import { validateBody, validateQuery } from '../middlewares/validate.js';
import {
    createBookSchema,
    updateBookSchema,
    bookQuerySchema,
} from '../schemas/bookSchemas.js';

/**
 * Books router — café parallel: menuRoutes mounted at /menu.
 * Mounted at `/api/v1/books` in app.js, so `router.get('/')` → `GET /api/v1/books`.
 *
 * Lesson 3 adds: list filters via req.query, Zod schemas, validateBody/validateQuery.
 */
const router = Router();

// GET /api/v1/books — list + optional filters (café: minPrice/maxPrice; we use author/search)
// validateQuery runs first: bad query → 400 + issues; good query → typed req.query
router.get('/', validateQuery(bookQuerySchema), (req, res) => {
    let books = getBooks();

    // Exact author match (case-insensitive). Café filters on numeric price instead.
    if (req.query.author) {
        const author = req.query.author.toLowerCase();
        books = books.filter((book) => book.author.toLowerCase() === author);
    }

    // Substring match on title (domain-friendly "search").
    if (req.query.search) {
        const search = req.query.search.toLowerCase();
        books = books.filter((book) => book.title.toLowerCase().includes(search));
    }

    res.status(200).json(books);
});

// GET /api/v1/books/:id — one book; :id is a path param → req.params.id (string)
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const book = getBookById(id);
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

// POST /api/v1/books — create; body validated by Zod before this handler runs
router.post('/', validateBody(createBookSchema), (req, res) => {
    // req.body is already the parsed/stripped object from validateBody
    const book = createBook(req.body);
    res.status(201).json(book);
});

// PUT /api/v1/books/:id — update fields (café along often uses PATCH for partial)
// updateBookSchema allows partial bodies but requires at least one field
router.put('/:id', validateBody(updateBookSchema), (req, res) => {
    const id = parseInt(req.params.id, 10);
    const book = updateBook(id, req.body);
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

// DELETE /api/v1/books/:id — 204 No Content on success (empty body is normal)
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const success = deleteBook(id);
    if (success) {
        res.status(204).send();
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

export { router as booksRouter };
