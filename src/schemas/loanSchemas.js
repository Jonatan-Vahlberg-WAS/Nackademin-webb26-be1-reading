import { z } from 'zod';

/**
 * Zod schema for loans POST (carried resource from lesson-2 homework).
 * Café parallel would validate /orders the same way once Zod exists.
 */
export const createLoanSchema = z.object({
    bookId: z.number().int().positive('bookId must be a positive integer'),
    userId: z.number().int().positive('userId must be a positive integer'),
});
