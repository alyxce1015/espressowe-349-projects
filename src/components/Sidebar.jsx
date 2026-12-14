const menuItems = [
    { id: 'dashboard', icon: '⌂', label: 'Dashboard' },
    { id: 'cards', icon: '▣', label: 'My Cards' },
    { id: 'transactions', icon: '↗', label: 'Transactions' },
    { id: 'payments', icon: '◷', label: 'Payments' },
    { id: 'benefits', icon: '✧', label: 'Card Benefits' },
];

function Sidebar({ view, onNavigate }) {
    // NAVIGATION: switch screen - tells App which screen to show (App's setView)
    // links stay <a> tags for the styling, but we stop the page from jumping
    function handleClick(e, id) {
        e.preventDefault();
        onNavigate(id);
    }

    // NAVIGATION: highlight active link - adds the "active" class to the current screen's link
    function linkClass(id) {
        return id === view ? 'nav-link active' : 'nav-link';
    }

    return (
        <aside className="sidebar">
            <a href="#" className="logo" onClick={(e) => handleClick(e, 'dashboard')}>
                <span className="logo-icon">e.</span>
                <span>espressowe</span>
            </a>

            <p className="nav-title">MENU</p>
            <nav>
                {/* map turns each menu item into a link */}
                {menuItems.map((item) => (
                    <a href="#" key={item.id} className={linkClass(item.id)} onClick={(e) => handleClick(e, item.id)}>
                        <span className="icon">{item.icon}</span> {item.label}
                    </a>
                ))}
            </nav>

            <div className="sidebar-footer">
                <p className="nav-title">PREFERENCES</p>
                <a href="#" className={linkClass('settings')} onClick={(e) => handleClick(e, 'settings')}>
                    <span className="icon">⚙</span> Settings
                </a>
            </div>
        </aside>
    );
}

export default Sidebar;
