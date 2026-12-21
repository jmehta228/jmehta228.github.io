import { Fragment, forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { toggleTheme } from "../theme.js";

const ACTIONS = [
    { group: "Actions", title: "Toggle theme", hint: "Light / Dark", run: toggleTheme },
    { group: "Actions", title: "Email me", hint: "Open mail app", href: "mailto:mehtajaisal05@gmail.com" },
    { group: "Actions", title: "Download resume", hint: "PDF", href: "/assets/docs/Jaisal-Mehta-Resume.pdf" },
];

// Command palette (⌘K / Ctrl+K). Layout opens it through the ref.
const Palette = forwardRef(function Palette({ onOpen }, ref) {
    const dlg = useRef(null);
    const input = useRef(null);
    const listEl = useRef(null);
    const navigate = useNavigate();
    const [items, setItems] = useState(null);
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        return (items || []).filter((i) => !q || `${i.title} ${i.hint || ""} ${i.keywords || ""}`.toLowerCase().includes(q));
    }, [items, query]);

    const open = useCallback(() => {
        const d = dlg.current;
        if (!d || d.open || typeof d.showModal !== "function") return;
        onOpen?.();
        d.showModal();
        setQuery("");
        setActive(0);
        input.current?.focus();
        if (!items) {
            fetch("/assets/js/search.json").then((r) => r.json()).then((d) => setItems(d.concat(ACTIONS))).catch(() => setItems(ACTIONS));
        }
    }, [items, onOpen]);

    useImperativeHandle(ref, () => ({ open }), [open]);

    useEffect(() => {
        const onKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                dlg.current?.open ? dlg.current.close() : open();
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    useEffect(() => {
        listEl.current?.querySelector(`#pi-${active}`)?.scrollIntoView({ block: "nearest" });
    }, [active, results]);

    function go(it) {
        dlg.current.close();
        if (it.run) it.run();
        else if (it.external) window.open(it.href, "_blank", "noopener");
        else if (it.href.startsWith("/") && !it.href.startsWith("/assets/")) navigate(it.href);
        else window.location.href = it.href;
    }

    function onKeyDown(e) {
        if (e.key === "ArrowDown") { e.preventDefault(); setActive(Math.min(active + 1, results.length - 1)); }
        else if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
        else if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active]); }
    }

    let last = "";
    return (
        <dialog ref={dlg} className="palette" id="palette" aria-label="Search and navigate"
            onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
            <div className="palette__input-row"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input ref={input} type="text" placeholder="Search pages, projects, certifications…" role="combobox" aria-expanded="true"
                    aria-controls="palette-list" aria-label="Search" autoComplete="off" spellCheck="false"
                    aria-activedescendant={results.length ? `pi-${active}` : undefined}
                    value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onKeyDown} />
            </div>
            <div className="palette__list" id="palette-list" role="listbox" aria-label="Results" ref={listEl}>
                {items && !results.length && <p className="palette__empty">No results</p>}
                {results.map((it, idx) => {
                    const group = it.group !== last ? <div className="palette__group mono" role="presentation">{it.group}</div> : null;
                    last = it.group;
                    return (
                        <Fragment key={it.group + it.title}>
                            {group}
                            <div className="palette__item" id={`pi-${idx}`} role="option" aria-selected={idx === active}
                                onClick={() => go(it)} onMouseMove={() => active !== idx && setActive(idx)}>
                                <span>{it.title}</span><small>{it.hint || ""}</small>
                            </div>
                        </Fragment>
                    );
                })}
            </div>
            <div className="palette__foot"><span>↑↓ navigate</span><span>↵ open</span><span>esc close</span></div>
        </dialog>
    );
});

export default Palette;
