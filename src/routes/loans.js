import { Router } from 'express';
import { getLoans, createLoan } from '../data/loans.js';

/**
 * Homework facit: a second resource (loans), café parallel = /orders.
 * Router groups routes that share a URL prefix. In app.js this router is mounted at
 * `/api/v1/loans`, so `router.get('/')` becomes `GET /api/v1/loans`.
 * (Route files become a bigger focus in the next lesson — here they keep loans tidy.)
 */
const router = Router();

// GET /api/v1/loans — list all loans
router.get('/', (req, res) => {
    const loans = getLoans();
    res.status(200).json(loans);
});

// POST /api/v1/loans — create a loan { bookId, userId }
router.post('/', (req, res) => {
    const bookId = req.body.bookId;
    const userId = req.body.userId;

    // Simple required-field check (same spirit as books POST; Zod comes later).
    if (!bookId || !userId) {
        return res.status(400).json({ error: 'Book ID and user ID are required' });
    }

    const loan = createLoan({ bookId, userId });
    res.status(201).json(loan);
});

export { router as loansRouter };
