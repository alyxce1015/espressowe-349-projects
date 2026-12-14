import { formatMoney, getTotals } from '../utils.js';

function Stats({ cards }) {
    // DASHBOARD: totals - calculated from the cards every time, never stored
    const totals = getTotals(cards);
    const percent = totals.percentUsed.toFixed(1);

    return (
        <section className="stats">
            <article className="stat">
                <p className="stat-label">Total Credit Limit</p>
                <h2>{formatMoney(totals.limit)}</h2>
                <p className="stat-note">Across all your cards</p>
                <span className="stat-icon">▤</span>
            </article>

            <article className="stat">
                <p className="stat-label">Current Balance</p>
                <h2>{formatMoney(totals.balance)}</h2>
                <p className="stat-note">{percent}% of total credit</p>
                <div className="bar">
                    <div className="bar-fill" style={{ width: percent + '%' }}></div>
                </div>
            </article>

            <article className="stat">
                <p className="stat-label">Available Credit</p>
                <h2>{formatMoney(totals.available)}</h2>
                {totals.percentUsed < 30 ? (
                    <p className="stat-note good">Most of your credit is available</p>
                ) : (
                    <p className="stat-note">Try to keep usage under 30%</p>
                )}
                <span className="stat-icon">✓</span>
            </article>
        </section>
    );
}

export default Stats;
