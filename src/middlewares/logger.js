/**
 * Request logger — a tiny custom middleware.
 * Middleware = a function (req, res, next) that runs before (or around) the route handler.
 * Always call next() unless you intentionally end the response yourself.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export function logRequest(req, res, next) {
    const date = new Date().toISOString();
    // ISO looks like 2026-12-10T15:04:05.123Z — take the HH:MM:SS part for a short log line.
    const time = date.split('T')[1].split('.')[0];
    console.log(`${req.method}: ${req.url} - ${time}`);
    next();
}
