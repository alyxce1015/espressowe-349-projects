import CreditCard from '../components/CreditCard.jsx';
import { formatMoney } from '../utils.js';

function MyCardsView({ cards }) {
    return (
        <>
            <section>
                <div className="section-top">
                    <div>
                        <h2>My Cards</h2>
                        <p className="section-text">You have {cards.length} card{cards.length === 1 ? '' : 's'}.</p>
                    </div>
                </div>

                <div className="cards">
                    {cards.map((card) => (
                        <CreditCard key={card.id} card={card} />
                    ))}
                </div>
            </section>

            <section className="box">
                <div className="section-top">
                    <div>
                        <h2>Card Details</h2>
                        <p className="section-text">Limits and usage for each card.</p>
                    </div>
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Card</th>
                            <th>Limit</th>
                            <th>Balance</th>
                            <th>Available</th>
                            <th>Usage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cards.map((card) => {
                            const usage = (card.balance / card.limit) * 100;

                            return (
                                <tr key={card.id}>
                                    <td>
                                        <strong>{card.name}</strong>
                                        <span className="table-sub">{card.bank} •••• {card.last4}</span>
                                    </td>
                                    <td>{formatMoney(card.limit)}</td>
                                    <td>{formatMoney(card.balance)}</td>
                                    <td>{formatMoney(card.limit - card.balance)}</td>
                                    <td>
                                        {usage.toFixed(1)}%
                                        <div className="bar">
                                            <div className="bar-fill" style={{ width: usage.toFixed(1) + '%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>
        </>
    );
}

export default MyCardsView;
