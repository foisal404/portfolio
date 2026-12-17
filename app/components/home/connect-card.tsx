"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { sendContactMessage, type ContactResult } from "../../actions/send-contact-message";

export default function ConnectCard() {
  const headingId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [subject, setSubject] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);

  function openContact(event: MouseEvent<HTMLButtonElement>, initialSubject = "") {
    opener.current = event.currentTarget;
    setSubject(initialSubject);
    setResult(null);
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus();
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    setPending(true);
    setResult(null);
    try {
      const delivery = await sendContactMessage(new FormData(form));
      setResult(delivery);
      if (delivery.ok) {
        form.reset();
        setSubject("");
      }
    } catch {
      setResult({ ok: false, message: "Your message could not be sent. Please try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" className="card connect">
      <h2 className="label muted">Connect</h2>
      <div className="socials">
        <a className="tile" href="https://github.com/foisal404" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.028 1.53 1.028.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.951-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.268 2.75 1.026a9.564 9.564 0 0 1 5.005 0c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.748 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
        </a>
        <a className="tile" href="https://www.linkedin.com/in/ahmshagor/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.28V10.2H10.2v8.3h2.84v-4.9a1.4 1.4 0 0 1 2.8 0v4.9h2.66M6.88 8.56a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36m1.39 9.94v-8.3H5.5v8.3h2.77Z" />
          </svg>
        </a>
        <button type="button" className="tile contact-trigger" aria-label="Contact" title="Contact" aria-haspopup="dialog" onClick={(event) => openContact(event)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </button>
        <Link href="/experience" className="tile" aria-label="Work experience" title="Work experience">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" />
          </svg>
        </Link>
      </div>
      <button type="button" className="book contact-trigger" aria-haspopup="dialog" onClick={(event) => openContact(event, "Book a call")}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4m10-4v4M3 10h18m-14 5h4" />
        </svg>
        Book a Call
      </button>

      <dialog ref={dialog} className="contact-dialog" aria-labelledby={headingId} onClose={() => opener.current?.focus()}>
        <div className="row">
          <h2 id={headingId} className="card-title">Send a message</h2>
          <button className="tile contact-close" type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <form className="contact-form" onSubmit={submitContact} aria-busy={pending}>
          <div className="contact-form-row">
            <label>
              Name
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>
              Your email
              <input name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={150} required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} maxLength={3000} required />
          </label>
          {result && (
            <p className="contact-result" role={result.ok ? "status" : "alert"}>{result.message}</p>
          )}
          <button type="submit" className="book contact-submit" disabled={pending}>
            {pending ? "Sending…" : "Send message"}
          </button>
        </form>
      </dialog>
    </section>
  );
}
