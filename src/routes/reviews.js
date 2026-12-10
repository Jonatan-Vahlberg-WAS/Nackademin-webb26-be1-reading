import { Router } from 'express';
import { getBookById } from '../data/books.js';
import { getReviews, createReview } from '../data/reviews.js';
import { validateBody } from '../middlewares/validate.js';
import { createReviewSchema } from '../schemas/reviewSchemas.js';

/**
 * Nested reviews router — homework facit (café: /menu/:menuId/reviews).
 *
 * Mounted at `/api/v1/books/:bookId/reviews` in app.js.
 * `mergeParams: true` copies parent params (:bookId) onto this router’s req.params.
 * Without it, req.params.bookId would be undefined inside these handlers.
 */
const router = Router({ mergeParams: true });

// GET /api/v1/books/:bookId/reviews — list reviews for one book (404 if book missing)
router.get('/', (req, res) => {
    const bookId = parseInt(req.params.bookId, 10);
    const book = getBookById(bookId);
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }

    const reviews = getReviews(bookId);
    res.status(200).json(reviews);
});

// POST /api/v1/books/:bookId/reviews — create; bookId comes from the URL, not the body
// Café body shape: { author, rating, comment }. Same fields work for book reviews.
router.post('/', validateBody(createReviewSchema), (req, res) => {
    const bookId = parseInt(req.params.bookId, 10);
    const book = getBookById(bookId);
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
