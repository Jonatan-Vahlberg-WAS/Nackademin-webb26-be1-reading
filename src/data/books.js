/**
 * Books store — lesson 4 along: list / get / create via the official MongoDB driver.
 * Café parallel: menuStore.js → collection `menuItems` with listItems / getItemById / createItem.
 *
 * Reading collection name: `books` in database `library` (café: `menuItems` in `cafe`).
 * Path ids are MongoDB `_id` strings after create — copy `_id` from the POST response.
 *
 * updateBook / deleteBook below are still in-memory (homework moves them to the driver).
 * Loans / reviews stores stay in-memory until that same homework.
 */

import { ObjectId } from 'mongodb';
import { getDb } from '../db/connect.js';

function books() {
    return getDb().collection('books');
}

/**
 * List every book document (router may still filter in JS on author/search).
 * @returns {Promise<Array<Object>>}
 */
export async function getBooks() {
    return books().find({}).toArray();
}

/**
 * Find one book by MongoDB `_id` string.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getBookById(id) {
    if (!ObjectId.isValid(id)) {
        return null;
    }
    return books().findOne({ _id: new ObjectId(id) });
}

/**
 * Insert a book document. Returns the stored shape including `_id`.
 * @param {{ title: string, author: string }} book
 * @returns {Promise<Object>}
 */
export async function createBook({ title, author }) {
    const doc = { title, author };
    const result = await books().insertOne(doc);
    return { _id: result.insertedId, title, author };
}

// ---------------------------------------------------------------------------
// Still in-memory — homework: swap these for findOneAndUpdate / deleteOne
// (café along leaves update/delete for the same homework step).
// ---------------------------------------------------------------------------

/** @type {Array<Object>} */
const memoryBooks = [];

/**
 * Partial update against the leftover in-memory list (not Mongo — yet).
 * @param {number} id
 * @param {Object} book
 * @returns {Object|null}
 */
export function updateBook(id, book) {
    const index = memoryBooks.findIndex((b) => b.id === id);
    if (index !== -1) {
        memoryBooks[index] = { ...memoryBooks[index], ...book, id };
        return memoryBooks[index];
    }
    return null;
}

/**
 * Delete from the leftover in-memory list (not Mongo — yet).
 * @param {number} id
 * @returns {boolean}
 */
export function deleteBook(id) {
    const index = memoryBooks.findIndex((b) => b.id === id);
    if (index !== -1) {
        memoryBooks.splice(index, 1);
        return true;
    }
    return false;
}
