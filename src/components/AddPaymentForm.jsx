import { useState } from 'react';
import { todayText } from '../utils.js';

function AddPaymentForm({ cards, onAdd }) {
    const [cardId, setCardId] = useState(cards.length > 0 ? cards[0].id : '');
    const [amount, setAmount] = useState('');
    const [dueDate, setDueDate] = useState(todayText());
    const [error, setError] = useState('');

    if (cards.length === 0) {
        return <p className="note">Add a card first to schedule a payment.</p>;
    }

    // PAYMENT FORM: validate + submit - needs an amount over $0 and a due date,
    // then sends the payment up to App
    function handleSubmit(e) {
        e.preventDefault();

        if (amount === '' || Number(amount) <= 0) {
            setError('Payment amount must be more than $0.');
            return;
        }
        if (dueDate === '') {
            setError('Please pick a due date.');
            return;
        }

        onAdd({ cardId: Number(cardId), amount: Number(amount), dueDate: dueDate, paid: false });
        setAmount('');
        setError('');
    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <h2>Add a payment due date</h2>

            <div className="form-grid">
                <label className="field">
                    <span>Card</span>
                    <select value={cardId} onChange={(e) => setCardId(e.target.value)}>
                        {cards.map((card) => (
                            <option key={card.id} value={card.id}>{card.name} •••• {card.last4}</option>
                        ))}
                    </select>
                </label>
                <label className="field">
                    <span>Amount due ($)</span>
                    <input type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
                </label>
                <label className="field">
                    <span>Due date</span>
                    <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </label>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions">
                <button type="submit" className="btn">Add payment</button>
            </div>
        </form>
    );
}

export default AddPaymentForm;
