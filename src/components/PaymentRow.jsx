import { formatMoney, formatDueDate } from '../utils.js';

function PaymentRow({ payment, card, onMarkPaid, onMarkUnpaid }) {
    const date = formatDueDate(payment.dueDate);

    return (
        <div className="payment">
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
                <span className={payment.paid ? 'tag paid' : 'tag'}>{payment.paid ? 'Paid' : 'Upcoming'}</span>
                {!payment.paid && onMarkPaid && (
                    <button type="button" className="btn small" onClick={() => onMarkPaid(payment.id)}>
                        Mark as paid
                    </button>
                )}
                {payment.paid && onMarkUnpaid && (
                    <button type="button" className="btn small secondary" onClick={() => onMarkUnpaid(payment.id)}>
                        Undo
                    </button>
                )}
            </div>
        </div>
    );
}

export default PaymentRow;
