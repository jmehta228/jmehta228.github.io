import ProjectCard from "./ProjectCard.jsx";
import projects from "../data/projects.json";

const FEATURED = ["TasteSearch", "SubTracker", "Brain Tumor Classification"];

export default function FeaturedProjects() {
    return (
        <div className="card-grid card-grid--3">
            {FEATURED.map((title, i) => (
                <ProjectCard
                    key={title}
                    project={projects.find((p) => p.title === title)}
                    index={i + 1}
                    delay={`${i * 90}ms`}
                    level={3}
                />
            ))}
        </div>
    );
}
