export default function NotFound() {
    return (
        <main id="main">
            <section className="page-head" aria-labelledby="page-h">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow"><b>404</b> Not found</p>
                        <h1 id="page-h">Page not found</h1>
                        <p className="lede">That page doesn't exist. <a className="accent" href="/">Back to home</a></p>
                    </div>
                </div>
            </section>
        </main>
    );
}
