import { useState } from 'react';
import AddTransactionForm from '../components/AddTransactionForm.jsx';
import { formatMoney, findCard, roundCents } from '../utils.js';

function TransactionsView({ transactions, cards, onAddTransaction }) {
    const [filter, setFilter] = useState('all');

    // pick the card filter, then sort newest first (dates are "YYYY-MM-DD" so they sort as text)
    const shown = transactions
        .filter((transaction) => filter === 'all' || transaction.cardId === Number(filter))
        .sort((a, b) => b.date.localeCompare(a.date));

    let total = 0;
    shown.forEach((transaction) => {
        total += transaction.amount;
    });

    return (
        <>
            <section className="box">
                <AddTransactionForm cards={cards} onAdd={onAddTransaction} />
            </section>

            <section className="box">
                <div className="section-top">
                    <div>
                        <h2>Transactions</h2>
                        <p className="section-text">
                            {shown.length} transaction{shown.length === 1 ? '' : 's'} totaling {formatMoney(roundCents(total))}
                        </p>
                    </div>
                    <label className="field">
                        <span>Show</span>
                        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                            <option value="all">All cards</option>
                            {cards.map((card) => (
                                <option key={card.id} value={card.id}>{card.name}</option>
                            ))}
                        </select>
                    </label>
                </div>

                {shown.length === 0 ? (
                    <p className="note">No transactions yet.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Card</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shown.map((transaction) => {
                                const card = findCard(cards, transaction.cardId);

                                return (
                                    <tr key={transaction.id}>
                                        <td>{transaction.date}</td>
                                        <td>{transaction.description}</td>
                                        <td>{card ? card.name : 'Unknown card'}</td>
                                        <td>{formatMoney(transaction.amount)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </section>
        </>
    );
}

export default TransactionsView;
