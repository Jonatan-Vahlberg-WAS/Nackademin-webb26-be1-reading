/**
 * In-memory "database" for books.
 * Data lives only in this process — restarting the server resets the list.
 * Café parallel: menuStore.js (same store pattern, different domain).
 */

const books = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { id: 2, title: '1984', author: 'George Orwell' },
    { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
    { id: 4, title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
    { id: 5, title: 'Pride and Prejudice', author: 'Jane Austen' },
    { id: 6, title: 'The Hobbit', author: 'J.R.R. Tolkien' },
    { id: 7, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien' },
    { id: 8, title: 'The Wizard of Oz', author: 'L. Frank Baum' },
    { id: 9, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { id: 10, title: '1984', author: 'George Orwell' },
];

// Next free numeric id for createBook (seeded above with 1–10).
let nextId = 11;

/**
 * Get all books (full list, no filtering yet — that arrives in a later lesson).
 * @returns {Array<Object>}
 */
export function getBooks() {
    return books;
}

/**
 * Find one book by numeric id.
 * @param {number} id
 * @returns {Object|null}
 */
export function getBookById(id) {
    return books.find((book) => book.id === id) || null;
}

/**
 * Create a book and push it into the in-memory array.
 * @param {{ title: string, author: string }} book
 * @returns {Object} The created book including its new id
 */
export function createBook(book) {
    // Keep nextId ahead of any existing id (safe if the array was edited manually).
    nextId = Math.max(...books.map((b) => b.id)) + 1;
    const newBook = { id: nextId, ...book };
    books.push(newBook);
    return newBook;
}

/**
 * Replace title/author on an existing book. The path id always wins over body.id.
 * @param {number} id - Id from the URL
 * @param {{ title: string, author: string }} book - Fields from the request body
 * @returns {Object|null} Updated book, or null if id was not found
 */
export function updateBook(id, book) {
    const index = books.findIndex((b) => b.id === id);
    if (index !== -1) {
        // Keep the URL id — never overwrite it with a counter or body field.
        books[index] = { ...books[index], ...book, id };
        return books[index];
    }
    return null;
}

/**
 * Remove a book by id.
 * @param {number} id
 * @returns {boolean} true if something was deleted, false if not found
 */
export function deleteBook(id) {
    const index = books.findIndex((b) => b.id === id);
    if (index !== -1) {
        books.splice(index, 1);
        return true;
    }
    return false;
}
