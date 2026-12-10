/**
 * In-memory store for book reviews (lesson 3 homework facit — still memory in L4 along).
 * Café parallel: reviewStore.js keyed by menuId.
 *
 * Homework (L4): move this to a Mongo collection (e.g. `reviews`) like books create.
 */

const reviews = [];

let nextId = 1;

/**
 * List reviews for one book.
 * @param {string|number} bookId - Path param (Mongo `_id` string after L4 create)
 * @returns {Array<Object>}
 */
export function getReviews(bookId) {
    return reviews.filter((review) => String(review.bookId) === String(bookId));
}

/**
 * Create a review. Caller supplies bookId (from URL) + body fields.
 * @param {{ bookId: string|number, author: string, rating: number, comment: string }} review
 * @returns {Object}
 */
export function createReview(review) {
    const id = nextId++;
    const newReview = {
        id,
        bookId: review.bookId,
        author: review.author,
        rating: review.rating,
        comment: review.comment,
        createdAt: new Date().toISOString(),
    };
    reviews.push(newReview);
    return newReview;
}
