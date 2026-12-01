import { formatMoney, formatDueDate, findCard } from '../utils.js';

function PaymentsView({ payments, cards }) {
    // soonest due date first
    const sorted = [...payments].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    return (
        <section className="box">
            <div className="section-top">
                <div>
                    <h2>Payments</h2>
                    <p className="section-text">All of your payment due dates.</p>
                </div>
            </div>

            {sorted.length === 0 && <p className="note">No payments due.</p>}

            {sorted.map((payment) => {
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
                            <span className="tag">{payment.paid ? 'Paid' : 'Upcoming'}</span>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}

export default PaymentsView;
