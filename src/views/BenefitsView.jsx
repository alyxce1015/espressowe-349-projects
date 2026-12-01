function BenefitsView({ cards }) {
    return (
        <section>
            <div className="section-top">
                <div>
                    <h2>Card Benefits</h2>
                    <p className="section-text">Rewards and perks that come with your cards.</p>
                </div>
            </div>

            <div className="benefits">
                {cards.map((card) => (
                    <article className="box" key={card.id}>
                        <h2>{card.name}</h2>
                        <p className="section-text">{card.bank} •••• {card.last4}</p>

                        {card.benefits && card.benefits.length > 0 ? (
                            <ul className="benefit-list">
                                {card.benefits.map((benefit) => (
                                    <li key={benefit}>✧ {benefit}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="note">No benefits listed for this card.</p>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}

export default BenefitsView;
