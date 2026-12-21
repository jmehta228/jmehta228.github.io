import { useRef, useState } from "react";

const EMAIL = "mehtajaisal05@gmail.com";
const ACTION = `https://formsubmit.co/ajax/${EMAIL}`;

// Contact form: posts to formsubmit.co via fetch.
export default function ContactForm() {
    const [status, setStatus] = useState("");
    const [sending, setSending] = useState(false);
    const warmed = useRef(false);

    // Warm up the connection to formsubmit.co as soon as the visitor starts typing,
    // so the DNS/TLS handshake is done by the time they hit send.
    function warm() {
        if (warmed.current || typeof document === "undefined") return;
        warmed.current = true;
        const l = document.createElement("link");
        l.rel = "preconnect";
        l.href = "https://formsubmit.co";
        document.head.append(l);
    }

    // Optimistic send: clear the form and confirm instantly, deliver in the
    // background, and restore the visitor's text if delivery fails.
    async function onSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const saved = { name: data.get("name"), email: data.get("email"), message: data.get("message") };
        setSending(true);
        setStatus("Thanks! Your message is on its way.");
        form.reset();
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        try {
            const r = await fetch(ACTION, { method: "POST", headers: { Accept: "application/json" }, body: data, signal: ctrl.signal, keepalive: true });
            if (!r.ok) throw new Error();
            setStatus("Thanks! Your message was sent.");
        } catch {
            for (const k in saved) form.elements[k].value = saved[k];
            setStatus(`Something went wrong. Please email ${EMAIL} directly.`);
        }
        clearTimeout(timer);
        setSending(false);
    }

    return (
        <form className="form" action={ACTION} method="POST" onSubmit={onSubmit} onFocus={warm}>
            <div className="field"><label htmlFor="cf-name">Name</label><input type="text" id="cf-name" name="name" required autoComplete="name" /></div>
            <div className="field"><label htmlFor="cf-email">Email</label><input type="email" id="cf-email" name="email" required autoComplete="email" /></div>
            <div className="field"><label htmlFor="cf-message">Message</label><textarea id="cf-message" name="message" rows="5" required></textarea></div>
            <input type="hidden" name="_subject" value="New message from jaisalkmehta.com" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input className="hp" type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <div className="form__row">
                <button className="btn btn--primary" type="submit" disabled={sending}>Send message <svg className="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9" /></svg></button>
                <p className="form__status" role="status" aria-live="polite">{status}</p>
            </div>
        </form>
    );
}
