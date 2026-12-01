function SpendingOverview() {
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
                <strong>$3,245.80</strong>
            </div>

            <div className="row">
                <div className="row-label">
                    <span className="dot brown"></span>
                    <span>Freedom Unlimited</span>
                    <strong>$1,240.50</strong>
                </div>
                <div className="bar">
                    <div className="bar-fill" style={{ width: '38.2%' }}></div>
                </div>
            </div>

            <div className="row">
                <div className="row-label">
                    <span className="dot tan"></span>
                    <span>Freedom Flex</span>
                    <strong>$685.30</strong>
                </div>
                <div className="bar">
                    <div className="bar-fill tan" style={{ width: '21.1%' }}></div>
                </div>
            </div>

            <div className="row">
                <div className="row-label">
                    <span className="dot gray"></span>
                    <span>Other cards</span>
                    <strong>$1,320.00</strong>
                </div>
                <div className="bar">
                    <div className="bar-fill gray" style={{ width: '40.7%' }}></div>
                </div>
            </div>

            <p className="note">Demo data for display purposes only.</p>
        </article>
    );
}

export default SpendingOverview;
