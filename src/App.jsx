import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Dashboard from './views/Dashboard.jsx';
import MyCardsView from './views/MyCardsView.jsx';
import TransactionsView from './views/TransactionsView.jsx';
import PaymentsView from './views/PaymentsView.jsx';
import BenefitsView from './views/BenefitsView.jsx';
import SettingsView from './views/SettingsView.jsx';
import { initialCards, initialPayments, initialTransactions } from './data.js';
import { roundCents } from './utils.js';

// text shown at the top of each screen
const titles = {
    dashboard: "Here's what's happening with your cards.",
    cards: 'Manage the cards in your wallet.',
    transactions: 'See where your money is going.',
    payments: 'Keep track of what you owe and when.',
    benefits: 'Get the most out of your cards.',
    settings: 'Update your preferences.',
};

function App() {
    const [view, setView] = useState('dashboard');
    const [userName, setUserName] = useState('Alyx');
    const [cards, setCards] = useState(initialCards);
    const [payments, setPayments] = useState(initialPayments);
    const [transactions, setTransactions] = useState(initialTransactions);

    function addCard(card) {
        // Date.now() gives a simple unique id; new cards start with no benefits listed
        setCards([...cards, { ...card, id: Date.now(), benefits: [] }]);
    }

    function removeCard(id) {
        // also remove anything that belonged to that card
        setCards(cards.filter((card) => card.id !== id));
        setPayments(payments.filter((payment) => payment.cardId !== id));
        setTransactions(transactions.filter((transaction) => transaction.cardId !== id));
    }

    // changes one card's balance by amount (positive = spend, negative = pay off)
    function changeBalance(cardId, amount) {
        setCards(cards.map((card) => {
            if (card.id !== cardId) {
                return card;
            }
            return { ...card, balance: Math.max(0, roundCents(card.balance + amount)) };
        }));
    }

    function markPaid(id) {
        const payment = payments.find((p) => p.id === id);

        setPayments(payments.map((p) => (p.id === id ? { ...p, paid: true } : p)));
        changeBalance(payment.cardId, -payment.amount);
    }

    function addPayment(payment) {
        setPayments([...payments, { ...payment, id: Date.now() }]);
    }

    function addTransaction(transaction) {
        setTransactions([...transactions, { ...transaction, id: Date.now() }]);
        changeBalance(transaction.cardId, transaction.amount);
    }

    return (
        <div className="wrapper">
            <Sidebar view={view} onNavigate={setView} />

            <main>
                <Header title={titles[view]} userName={userName} />

                {view === 'dashboard' && (
                    <Dashboard
                        cards={cards}
                        payments={payments}
                        onAddCard={addCard}
                        onRemoveCard={removeCard}
                        onMarkPaid={markPaid}
                        onNavigate={setView}
                    />
                )}
                {view === 'cards' && <MyCardsView cards={cards} onAddCard={addCard} onRemoveCard={removeCard} />}
                {view === 'transactions' && (
                    <TransactionsView transactions={transactions} cards={cards} onAddTransaction={addTransaction} />
                )}
                {view === 'payments' && (
                    <PaymentsView payments={payments} cards={cards} onMarkPaid={markPaid} onAddPayment={addPayment} />
                )}
                {view === 'benefits' && <BenefitsView cards={cards} />}
                {view === 'settings' && <SettingsView userName={userName} onChangeName={setUserName} />}

                <Footer />
            </main>
        </div>
    );
}

export default App;
