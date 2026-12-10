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
 * Mounted at `/api/v1/books` in app.js.
 *
 * Lesson 4: list / get / create await the Mongo-backed store.
 * PUT / DELETE still call the in-memory helpers (homework moves those too).
 */
const router = Router();

// GET /api/v1/books — list + optional filters (café: minPrice/maxPrice; we use author/search)
router.get('/', validateQuery(bookQuerySchema), async (req, res) => {
    let books = await getBooks();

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

// GET /api/v1/books/:id — :id is the MongoDB `_id` string from create
router.get('/:id', async (req, res) => {
    const book = await getBookById(req.params.id);
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

// POST /api/v1/books — create in Mongo; body already Zod-parsed
router.post('/', validateBody(createBookSchema), async (req, res) => {
    const book = await createBook(req.body);
    res.status(201).json(book);
});

// PUT /api/v1/books/:id — still in-memory store (homework → driver)
// Café along often uses PATCH; reading keeps PUT from earlier lessons.
router.put('/:id', validateBody(updateBookSchema), (req, res) => {
    const id = parseInt(req.params.id, 10);
    const book = updateBook(id, req.body);
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

// DELETE /api/v1/books/:id — still in-memory store (homework → driver)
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
