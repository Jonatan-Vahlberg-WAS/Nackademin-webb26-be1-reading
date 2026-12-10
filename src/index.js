import { env } from './config/env.js';
import { createApp } from './app.js';

// Boot logging — useful when you run `npm run dev` and want to confirm env loaded.
console.log(`[${env.appName}] starting in ${env.nodeEnv}`);
console.log(`Tagline: ${env.libraryTagline}`);
console.log(`Process id: ${process.pid}`);
console.log(`Configured port: ${env.port}`);

/**
 * Entry point for the Library API (lesson 2 end state).
 * Lesson 1 used fetch() to *call* an API; here this process *is* the API.
 */
const app = createApp();

app.listen(env.port, () => {
    console.log(`[${env.appName}] running on port ${env.port}`);
});
