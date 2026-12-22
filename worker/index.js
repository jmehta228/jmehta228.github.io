/* global Response, URL, fetch, crypto */
// Cloudflare Worker: POST /api/contact -> email via Resend. Everything else is served from ./dist.
// Secret: RESEND_API_KEY (sending-only key). Vars: FROM, TO (see wrangler.jsonc).

const json = (body, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname !== "/api/contact") return env.ASSETS.fetch(request);
        if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

        const form = await request.formData();
        if (form.get("_honey")) return json({ ok: true }); // honeypot: pretend success to bots

        const name = String(form.get("name") || "").trim().slice(0, 200);
        const email = String(form.get("email") || "").trim().slice(0, 200);
        const message = String(form.get("message") || "").trim().slice(0, 5000);
        if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Invalid input" }, 400);

        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${env.RESEND_API_KEY}`,
                "Content-Type": "application/json",
                "Idempotency-Key": crypto.randomUUID(),
            },
            body: JSON.stringify({
                from: env.FROM,
                to: [env.TO],
                reply_to: email,
                subject: `New message from ${name.replace(/[\r\n]+/g, " ")}`,
                html: `<p><strong>${esc(name)}</strong> &lt;${esc(email)}&gt;</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
                text: `${name} <${email}>\n\n${message}`,
            }),
        });
        if (!res.ok) return json({ error: "Send failed" }, 502);
        return json({ ok: true });
    },
};
