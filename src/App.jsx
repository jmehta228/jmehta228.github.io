import { useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Palette from "./components/Palette.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import Resume from "./pages/Resume.jsx";
import Certifications from "./pages/Certifications.jsx";
import TasteSearchProject from "./pages/TasteSearchProject.jsx";
import NotFound from "./pages/NotFound.jsx";
import { applyHead } from "./head.js";
import { findRoute } from "./routes.js";
import { syncThemeColor } from "./theme.js";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fade-in on scroll for every .reveal element on the page.
function useReveal(pathname) {
    useEffect(() => {
        const els = [...document.querySelectorAll(".reveal:not(.in)")];
        if (!els.length) return;
        if (!("IntersectionObserver" in window) || reduceMotion()) {
            els.forEach((el) => el.classList.add("in"));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [pathname]);
}

// Pointer-following glow on cards (one delegated listener).
function useCardGlow() {
    useEffect(() => {
        if (!window.matchMedia("(hover: hover)").matches || reduceMotion()) return;
        const onMove = (e) => {
            const card = e.target.closest?.(".card");
            if (!card) return;
            const r = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - r.left}px`);
            card.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        document.addEventListener("pointermove", onMove);
        return () => document.removeEventListener("pointermove", onMove);
    }, []);
}

// Keep <title>/meta in step with the route, and scroll like a normal page load.
function useRouteEffects() {
    const { pathname, hash } = useLocation();
    const first = useRef(true);
    useEffect(() => {
        const route = findRoute(pathname);
        if (route) applyHead(route);
        if (first.current) { first.current = false; return; }
        const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
        else window.scrollTo(0, 0);
    }, [pathname, hash]);
}

// Internal <a href="/..."> links navigate client-side; everything else is left alone.
function useLinkInterception() {
    const navigate = useNavigate();
    useEffect(() => {
        const onClick = (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = e.target.closest?.("a[href]");
            if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
            const href = a.getAttribute("href");
            if (!href.startsWith("/") || href.startsWith("//") || href.startsWith("/assets/")) return;
            e.preventDefault();
            navigate(href);
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, [navigate]);
}

export default function App() {
    const { pathname } = useLocation();
    // The menu is open only for the page it was opened on, so navigating closes it.
    const [menuPath, setMenuPath] = useState(null);
    const menuOpen = menuPath === pathname;
    const setMenuOpen = (open) => setMenuPath(open ? pathname : null);
    const palette = useRef(null);
    const closeMenu = useCallback(() => setMenuPath(null), []);

    useReveal(pathname);
    useCardGlow();
    useRouteEffects();
    useLinkInterception();
    useEffect(() => { syncThemeColor(); }, []);
    useEffect(() => {
        const onKey = (e) => { if (e.key === "Escape") closeMenu(); };
        const onClick = (e) => { if (!e.target.closest(".site-header")) closeMenu(); };
        document.addEventListener("keydown", onKey);
        document.addEventListener("click", onClick);
        return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
    }, [closeMenu]);

    return (
        <>
            <a className="skip-link" href="#main">Skip to main content</a>
            <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} onOpenPalette={() => palette.current?.open()} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/project/tastesearch" element={<TasteSearchProject />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
            <Palette ref={palette} onOpen={closeMenu} />
        </>
    );
}
