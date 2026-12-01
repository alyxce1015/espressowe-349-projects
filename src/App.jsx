function App() {
    return (
        <div className="wrapper">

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

            <main>

                <header>
                    <h1 className="subtitle">Here's what's happening with your cards.</h1>
                    <span className="avatar">A</span>
                </header>

                {/* totals */}
                <section className="stats">
                    <article className="stat">
                        <p className="stat-label">Total Credit Limit</p>
                        <h2>$24,800.00</h2>
                        <p className="stat-note">Across all your cards</p>
                        <span className="stat-icon">▤</span>
                    </article>

                    <article className="stat">
                        <p className="stat-label">Current Balance</p>
                        <h2>$3,245.80</h2>
                        <p className="stat-note">13.1% of total credit</p>
                        <div className="bar">
                            <div className="bar-fill" style={{ width: '13.1%' }}></div>
                        </div>
                    </article>

                    <article className="stat">
                        <p className="stat-label">Available Credit</p>
                        <h2>$21,554.20</h2>
                        <p className="stat-note good">Most of your credit is available</p>
                        <span className="stat-icon">✓</span>
                    </article>
                </section>

                {/* cards */}
                <section>
                    <div className="section-top">
                        <div>
                            <h2>My Cards</h2>
                            <p className="section-text">All your credit cards in one place.</p>
                        </div>
                        <a href="#" className="link">View all →</a>
                    </div>

                    <div className="cards">

                        <article className="card dark">
                            <div className="card-top">
                                <span className="bank">CHASE</span>
                                <span className="chip">▦</span>
                            </div>
                            <p className="card-name">Freedom Unlimited</p>
                            <p className="card-num">•••• •••• •••• 4821</p>
                            <div className="card-bottom">
                                <div>
                                    <span className="small-label">CURRENT BALANCE</span>
                                    <strong>$1,240.50</strong>
                                </div>
                                <span className="network">VISA</span>
                            </div>
                        </article>

                        <article className="card cream">
                            <div className="card-top">
                                <span className="bank">CHASE</span>
                                <span className="chip">▦</span>
                            </div>
                            <p className="card-name">Freedom Flex</p>
                            <p className="card-num">•••• •••• •••• 1936</p>
                            <div className="card-bottom">
                                <div>
                                    <span className="small-label">CURRENT BALANCE</span>
                                    <strong>$685.30</strong>
                                </div>
                                <span className="network">VISA</span>
                            </div>
                        </article>

                        <a href="#" className="add-card">
                            <span className="plus">+</span>
                            <strong>Add a credit card</strong>
                            <span>Keep all your cards together</span>
                        </a>

                    </div>
                </section>

                {/* payments and spending */}
                <section className="two-col">

                    <article className="box">
                        <div className="section-top">
                            <div>
                                <h2>Upcoming Payments</h2>
                                <p className="section-text">Stay ahead of your due dates.</p>
                            </div>
                            <a href="#" className="link">View all →</a>
                        </div>

                        <div className="payment">
                            <div className="date">
                                <span>OCT</span>
                                <strong>18</strong>
                            </div>
                            <div className="info">
                                <strong>Freedom Unlimited</strong>
                                <span>Minimum payment due</span>
                            </div>
                            <div className="amount">
                                <strong>$40.00</strong>
                                <span className="tag">Upcoming</span>
                            </div>
                        </div>

                        <div className="payment">
                            <div className="date">
                                <span>OCT</span>
                                <strong>24</strong>
                            </div>
                            <div className="info">
                                <strong>Freedom Flex</strong>
                                <span>Minimum payment due</span>
                            </div>
                            <div className="amount">
                                <strong>$25.00</strong>
                                <span className="tag">Upcoming</span>
                            </div>
                        </div>

                        <a href="#" className="box-link">See all payment dates →</a>
                    </article>

                    <article className="box">
                        <div className="section-top">
                            <div>
                                <h2>Spending Overview</h2>
                                <p className="section-text">Your current card balances.</p>
                            </div>
                        </div>

                        <div className="total">
                            <span>Total balance</span>
                            <strong>$3,245.80</strong>
                        </div>

                        <div className="row">
                            <div className="row-label">
                                <span className="dot brown"></span>
                                <span>Freedom Unlimited</span>
                                <strong>$1,240.50</strong>
                            </div>
                            <div className="bar">
                                <div className="bar-fill" style={{ width: '38.2%' }}></div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="row-label">
                                <span className="dot tan"></span>
                                <span>Freedom Flex</span>
                                <strong>$685.30</strong>
                            </div>
                            <div className="bar">
                                <div className="bar-fill tan" style={{ width: '21.1%' }}></div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="row-label">
                                <span className="dot gray"></span>
                                <span>Other cards</span>
                                <strong>$1,320.00</strong>
                            </div>
                            <div className="bar">
                                <div className="bar-fill gray" style={{ width: '40.7%' }}></div>
                            </div>
                        </div>

                        <p className="note">Demo data for display purposes only.</p>
                    </article>

                </section>

                <footer>
                    <span>© 2026 Espressowe</span>
                    <span>Simple finances, one cup at a time. ☕</span>
                </footer>

            </main>
        </div>
    );
}

export default App;
