function Header({ title, userName }) {
    const letter = userName ? userName[0].toUpperCase() : '?';

    return (
        <header>
            <h1 className="subtitle">{title}</h1>
            <span className="avatar">{letter}</span>
        </header>
    );
}

export default Header;
