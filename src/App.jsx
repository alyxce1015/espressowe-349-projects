import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Stats from './components/Stats.jsx';
import CardList from './components/CardList.jsx';
import UpcomingPayments from './components/UpcomingPayments.jsx';
import SpendingOverview from './components/SpendingOverview.jsx';
import Footer from './components/Footer.jsx';

function App() {
    return (
        <div className="wrapper">
            <Sidebar />

            <main>
                <Header />

                {/* totals */}
                <Stats />

                {/* cards */}
                <CardList />

                {/* payments and spending */}
                <section className="two-col">
                    <UpcomingPayments />
                    <SpendingOverview />
                </section>

                <Footer />
            </main>
        </div>
    );
}

export default App;
