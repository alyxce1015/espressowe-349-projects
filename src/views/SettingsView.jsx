function SettingsView({ userName, onChangeName }) {
    return (
        <section className="box">
            <div className="section-top">
                <div>
                    <h2>Settings</h2>
                    <p className="section-text">Personalize your dashboard.</p>
                </div>
            </div>

            <label className="field">
                <span>Display name</span>
                <input
                    type="text"
                    value={userName}
                    onChange={(e) => onChangeName(e.target.value)}
                    placeholder="Your name"
                />
            </label>
            <p className="note">Your avatar shows the first letter of your name.</p>
        </section>
    );
}

export default SettingsView;
