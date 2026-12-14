// helper functions shared by the components

// HELPER: format money - turns 1240.5 into "$1,240.50"
export function formatMoney(amount) {
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

// HELPER: calculate totals - adds up every card's limit and balance,
// then works out available credit and percent used
export function getTotals(cards) {
    let limit = 0;
    let balance = 0;

    cards.forEach((card) => {
        limit += card.limit;
        balance += card.balance;
    });

    const percentUsed = limit > 0 ? (balance / limit) * 100 : 0;

    return { limit, balance, available: limit - balance, percentUsed };
}

// HELPER: format due date
// turns "2026-10-18" into { month: "OCT", day: 18 }
export function formatDueDate(dateText) {
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const parts = dateText.split('-');

    return { month: months[Number(parts[1]) - 1], day: Number(parts[2]) };
}

// HELPER: find card by id - returns the matching card, or undefined if there isn't one
export function findCard(cards, id) {
    return cards.find((card) => card.id === id);
}

// HELPER: round to cents
// keeps money math at 2 decimal places (0.1 + 0.2 problem)
export function roundCents(amount) {
    return Math.round(amount * 100) / 100;
}

// HELPER: today's date
// today's date as "YYYY-MM-DD" in the user's own time zone
export function todayText() {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return today.getFullYear() + '-' + month + '-' + day;
}
