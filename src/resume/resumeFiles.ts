// Resume file map: one downloadable PDF per role mode, built by scripts/buildResumes.mjs into public/resume.
// The role id is the only variable part of each file name, so the navbar link and the build script stay in step.

import type { RoleId } from '../cv/types';
import { ROLE_IDS } from '../modes/roleModes';

export const RESUME_DIRECTORY = '/resume';

export const resumePdfs = Object.fromEntries(
  ROLE_IDS.map((role) => [role, `${RESUME_DIRECTORY}/odianose-anon-${role}.pdf`]),
) as Record<RoleId, string>;

export const resumePdfFor = (role: RoleId): string => resumePdfs[role];
