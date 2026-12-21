import { SITE, OG_IMAGE, personSchema } from "./routes.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// <head> tags for one route, as a string (used at build time by prerender.mjs).
export function headHtml(r) {
    const url = SITE + r.path;
    const ld = r.path === "/" ? `\n    <script type="application/ld+json">${JSON.stringify(personSchema)}</script>` : "";
    return `<title>${esc(r.title)}</title>
    <meta name="description" content="${esc(r.description)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="${r.ogType}">
    <meta property="og:site_name" content="Jaisal Mehta">
    <meta property="og:title" content="${esc(r.title)}">
    <meta property="og:description" content="${esc(r.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${OG_IMAGE}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Jaisal Mehta — Software engineer">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(r.title)}">
    <meta name="twitter:description" content="${esc(r.description)}">
    <meta name="twitter:image" content="${OG_IMAGE}">${ld}`;
}

// Client-side navigation: keep <title> and the meta tags in step with the route.
export function applyHead(r) {
    const set = (sel, make, attr, value) => {
        let el = document.head.querySelector(sel);
        if (!el) { el = make(); document.head.appendChild(el); }
        el.setAttribute(attr, value);
    };
    const meta = (key, val) => () => { const m = document.createElement("meta"); m.setAttribute(key, val); return m; };
    const url = SITE + r.path;
    document.title = r.title;
    set('meta[name="description"]', meta("name", "description"), "content", r.description);
    set('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", url);
    for (const [prop, value] of [["og:type", r.ogType], ["og:title", r.title], ["og:description", r.description], ["og:url", url]])
        set(`meta[property="${prop}"]`, meta("property", prop), "content", value);
    for (const [name, value] of [["twitter:title", r.title], ["twitter:description", r.description]])
        set(`meta[name="${name}"]`, meta("name", name), "content", value);
    // Person JSON-LD belongs to the home page only.
    const ld = document.head.querySelector('script[type="application/ld+json"]');
    if (ld && r.path !== "/") ld.remove();
}
