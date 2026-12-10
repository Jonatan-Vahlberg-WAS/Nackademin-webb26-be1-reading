/**
 * Hand-rolled Zod middleware (lesson 3 end state).
 * Café parallel: src/middleware/validate.js with the same two helpers.
 *
 * Pattern: a function that *returns* a middleware. You call validateBody(schema)
 * when registering the route; Express later calls the inner (req, res, next).
 *
 * Reading keeps the folder name `middlewares/` (plural) from earlier lessons.
 */

/**
 * Validate req.body with schema.safeParse.
 * Fail → 400 + Zod issues. Success → replace req.body with parsed data, then next().
 *
 * @param {import('zod').ZodType} schema
 * @returns {import('express').RequestHandler}
 */
export function validateBody(schema) {
    return (req, res, next) => {
        // safeParse never throws — check result.success instead of try/catch
        const result = schema.safeParse(req.body);
        if (!result.success) {
            res.status(400).json({
                error: 'Validation failed',
                issues: result.error.issues,
            });
            return;
        }

        // Parsed data is typed/stripped (unknown keys removed by Zod object schemas)
        req.body = result.data;
        next();
    };
}

/**
 * Same idea as validateBody, but for req.query (list filters, search, …).
 *
 * @param {import('zod').ZodType} schema
 * @returns {import('express').RequestHandler}
 */
export function validateQuery(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.query);
        if (!result.success) {
            res.status(400).json({
                error: 'Validation failed',
                issues: result.error.issues,
            });
            return;
        }

        // Express 5 exposes req.query through a getter — plain assignment can fail.
        // defineProperty replaces the value on *this* request object.
        Object.defineProperty(req, 'query', {
            value: result.data,
            writable: true,
            configurable: true,
            enumerable: true,
        });
        next();
    };
}
