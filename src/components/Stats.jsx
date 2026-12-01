function Stats() {
    return (
        <section className="stats">
            <article className="stat">
                <p className="stat-label">Total Credit Limit</p>
                <h2>$24,800.00</h2>
                <p className="stat-note">Across all your cards</p>
                <span className="stat-icon">▤</span>
            </article>

            <article className="stat">
                <p className="stat-label">Current Balance</p>
                <h2>$3,245.80</h2>
                <p className="stat-note">13.1% of total credit</p>
                <div className="bar">
                    <div className="bar-fill" style={{ width: '13.1%' }}></div>
                </div>
            </article>

            <article className="stat">
                <p className="stat-label">Available Credit</p>
                <h2>$21,554.20</h2>
                <p className="stat-note good">Most of your credit is available</p>
                <span className="stat-icon">✓</span>
            </article>
        </section>
    );
}

export default Stats;
