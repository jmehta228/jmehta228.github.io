import { useState } from "react";
import ProjectCard from "./ProjectCard.jsx";
import projects from "../data/projects.json";

const FILTERS = [
    ["all", "All"],
    ["mobile", "Mobile"],
    ["fullstack", "Full-stack"],
    ["ai", "AI / ML"],
    ["data", "Data"],
    ["systems", "Systems"],
    ["game dev", "Game Dev"]
];

// Category filter buttons, result count and the card grid for the Projects page.
export default function ProjectsGrid() {
    const [filter, setFilter] = useState("all");
    const [touched, setTouched] = useState(false);
    const matches = (p) => filter === "all" || p.cats.includes(filter);
    const shown = projects.filter(matches).length;

    return (
        <>
            <div className="filters" role="group" aria-label="Filter projects by category">
                {FILTERS.map(([key, label]) => (
                    <button
                        key={key}
                        className="filter"
                        type="button"
                        aria-pressed={filter === key}
                        onClick={() => { setFilter(key); setTouched(true); }}
                    >
                        {label}
                    </button>
                ))}
                <span className="filters__count mono" role="status" aria-live="polite">
                    {shown} {shown === 1 ? "project" : "projects"}
                </span>
            </div>
            <div className="card-grid">
                {projects.map((p, i) => (
                    <ProjectCard
                        key={p.title}
                        project={p}
                        index={i + 1}
                        delay={p.delay}
                        revealed={touched && matches(p)}
                        hidden={!matches(p)}
                    />
                ))}
            </div>
        </>
    );
}
