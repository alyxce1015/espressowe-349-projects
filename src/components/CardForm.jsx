import { useState } from 'react';

const emptyForm = {
    bank: '',
    name: '',
    last4: '',
    limit: '',
    balance: '',
    network: 'VISA',
    color: 'dark',
};

// CARD FORM: validation - checks each rule in order and returns the first error message,
// or '' if the form is ok
function validate(form) {
    const limit = Number(form.limit);
    const balance = Number(form.balance);

    if (form.bank.trim() === '' || form.name.trim() === '') {
        return 'Please enter the bank and card name.';
    }
    if (!/^\d{4}$/.test(form.last4)) {
        return 'Last 4 digits must be exactly 4 numbers.';
    }
    if (form.limit === '' || isNaN(limit) || limit <= 0) {
        return 'Credit limit must be more than $0.';
    }
    if (form.balance === '' || isNaN(balance) || balance < 0) {
        return 'Balance must be $0 or more.';
    }
    if (balance > limit) {
        return 'Balance cannot be higher than the credit limit.';
    }
    return '';
}

// used for both adding a new card and editing an existing one (pass `card` to edit)
function CardForm({ card, onSave, onCancel }) {
    // inputs hold text, so numbers from an existing card are turned into strings
    const startingForm = card
        ? { ...card, limit: String(card.limit), balance: String(card.balance) }
        : emptyForm;

    const [form, setForm] = useState(startingForm);
    const [error, setError] = useState('');

    // CARD FORM: update input - one change handler for every input,
    // the input's name picks which field gets updated
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // CARD FORM: submit - stops the page reload, validates, then sends the card up to App
    function handleSubmit(e) {
        e.preventDefault();

        const message = validate(form);
        if (message) {
            setError(message);
            return;
        }

        onSave({
            bank: form.bank.trim().toUpperCase(),
            name: form.name.trim(),
            last4: form.last4,
            limit: Number(form.limit),
            balance: Number(form.balance),
            network: form.network,
            color: form.color,
        });
        setForm(emptyForm);
        setError('');
    }

    return (
        <form className="box add-form" onSubmit={handleSubmit}>
            <h2>{card ? 'Edit ' + card.name : 'Add a credit card'}</h2>

            <div className="form-grid">
                <label className="field">
                    <span>Bank</span>
                    <input name="bank" value={form.bank} onChange={handleChange} placeholder="Chase" />
                </label>
                <label className="field">
                    <span>Card name</span>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Sapphire Preferred" />
                </label>
                <label className="field">
                    <span>Last 4 digits</span>
                    <input name="last4" value={form.last4} onChange={handleChange} maxLength={4} placeholder="1234" />
                </label>
                <label className="field">
                    <span>Credit limit ($)</span>
                    <input name="limit" type="number" min="0" step="0.01" value={form.limit} onChange={handleChange} />
                </label>
                <label className="field">
                    <span>Current balance ($)</span>
                    <input name="balance" type="number" min="0" step="0.01" value={form.balance} onChange={handleChange} />
                </label>
                <label className="field">
                    <span>Network</span>
                    <select name="network" value={form.network} onChange={handleChange}>
                        <option value="VISA">Visa</option>
                        <option value="MASTERCARD">Mastercard</option>
                        <option value="AMEX">American Express</option>
                        <option value="DISCOVER">Discover</option>
                    </select>
                </label>
                <label className="field">
                    <span>Card style</span>
                    <select name="color" value={form.color} onChange={handleChange}>
                        <option value="dark">Dark</option>
                        <option value="cream">Light</option>
                    </select>
                </label>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions">
                <button type="submit" className="btn">{card ? 'Save changes' : 'Add card'}</button>
                <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}

export default CardForm;
