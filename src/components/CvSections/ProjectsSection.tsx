// Projects band: wraps the mission-select deck in the numbered section shell.
// The deck itself owns the card markup and outbound links; this band only supplies context.

import { uiCopy } from '../../copy/uiCopy';
import type { RoleContent } from '../../modes/selectRoleContent';
import { CvSection } from '../CvSection';
import { MissionDeck } from '../MissionDeck';

export interface ProjectsSectionProps {
  content: RoleContent;
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <CvSection id="projects" label={uiCopy.sections.projects}>
      <MissionDeck role={content.mode.id} projects={content.projects} />
    </CvSection>
  );
}
