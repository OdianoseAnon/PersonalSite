// Closing bands: the per mode capability matrix and the three sentence About Me paragraph for the active position.
// Both share one section shell so the page ends on the same typographic grammar it opened with.

import { uiCopy } from '../../copy/uiCopy';
import { cvData } from '../../cv/cvData';
import type { RoleContent } from '../../modes/selectRoleContent';
import { CvSection } from '../CvSection';

export interface SkillsSectionProps {
  content: RoleContent;
}

export function SkillsSection({ content }: SkillsSectionProps) {
  return (
    <CvSection id="skills" label={uiCopy.sections.skills}>
      <div className="skills">
        {content.skillGroups.map((group) => (
          <div key={group.id} className="skill-row">
            <h3 className="skill-label">{group.label}</h3>
            <ul className="skill-items">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </CvSection>
  );
}

export interface AboutSectionProps {
  content: RoleContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const { profile } = cvData;

  return (
    <CvSection id="about" label={uiCopy.sections.about} meta={profile.location}>
      <div className="about">
        <p className="about-note">{content.mode.roleFit}</p>
        <ul className="about-leadership">
          {profile.leadership.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </CvSection>
  );
}
