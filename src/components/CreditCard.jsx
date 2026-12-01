function CreditCard({ bank, name, last4, balance, network, color }) {
    return (
        <article className={'card ' + color}>
            <div className="card-top">
                <span className="bank">{bank}</span>
                <span className="chip">▦</span>
            </div>
            <p className="card-name">{name}</p>
            <p className="card-num">•••• •••• •••• {last4}</p>
            <div className="card-bottom">
                <div>
                    <span className="small-label">CURRENT BALANCE</span>
                    <strong>{balance}</strong>
                </div>
                <span className="network">{network}</span>
            </div>
        </article>
    );
}

export default CreditCard;
