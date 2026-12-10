/**
 * Load and validate process.env once, then export a plain object.
 * Scripts use `--env-file=.env` (see package.json) so Node fills process.env before this runs.
 *
 * Lesson 4 adds MONGODB_URI + MONGODB_DB (café parallel: same keys, café uses MONGODB_DB=cafe).
 */

const required = [
    'APP_NAME',
    'NODE_ENV',
    'LIBRARY_TAGLINE',
    'MONGODB_URI',
    'MONGODB_DB',
];

for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
}

export const env = {
    appName: process.env.APP_NAME,
    // PORT is optional — fall back to 3000 like most local Express tutorials.
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV,
    libraryTagline: process.env.LIBRARY_TAGLINE,
    mongodbUri: process.env.MONGODB_URI,
    mongodbDb: process.env.MONGODB_DB,
};
