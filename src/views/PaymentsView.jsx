import PaymentRow from '../components/PaymentRow.jsx';
import AddPaymentForm from '../components/AddPaymentForm.jsx';
import { findCard, formatMoney, roundCents } from '../utils.js';

function PaymentsView({ payments, cards, onMarkPaid, onMarkUnpaid, onAddPayment }) {
    // PAYMENTS: sort by due date - copies the list and puts the soonest due date first
    const sorted = [...payments].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    // PAYMENTS: total still due - adds up only the unpaid payments
    let totalDue = 0;
    payments.forEach((payment) => {
        if (!payment.paid) {
            totalDue += payment.amount;
        }
    });

    return (
        <>
            <section className="box">
                <div className="section-top">
                    <div>
                        <h2>Payments</h2>
                        <p className="section-text">All of your payment due dates.</p>
                    </div>
                    <div className="amount">
                        <span className="section-text">Still due</span>
                        <h2>{formatMoney(roundCents(totalDue))}</h2>
                    </div>
                </div>

                {sorted.length === 0 && <p className="note">No payments due.</p>}

                {sorted.map((payment) => (
                    <PaymentRow
                        key={payment.id}
                        payment={payment}
                        card={findCard(cards, payment.cardId)}
                        onMarkPaid={onMarkPaid}
                        onMarkUnpaid={onMarkUnpaid}
                    />
                ))}
            </section>

            <section className="box">
                <AddPaymentForm cards={cards} onAdd={onAddPayment} />
            </section>
        </>
    );
}

export default PaymentsView;
