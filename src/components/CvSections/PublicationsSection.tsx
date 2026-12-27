// Publications band: peer reviewed output with venue and status, and a link only when the paper has a URL.
// Secondary by design: one record, full title, venue line, one line scope, no abstraction walls.

import { uiCopy } from '../../copy/uiCopy';
import { isPendingUrl } from '../../cv/links';
import type { RoleContent } from '../../modes/selectRoleContent';
import { CvSection } from '../CvSection';
import { ArrowUpRightIcon } from '../icons';

export interface PublicationsSectionProps {
  content: RoleContent;
}

export function PublicationsSection({ content }: PublicationsSectionProps) {
  return (
    <CvSection
      id="publications"
      label={uiCopy.sections.publications}
      meta={uiCopy.sections.publicationsMeta}
    >
      {content.publications.map((publication) => {
        const pending = isPendingUrl(publication.url);
        return (
          <article key={publication.id} className="pub">
            <p className="pub-venue">
              <span className="pub-venue-name">{publication.venue}</span>
              <span className="pub-status">{publication.status}</span>
            </p>
            <h3 className="pub-title">{publication.title}</h3>
            <p className="pub-scope">{publication.scope}</p>
            {pending ? null : (
              <a className="pub-link" href={publication.url} target="_blank" rel="noopener noreferrer">
                {uiCopy.sections.readPaper} <ArrowUpRightIcon />
              </a>
            )}
          </article>
        );
      })}
    </CvSection>
  );
}
