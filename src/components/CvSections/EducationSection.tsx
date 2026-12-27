// Education band: degree, minor, role-weighted concentration, plus disclosed honours terms and coursework.
// Honours and coursework are secondary-order detail and stay behind RevealSlot until hovered, focused or pinned.

import { uiCopy } from '../../copy/uiCopy';
import { cvData } from '../../cv/cvData';
import type { RoleContent } from '../../modes/selectRoleContent';
import { CvSection } from '../CvSection';
import { RevealSlot } from '../RevealSlot';

export interface EducationSectionProps {
  content: RoleContent;
}

export function EducationSection({ content }: EducationSectionProps) {
  const edu = cvData.education;

  return (
    <CvSection
      id="education"
      label={uiCopy.sections.education}
      meta={
        <>
          <time dateTime={edu.start}>{edu.start}</time> to <time dateTime="2027-05">{edu.expected}</time>
        </>
      }
    >
      <div className="edu-grid">
        <div className="edu-lead">
          <h3 className="edu-school">{edu.institution}</h3>
          <p className="edu-degree">
            {edu.degree} · minor in {edu.minor}
          </p>
          <ul className="concentration-row" aria-label="Concentrations in role order">
            {content.concentrations.map((concentration, position) => (
              <li
                key={concentration.label}
                className={`concentration${position === 0 ? ' is-focus' : ''}`}
              >
                {concentration.label}
              </li>
            ))}
          </ul>
        </div>

        <dl className="edu-stats">
          <div className="edu-stat">
            <dt>GPA</dt>
            <dd>
              {edu.gpa} <span className="edu-stat-sub">/ {edu.gpaScale}</span>
            </dd>
          </div>
          <div className="edu-stat">
            <dt>Graduating</dt>
            <dd>{edu.expected}</dd>
          </div>
        </dl>
      </div>

      <div className="slot-row">
        <RevealSlot
          label={uiCopy.sections.courseworkLabel}
          hint={uiCopy.sections.courseworkHint(
            content.coursework.length,
            edu.coursework.length,
            content.mode.shortLabel,
          )}
          reveal
        >
          <ul className="course-list">
            {content.coursework.map((item) => (
              <li key={item.id} className="course">
                <span className="course-code">{item.code}</span>
                <span className="course-title">{item.title}</span>
              </li>
            ))}
          </ul>
        </RevealSlot>

        <RevealSlot
          label={uiCopy.sections.honoursLabel}
          hint={uiCopy.sections.honoursHint(content.honours.length)}
          reveal
        >
          <ul className="honour-list">
            {content.honours.map((honour) => (
              <li key={honour.label} className="honour">
                <span className="honour-label">{honour.label}</span>
                <span className="honour-detail">{honour.detail}</span>
              </li>
            ))}
          </ul>
        </RevealSlot>
      </div>
    </CvSection>
  );
}
