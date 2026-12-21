import ContactForm from "../components/ContactForm.jsx";
import FeaturedProjects from "../components/FeaturedProjects.jsx";

export default function Home() {
    return (
        <main id="main">

        <section className="hero" aria-labelledby="hero-h">
            <div className="container">
                <div className="grid">
                    <div className="hero__content">
                        <h1 className="hero__title reveal" id="hero-h" style={{"--d": "80ms"}}><span>Jaisal</span><span>Mehta</span></h1>
                        <p className="hero__role mono reveal" style={{"--d": "140ms"}}>Software engineer · Data &amp; AI</p>
                        <p className="hero__lead reveal" style={{"--d": "180ms"}}>Recent Computer Science graduate building full-stack, data and AI projects, from iOS apps to ETL pipelines.</p>
                        <div className="reveal" style={{"--d": "220ms"}}><ul className="pill-list" aria-label="Focus areas"><li className="pill">Full-stack Development</li><li className="pill">Data Science</li><li className="pill">Machine Learning</li><li className="pill">iOS</li></ul></div>
                        <div className="hero__actions reveal" style={{"--d": "260ms"}}>
                            <a className="btn btn--primary" href="/projects">View projects <svg className="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
                            <a className="btn" href="/assets/docs/Jaisal-Mehta-Resume.pdf" target="_blank" rel="noopener">Resume <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/></svg></a>
                            <div className="socials">
                                <a className="icon-btn" href="https://github.com/jmehta228" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/></svg></a>
                                <a className="icon-btn" href="https://www.linkedin.com/in/jaisal-mehta/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg></a>
                                <a className="icon-btn" href="mailto:mehtajaisal05@gmail.com" aria-label="Email Jaisal Mehta"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="section" aria-labelledby="work-h" style={{"paddingTop": "var(--s-4)"}}>
            <div className="container">
                <div className="section-head section-head--row">
                    <div className="reveal">
            <p className="eyebrow"><b>01</b> Selected work</p>
            <h2 id="work-h">Things I've built.</h2>
            
        </div>
                    <a className="btn reveal" href="/projects">All projects <svg className="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
                </div>
                <FeaturedProjects />
            </div>
        </section>

        <section className="section" aria-labelledby="about-h" id="about">
            <div className="container">
                <div className="section-head reveal">
                    <p className="eyebrow"><b>02</b> About</p>
                    <h2 id="about-h" className="sr-only">About</h2>
                </div>
                <div className="grid">
                    <p className="about-text c-7 reveal">Software Developer at IBM in San Jose, CA. I'm a recent graduate from Indiana University-Bloomington, with a B.S. Degree in Computer Science and minors in Business, Data Science, and Systems Engineering.</p>
                    <dl className="about-facts c-5 reveal" style={{"--d": "100ms"}}>
                        <div><dt className="mono">Education</dt><dd>B.S. Computer Science, Indiana University Bloomington, 2025</dd></div>
                        <div><dt className="mono">Minors</dt><dd>Business, Data Science, Systems Engineering</dd></div>
                        <div><dt className="mono">Resume</dt><dd><a className="accent" href="/assets/docs/Jaisal-Mehta-Resume.pdf" target="_blank" rel="noopener">Download PDF ↗</a> · <a className="accent" href="/resume">View online</a></dd></div>
                    </dl>
                </div>
            </div>
        </section>

        <section className="section" aria-labelledby="cap-h" style={{"paddingTop": "0"}}>
            <div className="container">
                <div className="section-head reveal">
            <p className="eyebrow"><b>03</b> Capabilities</p>
            <h2 id="cap-h">Tools, languages and interests.</h2>
            
        </div>
                <div className="cap-grid">
                <article className="card cap-card reveal" style={{"--d": "0ms"}}><div className="card__body">
                    <span className="mono cap-card__num">01</span>
                    <h3>Programming Languages</h3>
                    <ul className="pill-list" aria-label="Programming Languages"><li className="pill">Java</li><li className="pill">Python</li><li className="pill">C</li><li className="pill">SQL</li><li className="pill">Swift</li><li className="pill">R</li><li className="pill">HTML</li><li className="pill">CSS</li><li className="pill">JavaScript</li></ul>
                </div></article>
                <article className="card cap-card reveal" style={{"--d": "90ms"}}><div className="card__body">
                    <span className="mono cap-card__num">02</span>
                    <h3>Technologies & Tools</h3>
                    <ul className="pill-list" aria-label="Technologies & Tools"><li className="pill">Spring Boot</li><li className="pill">React</li><li className="pill">Angular</li><li className="pill">Node.js</li><li className="pill">Git</li><li className="pill">GitHub</li><li className="pill">MongoDB</li><li className="pill">MySQL Workbench</li><li className="pill">Jupyter</li><li className="pill">Kubernetes</li><li className="pill">Postman</li><li className="pill">IntelliJ IDEA</li><li className="pill">PyCharm</li><li className="pill">Xcode</li><li className="pill">Unix CLI</li></ul>
                </div></article>
                <article className="card cap-card reveal" style={{"--d": "180ms"}}><div className="card__body">
                    <span className="mono cap-card__num">03</span>
                    <h3>Interests</h3>
                    <ul className="pill-list" aria-label="Interests"><li className="pill">Computer Science</li><li className="pill">Software Engineering</li><li className="pill">Data Science</li><li className="pill">Quantitative Research/Development</li><li className="pill">Financial Technology</li><li className="pill">Healthcare Technology</li></ul>
                </div></article>
                </div>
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
