import CreditCard from './CreditCard.jsx';

function CardList() {
    return (
        <section>
            <div className="section-top">
                <div>
                    <h2>My Cards</h2>
                    <p className="section-text">All your credit cards in one place.</p>
                </div>
                <a href="#" className="link">View all →</a>
            </div>

            <div className="cards">
                <CreditCard bank="CHASE" name="Freedom Unlimited" last4="4821" balance="$1,240.50" network="VISA" color="dark" />
                <CreditCard bank="CHASE" name="Freedom Flex" last4="1936" balance="$685.30" network="VISA" color="cream" />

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
