const menuItems = [
    { id: 'dashboard', icon: '⌂', label: 'Dashboard' },
    { id: 'cards', icon: '▣', label: 'My Cards' },
    { id: 'transactions', icon: '↗', label: 'Transactions' },
    { id: 'payments', icon: '◷', label: 'Payments' },
    { id: 'benefits', icon: '✧', label: 'Card Benefits' },
];

function Sidebar({ view, onNavigate }) {
    // links stay <a> tags for the styling, but we stop the page from jumping
    function handleClick(e, id) {
        e.preventDefault();
        onNavigate(id);
    }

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
                <div className="tip">
                    <span className="tip-icon">☕</span>
                    <p><strong>Money, simplified.</strong><br />Less clutter. More clarity.</p>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
