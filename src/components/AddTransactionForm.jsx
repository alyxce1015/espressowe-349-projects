import { useState } from 'react';
import { findCard, formatMoney, roundCents, todayText } from '../utils.js';

function AddTransactionForm({ cards, onAdd }) {
    const [cardId, setCardId] = useState(cards.length > 0 ? cards[0].id : '');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(todayText());
    const [error, setError] = useState('');

    if (cards.length === 0) {
        return <p className="note">Add a card first to record a transaction.</p>;
    }

    // TRANSACTION FORM: validate + submit - checks the fields, blocks purchases
    // that would go over the card limit, then sends the transaction up to App
    function handleSubmit(e) {
        e.preventDefault();

        const card = findCard(cards, Number(cardId));
        const value = Number(amount);

        if (!card) {
            setError('Please pick a card.');
            return;
        }
        if (description.trim() === '') {
            setError('Please enter a description.');
            return;
        }
        if (amount === '' || value <= 0) {
            setError('Amount must be more than $0.');
            return;
        }
        if (date === '') {
            setError('Please pick a date.');
            return;
        }
        if (card.balance + value > card.limit) {
            const available = roundCents(card.limit - card.balance);
            setError('This would go over the card limit. Available credit: ' + formatMoney(available) + '.');
            return;
        }

        onAdd({ cardId: card.id, description: description.trim(), amount: value, date: date });
        setDescription('');
        setAmount('');
        setError('');
    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <h2>Add a transaction</h2>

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
                    <span>Description</span>
                    <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Coffee shop" />
                </label>
                <label className="field">
                    <span>Amount ($)</span>
                    <input type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
                </label>
                <label className="field">
                    <span>Date</span>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </label>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions">
                <button type="submit" className="btn">Add transaction</button>
            </div>
        </form>
    );
}

export default AddTransactionForm;
