import { Router } from 'express';
import { getBookById } from '../data/books.js';
import { getReviews, createReview } from '../data/reviews.js';
import { validateBody } from '../middlewares/validate.js';
import { createReviewSchema } from '../schemas/reviewSchemas.js';

/**
 * Nested reviews router — homework facit from lesson 3 (café: /menu/:menuId/reviews).
 *
 * Mounted at `/api/v1/books/:bookId/reviews` in app.js.
 * `mergeParams: true` copies parent params (:bookId) onto this router’s req.params.
 *
 * Lesson 4: book lookup is async + ObjectId-based; reviews themselves stay in-memory
 * until the “all stores → MongoDB” homework.
 */
const router = Router({ mergeParams: true });

// GET /api/v1/books/:bookId/reviews — list reviews for one book (404 if book missing)
router.get('/', async (req, res) => {
    const bookId = req.params.bookId;
    const book = await getBookById(bookId);
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }

    // Reviews store still keys on the raw path string / whatever create stored.
    const reviews = getReviews(bookId);
    res.status(200).json(reviews);
});

// POST /api/v1/books/:bookId/reviews — create; bookId comes from the URL, not the body
router.post('/', validateBody(createReviewSchema), async (req, res) => {
    const bookId = req.params.bookId;
    const book = await getBookById(bookId);
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }

    const review = createReview({
        bookId,
        ...req.body,
    });
    res.status(201).json(review);
});

export { router as reviewsRouter };
