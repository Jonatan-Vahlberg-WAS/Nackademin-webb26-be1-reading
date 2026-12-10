import { env } from './config/env.js';
import { connectDb } from './db/connect.js';
import { createApp } from './app.js';

/**
 * Entry point for the Library API (lesson 4 end state — native driver wire).
 * Café parallel: await connectDb() before listen so routes can call getDb().
 */
async function start() {
    console.log(`[${env.appName}] starting in ${env.nodeEnv}`);
    console.log(`Tagline: ${env.libraryTagline}`);
    console.log(`Process id: ${process.pid}`);
    console.log(`Configured port: ${env.port}`);

    await connectDb();

    const app = createApp();
    app.listen(env.port, () => {
        console.log(`[${env.appName}] running on port ${env.port}`);
    });
}

start().catch((error) => {
    console.error(`[${env.appName}] failed to start`, error);
    process.exit(1);
});
