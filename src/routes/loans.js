import { Router } from 'express';
import { getLoans, createLoan } from '../data/loans.js';
import { validateBody } from '../middlewares/validate.js';
import { createLoanSchema } from '../schemas/loanSchemas.js';

/**
 * Loans router (carried from lesson-2 homework; Zod validation added in lesson 3).
 * Mounted at `/api/v1/loans` in app.js — so `router.get('/')` → `GET /api/v1/loans`.
 */
const router = Router();

router.get('/', (req, res) => {
    const loans = getLoans();
    res.status(200).json(loans);
});

router.post('/', validateBody(createLoanSchema), (req, res) => {
    // req.body is already Zod-parsed when validateBody succeeds
    const loan = createLoan(req.body);
    res.status(201).json(loan);
});

export { router as loansRouter };
