// Mission select project deck: every project is a selectable card that opens the project homepage
// in a new tab. A project with no public URL renders as a plain card with no code, no badge and no link
// affordance, so nothing on the card claims a destination that does not exist. The third detail row is
// labelled for the active role: a research interest on research cards, a plain topic everywhere else.

import type { CSSProperties } from 'react';
import { uiCopy } from '../copy/uiCopy';
import { isPendingUrl } from '../cv/links';
import type { ProjectEntry, RoleId } from '../cv/types';
import { ArrowUpRightIcon } from './icons';

export interface MissionDeckProps {
  role: RoleId;
  projects: ProjectEntry[];
}

export function MissionDeck({ role, projects }: MissionDeckProps) {
  const interestLabel =
    role === 'research' ? uiCopy.deck.researchInterestLabel : uiCopy.deck.topicLabel;

  return (
    <ol className="deck" data-role={role}>
      {projects.map((project, index) => {
        const pending = isPendingUrl(project.url);
        const body = (
          <>
            {pending ? null : (
              <span className="mission-top">
                <span className="mission-status">{uiCopy.deck.live}</span>
              </span>
            )}
            <h3 className="mission-name">{project.name}</h3>
            <p className="mission-thesis">{project.thesis}</p>
            <dl className="mission-telemetry">
              <div className="mission-row">
                <dt>{uiCopy.deck.techLabel}</dt>
                <dd>{project.tech.join(' · ')}</dd>
              </div>
              <div className="mission-row">
                <dt>{uiCopy.deck.outcomeLabel}</dt>
                <dd>{project.outcome}</dd>
              </div>
              <div className="mission-row">
                <dt>{interestLabel}</dt>
                <dd>{project.surface}</dd>
              </div>
            </dl>
            {pending ? null : (
              <span className="mission-go" aria-hidden="true">
                {uiCopy.deck.openAction}
                <ArrowUpRightIcon />
              </span>
            )}
            <span className="mission-scan" aria-hidden="true" />
          </>
        );

        return (
          <li key={project.id} className="deck-cell" style={{ '--i': index } as CSSProperties}>
            {pending ? (
              <article className="mission is-pending">{body}</article>
            ) : (
              <a className="mission" href={project.url} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}
