// Per-page metadata. Shared by the client (document.title etc. on navigation)
// and by scripts/prerender.mjs (the <head> of each static HTML file).
export const SITE = "https://jaisalkmehta.com";
export const OG_IMAGE = SITE + "/assets/img/og.jpg";

export const routes = [
    {
        "path": "/",
        "title": "Jaisal Mehta — Software Engineer",
        "description": "Jaisal Mehta — Computer Science graduate specializing in software engineering, data science, and full-stack development.",
        "ogType": "website",
        "nav": "",
        "file": "index"
    },
    {
        "path": "/projects",
        "title": "Projects — Jaisal Mehta",
        "description": "A showcase of Jaisal Mehta's technical projects: iOS, full-stack, AI/ML, data and systems work.",
        "ogType": "website",
        "nav": "/projects",
        "file": "projects"
    },
    {
        "path": "/resume",
        "title": "Resume — Jaisal Mehta",
        "description": "Resume of Jaisal Mehta: B.S. in Computer Science, Indiana University Bloomington. Professional experience at IBM (Watsonx.data / DataStax), education, technical projects and skills.",
        "ogType": "website",
        "nav": "/resume",
        "file": "resume"
    },
    {
        "path": "/certifications",
        "title": "Certifications — Jaisal Mehta",
        "description": "Professional certifications and achievements in technology: Microsoft, NVIDIA, AWS Educate and HackerRank.",
        "ogType": "website",
        "nav": "/certifications",
        "file": "certifications"
    },
    {
        "path": "/project/tastesearch",
        "title": "TasteSearch — Jaisal Mehta",
        "description": "TasteSearch is an iOS app for finding restaurants by dish or craving, built with SwiftUI, Google Places and Supabase.",
        "ogType": "article",
        "nav": "/projects",
        "file": "project/tastesearch"
    }
];

export const findRoute = (pathname) => {
    const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    return routes.find((r) => r.path === p);
};

// Which top-level nav item a path belongs to (project detail pages sit under Projects).
export const navFor = (pathname) => findRoute(pathname)?.nav ?? "";

export const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jaisal Mehta",
    url: SITE + "/",
    jobTitle: "Software Engineer",
    email: "mehtajaisal05@gmail.com",
    alumniOf: "Indiana University Bloomington",
    sameAs: ["https://github.com/jmehta228", "https://www.linkedin.com/in/jaisal-mehta/"],
};
