import PaymentRow from './PaymentRow.jsx';
import { findCard } from '../utils.js';

function UpcomingPayments({ payments, cards, onMarkPaid, onViewAll }) {
    // DASHBOARD: upcoming payments - filter keeps only unpaid payments, sort puts the soonest first
    const upcoming = payments
        .filter((payment) => !payment.paid)
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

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

            {upcoming.length === 0 && <p className="note">You're all caught up. ☕</p>}

            {upcoming.map((payment) => (
                <PaymentRow
                    key={payment.id}
                    payment={payment}
                    card={findCard(cards, payment.cardId)}
                    onMarkPaid={onMarkPaid}
                />
            ))}

            <a href="#" className="box-link" onClick={handleViewAll}>See all payment dates →</a>
        </article>
    );
}

export default UpcomingPayments;
