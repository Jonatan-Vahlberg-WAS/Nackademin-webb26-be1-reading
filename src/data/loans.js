/**
 * In-memory store for loans (homework facit — café parallel: orderStore /orders).
 * Same idea as books.js: array + auto-increment id, wiped on process restart.
 */

const loans = [
    {
        id: 1,
        bookId: 3,
        userId: 2,
        loanDate: '2026-01-01',
        status: 'returned',
    },
    {
        id: 2,
        bookId: 1,
        userId: 1,
        loanDate: new Date().toISOString().split('T')[0],
        status: 'active',
    },
];

let nextId = 3;

/**
 * List every loan currently in memory.
 * @returns {Array<Object>}
 */
export function getLoans() {
    return loans;
}

/**
 * Create a loan. Caller supplies bookId + userId; we add id, status, loanDate.
 * Spread order: defaults first, then `loan`, so an explicit body field can override.
 * @param {{ bookId: number, userId: number }} loan
 * @returns {Object}
 */
export function createLoan(loan) {
    const id = nextId++;
    const newLoan = {
        id,
        status: 'active',
        loanDate: new Date().toISOString().split('T')[0],
        ...loan,
    };
    loans.push(newLoan);
    return newLoan;
}
