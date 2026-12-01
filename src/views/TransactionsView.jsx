import { formatMoney, findCard } from '../utils.js';

function TransactionsView({ transactions, cards }) {
    // newest first (dates are "YYYY-MM-DD" so they sort as text)
    const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

    return (
        <section className="box">
            <div className="section-top">
                <div>
                    <h2>Transactions</h2>
                    <p className="section-text">Recent purchases on your cards.</p>
                </div>
            </div>

            {sorted.length === 0 ? (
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
                        {sorted.map((transaction) => {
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
    );
}

export default TransactionsView;
