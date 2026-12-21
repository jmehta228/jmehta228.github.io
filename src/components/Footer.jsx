export default function Footer() {
    return (
        <footer className="site-footer">
    <div className="container">
        <div className="site-footer__top">
            <div>
                <a className="brand" href="/" aria-label="Jaisal Mehta"><span className="brand__mark" aria-hidden="true">JM</span><span>Jaisal Mehta</span></a>
                <p className="site-footer__tag">Computer Science graduate building full-stack, data and AI projects.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
                <h2 className="mono">Pages</h2>
                <a href="/">Home</a><a href="/projects">Projects</a><a href="/certifications">Certifications</a><a href="/resume">Resume</a><a href="/assets/docs/Jaisal-Mehta-Resume.pdf" target="_blank" rel="noopener">Resume (PDF)</a>
            </nav>
            <nav className="footer-nav" aria-label="Social">
                <h2 className="mono">Elsewhere</h2>
                <a href="https://github.com/jmehta228" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/jaisal-mehta/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="mailto:mehtajaisal05@gmail.com">Email</a>
            </nav>
        </div>
        <div className="site-footer__bottom">
            <span>© 2022 Mehta Software Development. All Rights Reserved.</span>
            <a href="#top">Back to top ↑</a>
        </div>
    </div>
</footer>
    );
}
