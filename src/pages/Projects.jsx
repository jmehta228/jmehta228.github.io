import ContactForm from "../components/ContactForm.jsx";
import ProjectsGrid from "../components/ProjectsGrid.jsx";

export default function Projects() {
    return (
        <main id="main">

        <section className="page-head" aria-labelledby="page-h">
            <div className="container">
                <div className="section-head reveal">
            <p className="eyebrow"><b>01</b> Projects</p>
            <h1 id="page-h">My Projects</h1>
            <p className="lede">A showcase of my technical projects and development work.</p>
        </div>
            </div>
        </section>
        <section className="section--tight section" style={{"paddingTop": "var(--s-6)"}}>
            <div className="container">
                <ProjectsGrid />
            </div>
        </section>
        <section className="section" id="contact" aria-labelledby="cta-h">
        <div className="container">
            <div className="cta reveal">
                <div className="grid">
                    <div className="c-5">
                        <p className="eyebrow"><b>04</b> Contact</p>
                        <h2 id="cta-h">Have a project idea?</h2>
                        <p className="cta__lead">Feel free to contact me if you have any questions or would like to collaborate on a project!</p>
                        <div className="cta__links">
                            <a className="cta__mail" href="mailto:mehtajaisal05@gmail.com">mehtajaisal05@gmail.com</a>
                            <div className="socials">
        <a className="icon-btn" href="https://github.com/jmehta228" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/></svg></a>
        <a className="icon-btn" href="https://www.linkedin.com/in/jaisal-mehta/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg></a>
        <a className="icon-btn" href="mailto:mehtajaisal05@gmail.com" aria-label="Email Jaisal Mehta"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
    </div>
                        </div>
                    </div>
                    <div className="c-7">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    </section>

    </main>
    );
}
