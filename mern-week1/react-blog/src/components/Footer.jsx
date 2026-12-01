
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div className="footer-brand">
                    <h2>BlogSpace<span>.</span></h2>
                    <p>
                        A place to explore ideas, share knowledge
                        and inspire creativity.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#">Home</a>
                    <a href="#blog">Articles</a>
                    <a href="#create">Write a Blog</a>
                </div>

                <div className="footer-social">
                    <h3>Connect With Us</h3>
                    <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 BlogSpace. All Rights Reserved.</p>
                <p>Made with React ❤️</p>
            </div>
        </footer>
    );
}

export default Footer;
