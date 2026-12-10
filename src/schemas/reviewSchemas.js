import { z } from 'zod';

/**
 * Review POST body (homework facit).
 * Café: { author, rating, comment } — menuId comes from the URL only.
 * Same body shape here; bookId comes from :bookId via mergeParams.
 */
export const createReviewSchema = z.object({
    author: z.string().trim().min(1, 'author must be a non-empty string'),
    rating: z.number().int().min(1).max(5),
    comment: z.string(),
});
