// Contact drawer: native <dialog> opened from an icon only navbar trigger. One row per verified destination:
// Outlook Web compose first with a mail app fallback, then the LinkedIn and GitHub profiles, then a copyable
// LinkedIn note so a visitor can paste it into Connect or Message on the profile.
'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { uiCopy } from '../copy/uiCopy';
import { contactEmail, isPendingUrl, links } from '../cv/links';
import { CloseIcon, ContactIcon, CopyIcon, GitHubIcon, LinkedInIcon } from './icons';

interface ContactDialogProps {
  availability: string;
  location: string;
}

function Route({ label, href, icon, external }: { label: string; href: string; icon: ReactNode; external?: boolean }) {
  if (isPendingUrl(href)) {
    return (
      <span className="contact-route is-pending" aria-disabled="true">
        <span className="contact-route-icon">{icon}</span>
        <span className="contact-route-label">{label}</span>
      </span>
    );
  }
  return (
    <a
      className="contact-route"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="contact-route-icon">{icon}</span>
      <span className="contact-route-label">{label}</span>
      <span className="contact-route-state">{uiCopy.contact.stateOpen}</span>
    </a>
  );
}

export function ContactDialog({ availability, location }: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyNote = () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(uiCopy.contact.linkedinNote)
      .then(() => setCopied(true))
      .catch(() => setCopied(false));
  };

  return (
    <>
      <button
        type="button"
        className="icon-btn"
        aria-label={uiCopy.navbar.contactLabel}
        title={uiCopy.navbar.contactTooltip}
        onClick={() => dialogRef.current?.showModal()}
      >
        <ContactIcon />
      </button>

      <dialog
        ref={dialogRef}
        className="contact-dialog"
        aria-labelledby="contact-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="contact-panel">
          <header className="contact-head">
            <h2 id="contact-title">{uiCopy.contact.title}</h2>
            <button
              type="button"
              className="icon-btn"
              aria-label={uiCopy.contact.closeLabel}
              title={uiCopy.contact.closeTooltip}
              onClick={() => dialogRef.current?.close()}
            >
              <CloseIcon />
            </button>
          </header>
          <p className="contact-line">{availability}</p>
          <p className="contact-line contact-address">{contactEmail}</p>
          <p className="contact-line contact-line-muted">{uiCopy.contact.mutedLine(location)}</p>
          <ul className="contact-routes">
            <li>
              <Route
                label={uiCopy.contact.outlookRoute}
                href={links.outlook}
                icon={<ContactIcon />}
                external
              />
            </li>
            <li>
              <Route
                label={uiCopy.contact.mailtoRoute}
                href={links.mailto}
                icon={<ContactIcon />}
              />
            </li>
            <li>
              <Route
                label={uiCopy.contact.linkedinRoute}
                href={links.linkedin}
                icon={<LinkedInIcon />}
                external
              />
            </li>
            <li>
              <Route
                label={uiCopy.contact.githubRoute}
                href={links.github}
                icon={<GitHubIcon />}
                external
              />
            </li>
          </ul>
          <div className="contact-note">
            <p className="contact-note-text">{uiCopy.contact.linkedinNote}</p>
            <button type="button" className="contact-copy" onClick={copyNote}>
              <span className="contact-copy-icon" aria-hidden="true">
                <CopyIcon />
              </span>
              <span aria-live="polite">
                {copied ? uiCopy.contact.copyNoteDone : uiCopy.contact.copyNote}
              </span>
            </button>
            <p className="contact-line contact-line-muted">{uiCopy.contact.linkedinNoteHint}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
