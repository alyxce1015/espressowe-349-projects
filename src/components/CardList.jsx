import { useState } from 'react';
import CreditCard from './CreditCard.jsx';
import AddCardForm from './AddCardForm.jsx';

function CardList({ cards, onAdd, onRemove, onViewAll }) {
    const [showForm, setShowForm] = useState(false);

    function handleViewAll(e) {
        e.preventDefault();
        onViewAll();
    }

    function handleOpenForm(e) {
        e.preventDefault();
        setShowForm(true);
    }

    function handleAdd(card) {
        onAdd(card);
        setShowForm(false);
    }

    return (
        <section>
            <div className="section-top">
                <div>
                    <h2>My Cards</h2>
                    <p className="section-text">All your credit cards in one place.</p>
                </div>
                {onViewAll && <a href="#" className="link" onClick={handleViewAll}>View all →</a>}
            </div>

            <div className="cards">
                {cards.map((card) => (
                    <CreditCard key={card.id} card={card} onRemove={onRemove} />
                ))}

                {!showForm && (
                    <a href="#" className="add-card" onClick={handleOpenForm}>
                        <span className="plus">+</span>
                        <strong>Add a credit card</strong>
                        <span>Keep all your cards together</span>
                    </a>
                )}
            </div>

            {showForm && <AddCardForm onAdd={handleAdd} onCancel={() => setShowForm(false)} />}
        </section>
    );
}

export default CardList;
