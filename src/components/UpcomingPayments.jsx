function UpcomingPayments() {
    return (
        <article className="box">
            <div className="section-top">
                <div>
                    <h2>Upcoming Payments</h2>
                    <p className="section-text">Stay ahead of your due dates.</p>
                </div>
                <a href="#" className="link">View all →</a>
            </div>

            <div className="payment">
                <div className="date">
                    <span>OCT</span>
                    <strong>18</strong>
                </div>
                <div className="info">
                    <strong>Freedom Unlimited</strong>
                    <span>Minimum payment due</span>
                </div>
                <div className="amount">
                    <strong>$40.00</strong>
                    <span className="tag">Upcoming</span>
                </div>
            </div>

            <div className="payment">
                <div className="date">
                    <span>OCT</span>
                    <strong>24</strong>
                </div>
                <div className="info">
                    <strong>Freedom Flex</strong>
                    <span>Minimum payment due</span>
                </div>
                <div className="amount">
                    <strong>$25.00</strong>
                    <span className="tag">Upcoming</span>
                </div>
            </div>

            <a href="#" className="box-link">See all payment dates →</a>
        </article>
    );
}

export default UpcomingPayments;
