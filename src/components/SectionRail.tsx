// Section jump rail: a fixed one-click menu for the five recruiter bands, independent of vertical scrolling.
// The active band is tracked with IntersectionObserver; without it the rail still works as plain anchors.
'use client';

import { useEffect, useState } from 'react';
import { uiCopy } from '../copy/uiCopy';

export const RAIL_SECTIONS = [
  { id: 'education', label: uiCopy.sections.education },
  { id: 'experience', label: uiCopy.sections.experience },
  { id: 'projects', label: uiCopy.sections.projects },
  { id: 'publications', label: uiCopy.sections.publications },
  { id: 'skills', label: uiCopy.sections.skills },
] as const;

export function SectionRail() {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const nodes = RAIL_SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (node): node is HTMLElement => node !== null,
    );
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="rail" aria-label={uiCopy.sections.railLabel}>
      <ul className="rail-list">
        {RAIL_SECTIONS.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <a
                className={`rail-link${isActive ? ' is-active' : ''}`}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="rail-label">{section.label}</span>
                <span className="rail-mark" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
