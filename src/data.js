// starting demo data (resets when the page reloads)

export const initialCards = [
    {
        id: 1, bank: 'CHASE', name: 'Freedom Unlimited', last4: '4821', limit: 8000, balance: 1240.5, network: 'VISA', color: 'dark',
        benefits: ['1.5% cash back on all purchases', '3% cash back on dining', 'No annual fee'],
    },
    {
        id: 2, bank: 'CHASE', name: 'Freedom Flex', last4: '1936', limit: 6800, balance: 685.3, network: 'VISA', color: 'cream',
        benefits: ['5% cash back on rotating categories', '3% cash back at drugstores', 'Cell phone protection'],
    },
    {
        id: 3, bank: 'CITI', name: 'Double Cash', last4: '7302', limit: 10000, balance: 1320, network: 'MASTERCARD', color: 'dark',
        benefits: ['2% cash back (1% when you buy, 1% when you pay)', 'No annual fee'],
    },
];

export const initialPayments = [
    { id: 1, cardId: 1, dueDate: '2026-10-18', amount: 40, paid: false },
    { id: 2, cardId: 2, dueDate: '2026-10-24', amount: 25, paid: false },
];

export const initialTransactions = [
    { id: 1, cardId: 1, date: '2026-10-02', description: 'Coffee Bean', amount: 6.75 },
    { id: 2, cardId: 3, date: '2026-10-04', description: 'Grocery Outlet', amount: 82.4 },
    { id: 3, cardId: 2, date: '2026-10-07', description: 'Gas Station', amount: 45.1 },
];
