import { useState } from "react";

const EMAIL = "mehtajaisal05@gmail.com";

// Contact form: posts to formsubmit.co via fetch.
export default function ContactForm() {
    const [status, setStatus] = useState("");
    const [sending, setSending] = useState(false);

    async function onSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        setSending(true);
        setStatus("Sending…");
        try {
            const r = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
            if (!r.ok) throw new Error();
            form.reset();
            setStatus("Thanks! Your message was sent.");
        } catch {
            setStatus(`Something went wrong. Please email ${EMAIL} directly.`);
        }
        setSending(false);
    }

    return (
        <form className="form" action={`https://formsubmit.co/ajax/${EMAIL}`} method="POST" onSubmit={onSubmit}>
            <div className="field"><label htmlFor="cf-name">Name</label><input type="text" id="cf-name" name="name" required autoComplete="name" /></div>
            <div className="field"><label htmlFor="cf-email">Email</label><input type="email" id="cf-email" name="email" required autoComplete="email" /></div>
            <div className="field"><label htmlFor="cf-message">Message</label><textarea id="cf-message" name="message" rows="5" required></textarea></div>
            <input type="hidden" name="_subject" value="New message from jaisalkmehta.com" />
            <input type="hidden" name="_template" value="table" />
            <input className="hp" type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <div className="form__row">
                <button className="btn btn--primary" type="submit" disabled={sending}>Send message <svg className="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9" /></svg></button>
                <p className="form__status" role="status" aria-live="polite">{status}</p>
            </div>
        </form>
    );
}
