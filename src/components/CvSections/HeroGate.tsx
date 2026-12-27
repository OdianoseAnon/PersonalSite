// Hero band: name lockup, active position title with its role emblem, and one plain summary paragraph.
// The summary is stored as its two sentences and rendered joined with a single space, so the band reads as one
// paragraph. Answers "who is this" and "which role am I reading" before any scrolling happens; no keyword chips.

import { uiCopy } from '../../copy/uiCopy';
import { cvData } from '../../cv/cvData';
import type { RoleContent } from '../../modes/selectRoleContent';
import { RoleEmblem, RoleGlyph } from '../RoleEmblem';

export interface HeroGateProps {
  content: RoleContent;
}

export function HeroGate({ content }: HeroGateProps) {
  const { profile } = cvData;

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="eyebrow">
          {uiCopy.hero.eyebrowPrefix} {content.mode.eyebrow}
        </p>
        <h1 className="hero-name" id="hero-name">
          {profile.firstName} <span className="hero-last">{profile.lastName}</span>
        </h1>
        <p className="hero-role">
          <RoleGlyph role={content.mode.id} className="hero-role-glyph" />
          {content.mode.label}
        </p>
        <div className="hero-summary">
          <p className="hero-statement">{content.summary.join(' ')}</p>
        </div>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#projects">
            {uiCopy.hero.projectsAction}
          </a>
          <a className="btn btn-ghost" href="#education">
            {uiCopy.hero.cvAction}
          </a>
        </div>
      </div>

      <RoleEmblem role={content.mode.id} label={content.mode.label} />
    </section>
  );
}
