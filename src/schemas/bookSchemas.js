import { z } from 'zod';

/**
 * Zod schemas for books (café parallel: validation/menuSchemas.js).
 * Schemas describe *shape*; validateBody/validateQuery run safeParse at the edge.
 */

// POST body — both fields required, trimmed, non-empty
export const createBookSchema = z.object({
    title: z.string().trim().min(1, 'title must be a non-empty string'),
    author: z.string().trim().min(1, 'author must be a non-empty string'),
});

// PUT/PATCH-style partial update — at least one field must be present (café refine)
export const updateBookSchema = z
    .object({
        title: z.string().trim().min(1, 'title must be a non-empty string').optional(),
        author: z.string().trim().min(1, 'author must be a non-empty string').optional(),
    })
    .refine((data) => data.title !== undefined || data.author !== undefined, {
        message: 'Provide title and/or author',
    });

// GET list query — café uses minPrice/maxPrice (coerce number); we use author/search strings
export const bookQuerySchema = z.object({
    search: z.string().trim().optional(),
    author: z.string().trim().optional(),
});
