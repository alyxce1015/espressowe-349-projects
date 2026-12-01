import CreditCard from './CreditCard.jsx';

function CardList({ cards, onViewAll }) {
    function handleViewAll(e) {
        e.preventDefault();
        onViewAll();
    }

    return (
        <section>
            <div className="section-top">
                <div>
                    <h2>My Cards</h2>
                    <p className="section-text">All your credit cards in one place.</p>
                </div>
                <a href="#" className="link" onClick={handleViewAll}>View all →</a>
            </div>

            <div className="cards">
                {cards.map((card) => (
                    <CreditCard key={card.id} card={card} />
                ))}

                <a href="#" className="add-card">
                    <span className="plus">+</span>
                    <strong>Add a credit card</strong>
                    <span>Keep all your cards together</span>
                </a>
            </div>
        </section>
    );
}

export default CardList;
