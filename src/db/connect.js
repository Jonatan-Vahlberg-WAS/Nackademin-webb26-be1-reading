/**
 * Shared MongoDB client for this process (lesson 4 along).
 * Café parallel: src/db/connect.js — same connectDb / getDb shape, bibliotek DB name.
 *
 * Same chain you practised in vacuum: client → db → collection → find/insert.
 * One client per process; call connectDb() once before listen.
 */

import { MongoClient } from 'mongodb';
import { env } from '../config/env.js';

const client = new MongoClient(env.mongodbUri);

/**
 * Open the driver connection. Await this before accepting HTTP traffic.
 */
export async function connectDb() {
    await client.connect();
    console.log(`[${env.appName}] connected to MongoDB`);
}

/**
 * Return the configured database handle (lazy — collections appear on first write).
 * @returns {import('mongodb').Db}
 */
export function getDb() {
    return client.db(env.mongodbDb);
}
