function Sidebar() {
    return (
        <aside className="sidebar">
            <a href="#" className="logo">
                <span className="logo-icon">e.</span>
                <span>espressowe</span>
            </a>

            <p className="nav-title">MENU</p>
            <nav>
                <a href="#" className="nav-link active"><span className="icon">⌂</span> Dashboard</a>
                <a href="#" className="nav-link"><span className="icon">▣</span> My Cards</a>
                <a href="#" className="nav-link"><span className="icon">↗</span> Transactions</a>
                <a href="#" className="nav-link"><span className="icon">◷</span> Payments</a>
                <a href="#" className="nav-link"><span className="icon">✧</span> Card Benefits</a>
            </nav>

            <div className="sidebar-footer">
                <p className="nav-title">PREFERENCES</p>
                <a href="#" className="nav-link"><span className="icon">⚙</span> Settings</a>
                <div className="tip">
                    <span className="tip-icon">☕</span>
                    <p><strong>Money, simplified.</strong><br />Less clutter. More clarity.</p>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
