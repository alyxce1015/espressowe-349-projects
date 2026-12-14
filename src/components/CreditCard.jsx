import { formatMoney } from '../utils.js';

function CreditCard({ card, onEdit, onRemove }) {
    // CARDS: confirm remove - only removes the card if the user clicks OK
    function handleRemove() {
        if (window.confirm('Remove ' + card.name + ' ending in ' + card.last4 + '?')) {
            onRemove(card.id);
        }
    }

    return (
        <article className={'card ' + card.color}>
            <div className="card-top">
                <span className="bank">{card.bank}</span>
                <span className="chip">▦</span>
            </div>
            <p className="card-name">{card.name}</p>
            <p className="card-num">•••• •••• •••• {card.last4}</p>
            <div className="card-bottom">
                <div>
                    <span className="small-label">CURRENT BALANCE</span>
                    <strong>{formatMoney(card.balance)}</strong>
                </div>
                <span className="network">{card.network}</span>
            </div>
            <div className="card-actions">
                {onEdit && (
                    <button type="button" className="card-btn" onClick={() => onEdit(card.id)}>Edit</button>
                )}
                {onRemove && (
                    <button type="button" className="card-btn" onClick={handleRemove}>Remove</button>
                )}
            </div>
        </article>
    );
}

export default CreditCard;
