// Static prerender: writes one HTML file per route into dist/ so every page
// has real content for crawlers and loads instantly, then React hydrates it.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { routes } from "../src/routes.js";
import { headHtml } from "../src/head.js";

const dist = "dist";
const ssr = ".ssr";
const template = await readFile(join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(join(process.cwd(), ssr, "entry-server.js")).href);

for (const r of routes) {
    const html = template
        .replace("<!--app-head-->", headHtml(r))
        .replace("<!--app-html-->", render(r.path));
    const out = join(dist, r.file + ".html"); // /projects -> projects.html
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
    console.log("prerendered", r.path, "->", out);
}
await rm(ssr, { recursive: true, force: true });
