"use client";

import { useId, useRef, type ReactNode } from "react";
import CloseIcon from "../close-icon";

export default function TechnologyMore({ children }: { children: ReactNode }) {
  const headingId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <li>
      <button
        ref={trigger}
        type="button"
        className="tile technology-tile technology-more"
        aria-label="More skills"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <svg aria-hidden="true" className="technology-icon" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="5" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="19" cy="12" r="1.6" />
        </svg>
        <span className="technology-name">More</span>
      </button>

      <dialog
        ref={dialog}
        className="technology-dialog"
        aria-labelledby={headingId}
        onClose={() => trigger.current?.focus()}
      >
        <div className="row technology-dialog-header">
          <h2 id={headingId} className="card-title">All skills</h2>
          <form method="dialog">
            <button type="submit" className="tile technology-dialog-close" aria-label="Close" title="Close">
              <CloseIcon />
            </button>
          </form>
        </div>
        <div className="technology-dialog-content" role="region" aria-label="Skills list" tabIndex={0}>
          {children}
        </div>
      </dialog>
    </li>
  );
}
