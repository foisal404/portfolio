"use client";

import { getCalApi } from "@calcom/embed-react";
import { useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import type contactData from "../../../data/contact.json";
import CloseIcon from "../close-icon";
import { sendContactMessage, type ContactResult } from "../../actions/send-contact-message";

export default function ConnectCard({ content }: { content: typeof contactData.ui }) {
  const { links, booking, form: formCopy } = content;
  const { fields } = formCopy;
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

  async function openBooking(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const url = new URL(event.currentTarget.href);
    if (url.origin !== "https://cal.com" && url.origin !== "https://app.cal.com") return;

    event.preventDefault();
    const cal = await getCalApi({ namespace: "portfolio-booking" });
    cal("modal", {
      calLink: url.pathname.slice(1),
      config: { ...Object.fromEntries(url.searchParams), theme: "dark" },
    });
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
      setResult({ ok: false, message: formCopy.messages.failure });
    } finally {
      setPending(false);
    }
  }

  const bookingContent = (
    <>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 10h18m-14 5h4" />
      </svg>
      {booking.label}
    </>
  );

  return (
    <section id="contact" className="card connect">
      <h2 className="label muted">{content.heading}</h2>
      <div className="socials">
        <a className="tile" href={links.github.href} target="_blank" rel="noopener noreferrer" aria-label={links.github.label} title={links.github.label}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.028 1.53 1.028.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.951-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.268 2.75 1.026a9.564 9.564 0 0 1 5.005 0c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.748 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
        </a>
        <a className="tile" href={links.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label={links.linkedin.label} title={links.linkedin.label}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.28V10.2H10.2v8.3h2.84v-4.9a1.4 1.4 0 0 1 2.8 0v4.9h2.66M6.88 8.56a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36m1.39 9.94v-8.3H5.5v8.3h2.77Z" />
          </svg>
        </a>
        <button type="button" className="tile contact-trigger" aria-label={content.contactLabel} title={content.contactLabel} aria-haspopup="dialog" onClick={(event) => openContact(event)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </button>
        <a
          href={links.cv.href}
          className="tile"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={links.cv.label}
          title={links.cv.label}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" />
          </svg>
        </a>
      </div>
      {booking.href ? (
        <a className="book" href={booking.href} target="_blank" rel="noopener noreferrer" onClick={openBooking}>
          {bookingContent}
        </a>
      ) : (
        <button type="button" className="book contact-trigger" aria-haspopup="dialog" onClick={(event) => openContact(event, booking.subject)}>
          {bookingContent}
        </button>
      )}

      <dialog ref={dialog} className="contact-dialog" aria-labelledby={headingId} onClose={() => opener.current?.focus()}>
        <div className="row">
          <h2 id={headingId} className="card-title">{formCopy.heading}</h2>
          <button
            className="tile contact-close"
            type="button"
            aria-label={formCopy.closeLabel}
            title={formCopy.closeLabel}
            onClick={() => dialog.current?.close()}
          >
            <CloseIcon />
          </button>
        </div>
        <form className="contact-form" onSubmit={submitContact} aria-busy={pending}>
          <div className="contact-form-row">
            <label>
              {fields.name.label}
              <input name="name" autoComplete="name" maxLength={fields.name.maxLength} required />
            </label>
            <label>
              {fields.email.label}
              <input name="email" type="email" autoComplete="email" maxLength={fields.email.maxLength} required />
            </label>
          </div>
          <label>
            {fields.subject.label}
            <input name="subject" value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={fields.subject.maxLength} required />
          </label>
          <label>
            {fields.message.label}
            <textarea name="message" rows={fields.message.rows} maxLength={fields.message.maxLength} required />
          </label>
          {result && (
            <p className="contact-result" role={result.ok ? "status" : "alert"}>{result.message}</p>
          )}
          <button type="submit" className="book contact-submit" disabled={pending}>
            {pending ? formCopy.pendingLabel : formCopy.submitLabel}
          </button>
        </form>
      </dialog>
    </section>
  );
}
