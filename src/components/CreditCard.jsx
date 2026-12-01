import { formatMoney } from '../utils.js';

function CreditCard({ card }) {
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
        </article>
    );
}

export default CreditCard;
