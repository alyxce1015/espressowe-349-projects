import { formatMoney, getTotals } from '../utils.js';

// colors repeat if there are more cards than colors
const colors = ['brown', 'tan', 'gray'];

function SpendingOverview({ cards }) {
    const totals = getTotals(cards);

    return (
        <article className="box">
            <div className="section-top">
                <div>
                    <h2>Spending Overview</h2>
                    <p className="section-text">Your current card balances.</p>
                </div>
            </div>

            <div className="total">
                <span>Total balance</span>
                <strong>{formatMoney(totals.balance)}</strong>
            </div>

            {cards.map((card, index) => {
                const color = colors[index % colors.length];
                // DASHBOARD: spending share - this card's balance as a percent of the total (bar width)
                const share = totals.balance > 0 ? (card.balance / totals.balance) * 100 : 0;

                return (
                    <div className="row" key={card.id}>
                        <div className="row-label">
                            <span className={'dot ' + color}></span>
                            <span>{card.name}</span>
                            <strong>{formatMoney(card.balance)}</strong>
                        </div>
                        <div className="bar">
                            <div className={'bar-fill ' + color} style={{ width: share.toFixed(1) + '%' }}></div>
                        </div>
                    </div>
                );
            })}

            <p className="note">Demo data for display purposes only.</p>
        </article>
    );
}

export default SpendingOverview;
