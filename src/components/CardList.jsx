import { useState } from 'react';
import CreditCard from './CreditCard.jsx';
import CardForm from './CardForm.jsx';
import { findCard } from '../utils.js';

function CardList({ cards, onAdd, onUpdate, onRemove, onViewAll }) {
    const [adding, setAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // undefined if nothing is being edited (or that card was removed)
    const editingCard = findCard(cards, editingId);

    function handleViewAll(e) {
        e.preventDefault();
        onViewAll();
    }

    // CARDS: open add form - closes the edit form so only one form shows at a time
    function handleOpenAdd(e) {
        e.preventDefault();
        setEditingId(null);
        setAdding(true);
    }

    // CARDS: open edit form - remembers which card is being edited
    function handleOpenEdit(id) {
        setAdding(false);
        setEditingId(id);
    }

    // CARDS: save new card - sends it to App, then closes the form
    function handleAdd(card) {
        onAdd(card);
        setAdding(false);
    }

    // CARDS: save edited card - sends the changes to App, then closes the form
    function handleUpdate(changes) {
        onUpdate(editingId, changes);
        setEditingId(null);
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
                    <CreditCard key={card.id} card={card} onEdit={handleOpenEdit} onRemove={onRemove} />
                ))}

                {!adding && (
                    <a href="#" className="add-card" onClick={handleOpenAdd}>
                        <span className="plus">+</span>
                        <strong>Add a credit card</strong>
                        <span>Keep all your cards together</span>
                    </a>
                )}
            </div>

            {adding && <CardForm onSave={handleAdd} onCancel={() => setAdding(false)} />}

            {/* key makes the form start fresh when switching to a different card */}
            {editingCard && (
                <CardForm
                    key={editingCard.id}
                    card={editingCard}
                    onSave={handleUpdate}
                    onCancel={() => setEditingId(null)}
                />
            )}
        </section>
    );
}

export default CardList;
