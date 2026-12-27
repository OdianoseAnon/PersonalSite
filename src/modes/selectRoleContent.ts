// Pure role selector: ranks and slices the CV for one role mode. No DOM, no storage, deterministic output,
// so every mode shares one layout and only copy, order, project set and emphasis change.

import { cvData } from '../cv/cvData';
import type {
  ConcentrationItem,
  CourseworkItem,
  CvData,
  Emphasis,
  ExperienceEntry,
  HonourItem,
  ProjectEntry,
  PublicationEntry,
  RoleId,
  SkillGroup,
} from '../cv/types';
import { DEFAULT_ROLE, resolveRoleId, roleModes, type RoleMode } from './roleModes';

export const COURSEWORK_LIMIT = 6;
/** Only the projects that prove the active role's responsibilities are rendered, highest weight first. */
export const PROJECT_LIMIT = 3;
/** The Undergraduate Researcher role leads Experience in every mode, whatever the role weights say. */
export const EXPERIENCE_LEAD_ID = 'lab';

export interface RoleContent {
  mode: RoleMode;
  summary: string[];
  concentrations: ConcentrationItem[];
  honours: HonourItem[];
  coursework: CourseworkItem[];
  experiencePrimary: ExperienceEntry[];
  experienceSecondary: ExperienceEntry[];
  projects: ProjectEntry[];
  publications: PublicationEntry[];
  skillGroups: SkillGroup[];
  leadership: string[];
}

type Weighted = { emphasis: Emphasis };

/** Stable rank: highest role weight first, original data order breaks ties (so output is snapshot-safe). */
export function rankByRole<T extends Weighted>(records: T[], role: RoleId): T[] {
  return records
    .map((record, index) => ({ record, index, weight: record.emphasis[role] ?? 0 }))
    .sort((a, b) => b.weight - a.weight || a.index - b.index)
    .map((entry) => entry.record);
}

/** Keeps the entries one mode may read: an entry that names its roles renders in those modes only, an entry
 * without a roles list renders in all seven. Used for the frontend only design internship. */
export function experienceInScope(entries: ExperienceEntry[], role: RoleId): ExperienceEntry[] {
  return entries.filter((entry) => !entry.roles || entry.roles.includes(role));
}

/** Pins the Undergraduate Researcher entry first, then ranks everything else by role weight. */
export function orderExperience(entries: ExperienceEntry[], role: RoleId): ExperienceEntry[] {
  const ranked = rankByRole(entries, role);
  return [
    ...ranked.filter((entry) => entry.id === EXPERIENCE_LEAD_ID),
    ...ranked.filter((entry) => entry.id !== EXPERIENCE_LEAD_ID),
  ];
}

export function selectRoleContent(cv: CvData = cvData, modeSlug: string = DEFAULT_ROLE): RoleContent {
  const mode = roleModes[resolveRoleId(modeSlug)];
  const role = mode.id;
  const experience = orderExperience(experienceInScope(cv.experience, role), role);

  return {
    mode,
    summary: [...mode.summary],
    concentrations: rankByRole(cv.education.concentrations, role),
    honours: rankByRole(cv.education.honours, role),
    coursework: rankByRole(cv.education.coursework, role).slice(0, COURSEWORK_LIMIT),
    experiencePrimary: experience.filter((entry) => entry.tier === 'primary'),
    experienceSecondary: experience.filter((entry) => entry.tier === 'secondary'),
    projects: rankByRole(cv.projects, role).slice(0, PROJECT_LIMIT),
    publications: rankByRole(cv.publications, role),
    skillGroups: (cv.skillsByRole[role] ?? []).map((group) => ({
      ...group,
      items: [...group.items],
    })),
    leadership: [...cv.profile.leadership],
  };
}
