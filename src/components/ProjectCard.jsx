import { useLayoutEffect, useRef, useState } from "react";

const ExternalIcon = () => (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

// One project card. The description is line-clamped in CSS; "Read more" only
// shows when the text is actually cut off.
export default function ProjectCard({ project, index, delay, level = 2, revealed = false, hidden = false }) {
    const Heading = `h${level}`;
    const descRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [clamped, setClamped] = useState(true);

    useLayoutEffect(() => {
        const el = descRef.current;
        if (el) setClamped(el.scrollHeight > el.clientHeight + 1);
    }, []);

    const link = project.external ? (
        <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.ariaLabel}>
            {project.title}
            <ExternalIcon />
        </a>
    ) : (
        <a href={project.href} aria-label={project.ariaLabel}>{project.title}</a>
    );

    return (
        <article
            className={"card project-card reveal" + (revealed ? " in" : "")}
            style={{ "--d": delay }}
            data-cats={project.cats.join(" ")}
            hidden={hidden}
        >
            <div className="thumb" aria-hidden="true">
                <span className="thumb__idx mono">{String(index).padStart(2, "0")}</span>
                <span className="thumb__cat mono">{project.cat}</span>
                <span className="thumb__mono">{project.mono}</span>
            </div>
            <div className="card__body">
                <Heading className="project-card__title">{link}</Heading>
                <div ref={descRef} className={"project-card__desc" + (open ? " open" : "")}>
                    {project.desc.map((p, i) => <p key={i}>{p}</p>)}
                </div>
                <button className="more" type="button" aria-expanded={open} hidden={!clamped} onClick={() => setOpen(!open)}>
                    {open ? "Show less" : "Read more"}
                </button>
                <ul className="pill-list" aria-label="Technologies">
                    {project.pills.map((p) => <li className="pill" key={p}>{p}</li>)}
                </ul>
            </div>
        </article>
    );
}
