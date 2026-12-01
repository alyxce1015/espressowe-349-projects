// helper functions shared by the components

export function formatMoney(amount) {
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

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

// turns "2026-10-18" into { month: "OCT", day: 18 }
export function formatDueDate(dateText) {
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const parts = dateText.split('-');

    return { month: months[Number(parts[1]) - 1], day: Number(parts[2]) };
}

export function findCard(cards, id) {
    return cards.find((card) => card.id === id);
}
