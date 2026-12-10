import CardList from '../components/CardList.jsx';
import { formatMoney } from '../utils.js';

function MyCardsView({ cards, onAddCard, onUpdateCard, onRemoveCard }) {
    return (
        <>
            <CardList cards={cards} onAdd={onAddCard} onUpdate={onUpdateCard} onRemove={onRemoveCard} />

            <section className="box">
                <div className="section-top">
                    <div>
                        <h2>Card Details</h2>
                        <p className="section-text">
                            You have {cards.length} card{cards.length === 1 ? '' : 's'}. Limits and usage for each card.
                        </p>
                    </div>
                </div>

                {cards.length === 0 && <p className="note">Add a card to see its details here.</p>}

                <div className="table-wrap">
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
                </div>
            </section>
        </>
    );
}

export default MyCardsView;
