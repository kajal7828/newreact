function Header() {
    return (
        <header className="header">
            <div className="header-container">

                <a href="#" className="brand">
                    <span className="brand-icon">B</span>
                    <span>BlogSpace<span className="dot">.</span></span>
                </a>

                <nav className="navigation">
                    <a href="#home" className="nav-active">Home</a>
                    <a href="#blog">Articles</a>
                    <a href="#create">Write a Blog</a>
                </nav>

                <a href="#create" className="header-btn">
                    Start Writing <span>↗</span>
                </a>

            </div>
        </header>
    );
}

export default Header;
