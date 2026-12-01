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

    return (
        <div className="wrapper">
            <Sidebar view={view} onNavigate={setView} />

            <main>
                <Header title={titles[view]} userName={userName} />

                {view === 'dashboard' && <Dashboard cards={cards} payments={payments} onNavigate={setView} />}
                {view === 'cards' && <MyCardsView cards={cards} />}
                {view === 'transactions' && <TransactionsView transactions={transactions} cards={cards} />}
                {view === 'payments' && <PaymentsView payments={payments} cards={cards} />}
                {view === 'benefits' && <BenefitsView cards={cards} />}
                {view === 'settings' && <SettingsView userName={userName} onChangeName={setUserName} />}

                <Footer />
            </main>
        </div>
    );
}

export default App;
