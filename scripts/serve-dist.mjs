// Tiny static server for dist/ that behaves like Cloudflare's asset hosting:
// /projects is served from projects.html. Used by the smoke tests and Lighthouse CI.
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "dist");
const port = Number(process.env.PORT || 4173);
const types = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
    ".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".pdf": "application/pdf", ".svg": "image/svg+xml",
};

http.createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    for (const candidate of [path, `${path}.html`, join(path, "index.html")]) {
        try {
            const file = join(root, candidate);
            if (!file.startsWith(root) || !(await stat(file)).isFile()) continue;
            res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
            return res.end(await readFile(file));
        } catch { /* try the next candidate */ }
    }
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found");
}).listen(port, () => console.log(`Serving dist/ on http://localhost:${port}`));
