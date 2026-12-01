import { formatMoney, formatDueDate, findCard } from '../utils.js';

function UpcomingPayments({ payments, cards, onViewAll }) {
    function handleViewAll(e) {
        e.preventDefault();
        onViewAll();
    }

    return (
        <article className="box">
            <div className="section-top">
                <div>
                    <h2>Upcoming Payments</h2>
                    <p className="section-text">Stay ahead of your due dates.</p>
                </div>
                <a href="#" className="link" onClick={handleViewAll}>View all →</a>
            </div>

            {payments.map((payment) => {
                const date = formatDueDate(payment.dueDate);
                const card = findCard(cards, payment.cardId);

                return (
                    <div className="payment" key={payment.id}>
                        <div className="date">
                            <span>{date.month}</span>
                            <strong>{date.day}</strong>
                        </div>
                        <div className="info">
                            <strong>{card ? card.name : 'Unknown card'}</strong>
                            <span>Minimum payment due</span>
                        </div>
                        <div className="amount">
                            <strong>{formatMoney(payment.amount)}</strong>
                            <span className="tag">Upcoming</span>
                        </div>
                    </div>
                );
            })}

            <a href="#" className="box-link" onClick={handleViewAll}>See all payment dates →</a>
        </article>
    );
}

export default UpcomingPayments;
