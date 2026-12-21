import { useLocation } from "react-router";
import { toggleTheme, useTheme } from "../theme.js";
import { navFor } from "../routes.js";

// Site header + mobile menu. Menu / palette state lives in Layout.
export default function Header({ menuOpen, setMenuOpen, onOpenPalette }) {
    const { pathname } = useLocation();
    const active = navFor(pathname);
    const theme = useTheme();
    const cur = (p) => (active === p ? { "aria-current": "page" } : {});
    return (
        <header className="site-header">
    <div className="container">
        <div className="site-header__bar">
            <a className="brand" href="/" aria-label="Jaisal Mehta">
                <span className="brand__mark" aria-hidden="true">JM</span>
                <span className="brand__name">Jaisal Mehta</span>
            </a>
            <nav className="nav" aria-label="Main">
                <ul className="nav__list"><li><a className="nav__link" href="/projects" {...cur("/projects")}><span className="nav__num">01</span>Projects</a></li><li><a className="nav__link" href="/certifications" {...cur("/certifications")}><span className="nav__num">02</span>Certifications</a></li><li><a className="nav__link" href="/resume" {...cur("/resume")}><span className="nav__num">03</span>Resume</a></li></ul>
            </nav>
            <div className="header-actions">
                <button className="search-btn" type="button" onClick={onOpenPalette} aria-label="Search and navigate (Command K)">
                    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span><span className="kbd" aria-hidden="true">⌘K</span>
                </button>
                <button className="icon-btn search-icon-btn" type="button" onClick={onOpenPalette} aria-label="Search and navigate"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
                <button className="icon-btn theme-toggle" type="button" onClick={toggleTheme} aria-label={theme ? (theme === "light" ? "Switch to dark theme" : "Switch to light theme") : "Switch theme"} aria-pressed={theme ? theme === "light" : undefined}><svg className="icon icon--sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg className="icon icon--moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
                <button className="icon-btn menu-btn" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label="Menu"><svg className="icon icon--menu" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg className="icon icon--close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
            </div>
        </div>
        <nav className={"mobile-nav" + (menuOpen ? " open" : "")} id="mobile-nav" aria-label="Mobile">
            <a className="mobile-nav__link" href="/projects" {...cur("/projects")}><span className="mono">01</span>Projects</a><a className="mobile-nav__link" href="/certifications" {...cur("/certifications")}><span className="mono">02</span>Certifications</a><a className="mobile-nav__link" href="/resume" {...cur("/resume")}><span className="mono">03</span>Resume</a>
            <div className="mobile-nav__cta">
                <a className="btn" href="/assets/docs/Jaisal-Mehta-Resume.pdf" target="_blank" rel="noopener">Resume <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/></svg></a>
            </div>
        </nav>
    </div>
</header>
    );
}
