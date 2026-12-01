import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Stats from './components/Stats.jsx';
import CardList from './components/CardList.jsx';
import UpcomingPayments from './components/UpcomingPayments.jsx';
import SpendingOverview from './components/SpendingOverview.jsx';
import Footer from './components/Footer.jsx';
import { initialCards, initialPayments } from './data.js';

function App() {
    const [cards, setCards] = useState(initialCards);
    const [payments, setPayments] = useState(initialPayments);

    return (
        <div className="wrapper">
            <Sidebar />

            <main>
                <Header />

                {/* totals */}
                <Stats cards={cards} />

                {/* cards */}
                <CardList cards={cards} />

                {/* payments and spending */}
                <section className="two-col">
                    <UpcomingPayments payments={payments} cards={cards} />
                    <SpendingOverview cards={cards} />
                </section>

                <Footer />
            </main>
        </div>
    );
}

export default App;
