// Experience band: primary student employment and research first, independent study disclosed behind a slot.
// Primary rows stay scannable in seconds; the ordering between them comes from the role selector.

import { uiCopy } from '../../copy/uiCopy';
import type { ExperienceEntry } from '../../cv/types';
import type { RoleContent } from '../../modes/selectRoleContent';
import { CvSection } from '../CvSection';
import { RevealSlot } from '../RevealSlot';

export interface ExperienceSectionProps {
  content: RoleContent;
}

function ExperienceRow({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="xp">
      <header className="xp-head">
        <h3 className="xp-role">{entry.role}</h3>
        <p className="xp-org">{entry.org}</p>
        <p className="xp-dates">
          <time>{entry.start}</time> to {entry.end === 'Present' ? 'Present' : <time>{entry.end}</time>}
        </p>
      </header>
      <p className="xp-summary">{entry.summary}</p>
      <ul className="xp-bullets">
        {entry.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <CvSection
      id="experience"
      label={uiCopy.sections.experience}
      meta={uiCopy.sections.experienceMeta}
    >
      <div className="xp-stack">
        {content.experiencePrimary.map((entry) => (
          <ExperienceRow key={entry.id} entry={entry} />
        ))}
      </div>

      {content.experienceSecondary.length > 0 ? (
        <div className="slot-row">
          <RevealSlot label={uiCopy.sections.independentLabel} reveal>
            <div className="xp-stack">
              {content.experienceSecondary.map((entry) => (
                <ExperienceRow key={entry.id} entry={entry} />
              ))}
            </div>
          </RevealSlot>
        </div>
      ) : null}
    </CvSection>
  );
}
