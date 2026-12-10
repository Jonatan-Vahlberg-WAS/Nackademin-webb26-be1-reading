import { Router } from 'express';
import { getLoans, createLoan } from '../data/loans.js';
import { validateBody } from '../middlewares/validate.js';
import { createLoanSchema } from '../schemas/loanSchemas.js';

/**
 * Loans router — carried from lesson-2 homework (café parallel: /orders).
 * Mounted at `/api/v1/loans` in app.js.
 * Lesson 3: hand-rolled if-checks replaced by Zod via validateBody.
 */
const router = Router();

// GET /api/v1/loans — list all loans
router.get('/', (req, res) => {
    const loans = getLoans();
    res.status(200).json(loans);
});

// POST /api/v1/loans — create { bookId, userId }; body already Zod-parsed on success
router.post('/', validateBody(createLoanSchema), (req, res) => {
    const loan = createLoan(req.body);
    res.status(201).json(loan);
});

export { router as loansRouter };
