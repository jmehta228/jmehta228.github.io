import ContactForm from "../components/ContactForm.jsx";

export default function TasteSearchProject() {
    return (
        <main id="main">

        <section className="detail-head" aria-labelledby="page-h">
            <div className="container">
                <a className="breadcrumb mono" href="/projects"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m6-6-6 6 6 6"/></svg> Back to Projects</a>
                <div className="section-head reveal">
            <p className="eyebrow"><b>01</b> Project</p>
            <h1 id="page-h">TasteSearch</h1>
            <p className="lede">An iOS app for finding restaurants by dish or craving</p>
        </div>
                <ul className="pill-list" aria-label="Technologies"><li className="pill">Swift</li><li className="pill">SwiftUI</li><li className="pill">SwiftData</li><li className="pill">Google Places API</li><li className="pill">Supabase</li><li className="pill">PostgreSQL</li><li className="pill">Row Level Security</li><li className="pill">NaturalLanguage</li><li className="pill">Apple Foundation Models</li><li className="pill">MapKit</li><li className="pill">CoreLocation</li><li className="pill">Swift Testing</li><li className="pill">GitHub Actions</li><li className="pill">SwiftLint</li></ul>
                <div className="detail-actions">
                    <a className="btn btn--primary" href="https://github.com/jmehta228/TasteSearch" target="_blank" rel="noopener noreferrer" aria-label="View TasteSearch source code on GitHub (opens in a new tab)">View on GitHub <svg className="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
                </div>
            </div>
        </section>
        <section className="detail">
            <div className="container grid">
                <dl className="detail-aside c-3 reveal">
                    <div><dt className="mono">Platform</dt><dd>iOS 18.5+ (AI features on iOS 26+)</dd></div>
                    <div><dt className="mono">Interface</dt><dd>SwiftUI, no third-party Swift packages</dd></div>
                    <div><dt className="mono">Backend</dt><dd>Supabase Auth &amp; Postgres</dd></div>
                    <div><dt className="mono">Tests</dt><dd>About 60 unit tests with Swift Testing</dd></div>
                </dl>
                <div className="detail-main c-9">
                    <section aria-labelledby="overview-heading" className="reveal">
                        <h2 id="overview-heading">Overview</h2>
                        <p>Type something like “birria tacos”, pick a location, and TasteSearch returns nearby restaurants filtered by dietary needs, price, and whether they are open. Results can be grouped by cuisine or shown on a map. The goal is to search by what you want to eat, not just by restaurant name or category.</p>
                        <p>The app is built entirely in SwiftUI with no third-party Swift packages. Restaurant data comes from the Google Places API, accounts and sync run on Supabase, and the language features run on the device with Apple's frameworks, so review text is never sent to a third-party AI service.</p>
                    </section>
                    <section aria-labelledby="features-heading">
                        <h2 id="features-heading" className="reveal">Features</h2>
                        <div className="feature-grid"><article className="card reveal" style={{"--d": "0ms"}}><div className="card__body"><h3>Dish-first search</h3><p>Natural queries are cleaned up (“i'm looking for birria tacos near me” becomes “birria tacos”) and searched with Google Places, then ranked by relevance, rating, reviews, distance, or hidden gems.</p></div></article><article className="card reveal" style={{"--d": "80ms"}}><div className="card__body"><h3>Smart filters</h3><p>Dietary needs (halal, kosher, vegetarian, vegan, gluten-free, dairy-free, nut-free, healthy), price range, cuisine, open now, and search radius.</p></div></article><article className="card reveal" style={{"--d": "0ms"}}><div className="card__body"><h3>Flexible views</h3><p>See results as a list, grouped by cuisine, or on a map. Restaurant pages add reviews, phone, website, directions, and a summary of what reviewers say.</p></div></article><article className="card reveal" style={{"--d": "80ms"}}><div className="card__body"><h3>Accounts and favorites</h3><p>Sign in with email or username. Favorites and private notes are stored with SwiftData and sync across devices through Supabase.</p></div></article><article className="card reveal" style={{"--d": "0ms"}}><div className="card__body"><h3>Friends</h3><p>Add friends by username and browse each other's favorite restaurants.</p></div></article><article className="card reveal" style={{"--d": "80ms"}}><div className="card__body"><h3>Group Swipe and Date Night</h3><p>Swipe through restaurants with friends in a shared session using a join code or invite link, and get a ranked list of group matches. Date Night plans an outing from a plain-language request.</p></div></article></div>
                    </section>
                    <section aria-labelledby="architecture-heading" className="reveal">
                        <h2 id="architecture-heading">Architecture</h2>
                        <dl className="spec-list"><div><dt className="mono">UI</dt><dd>SwiftUI for iOS 18.5+, with a custom design system (glassmorphic cards, animated gradients, dark and light themes).</dd></div><div><dt className="mono">State</dt><dd>Plain ObservableObject managers for auth, favorites, friends, and theme, injected at the app root.</dd></div><div><dt className="mono">Local storage</dt><dd>SwiftData for favorites and search history, Keychain for the session, and UserDefaults for preferences.</dd></div><div><dt className="mono">Backend</dt><dd>Supabase Auth and Postgres, called directly over REST with URLSession instead of the SDK. Row Level Security protects each user's data, and SQL functions handle group sessions.</dd></div><div><dt className="mono">On-device AI</dt><dd>The NaturalLanguage framework and a bundled dish database and food lexicon parse queries and categorize cuisines. Apple Foundation Models (iOS 26+) power review summaries and dish suggestions.</dd></div><div><dt className="mono">Maps and location</dt><dd>MapKit and CoreLocation for the map view, distance sorting, and directions.</dd></div></dl>
                    </section>
                    <section aria-labelledby="quality-heading" className="reveal">
                        <h2 id="quality-heading">Testing and delivery</h2>
                        <p>About 60 unit tests written with Swift Testing cover search filters, the dish database, the food lexicon, cuisine mapping, group swiping, and Supabase decoding, and they need no network or API keys. GitHub Actions runs SwiftLint, Gitleaks secret scanning, repository hygiene checks, and a build on every push and pull request. Documentation for each subsystem lives in the repository's docs folder.</p>
                    </section>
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
