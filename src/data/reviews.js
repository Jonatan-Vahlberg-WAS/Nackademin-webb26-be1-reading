/**
 * In-memory store for book reviews (homework facit).
 * Café parallel: reviewStore.js keyed by menuId.
 */

const reviews = [];

let nextId = 1;

/**
 * List reviews for one book.
 * @param {number} bookId
 * @returns {Array<Object>}
 */
export function getReviews(bookId) {
    return reviews.filter((review) => review.bookId === bookId);
}

/**
 * Create a review. Caller supplies bookId (from URL) + body fields.
 * @param {{ bookId: number, author: string, rating: number, comment: string }} review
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
