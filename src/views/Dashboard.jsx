import Stats from '../components/Stats.jsx';
import CardList from '../components/CardList.jsx';
import UpcomingPayments from '../components/UpcomingPayments.jsx';
import SpendingOverview from '../components/SpendingOverview.jsx';

function Dashboard({ cards, payments, onAddCard, onUpdateCard, onRemoveCard, onMarkPaid, onNavigate }) {
    return (
        <>
            {/* totals */}
            <Stats cards={cards} />

            {/* cards */}
            <CardList
                cards={cards}
                onAdd={onAddCard}
                onUpdate={onUpdateCard}
                onRemove={onRemoveCard}
                onViewAll={() => onNavigate('cards')}
            />

            {/* payments and spending */}
            <section className="two-col">
                <UpcomingPayments
                    payments={payments}
                    cards={cards}
                    onMarkPaid={onMarkPaid}
                    onViewAll={() => onNavigate('payments')}
                />
                <SpendingOverview cards={cards} />
            </section>
        </>
    );
}

export default Dashboard;
