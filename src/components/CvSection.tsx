// Section shell shared by every band of the CV: heading, optional meta line and hairline rule.
// Pure server component; the DOM order of sections never changes between role modes.

import type { ReactNode } from 'react';

export interface CvSectionProps {
  id: string;
  label: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function CvSection({ id, label, meta, children, className = '' }: CvSectionProps) {
  const headingId = `${id}-title`;

  return (
    <section className={`cv-section ${className}`.trim()} id={id} aria-labelledby={headingId}>
      <header className="section-head">
        <h2 className="section-title" id={headingId}>
          {label}
        </h2>
        {meta ? <p className="section-meta">{meta}</p> : null}
      </header>
      <div className="section-body">{children}</div>
    </section>
  );
}
