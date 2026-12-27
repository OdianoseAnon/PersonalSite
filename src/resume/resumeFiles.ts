// Resume file map: one downloadable PDF per role mode, built by scripts/buildResumes.mjs into public/resume.
// The role id is the only variable part of each file name, except frontend, whose PDF is named redelephant, so
// the navbar link and the build script stay in step.

import type { RoleId } from '../cv/types';
import { ROLE_IDS } from '../modes/roleModes';

export const RESUME_DIRECTORY = '/resume';

/** File stems that do not follow the role id: the frontend resume ships as odianose-anon-redelephant.pdf. */
const FILE_STEMS: Partial<Record<RoleId, string>> = { frontend: 'odianose-anon-redelephant' };

export const resumeFileStem = (role: RoleId): string => FILE_STEMS[role] ?? `odianose-anon-${role}`;

export const resumePdfs = Object.fromEntries(
  ROLE_IDS.map((role) => [role, `${RESUME_DIRECTORY}/${resumeFileStem(role)}.pdf`]),
) as Record<RoleId, string>;

export const resumePdfFor = (role: RoleId): string => resumePdfs[role];
