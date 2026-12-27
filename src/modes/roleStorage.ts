// Role mode persistence: guarded read/write of the chosen role id so a reload or return visit keeps the framing.
// Unknown or corrupt values resolve to the default mode instead of throwing in the render path.

import type { RoleId } from '../cv/types';
import { isRoleId, resolveRoleId } from './roleModes';

export const ROLE_STORAGE_KEY = 'ps.role';

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readRole(): RoleId | null {
  try {
    const value = storage()?.getItem(ROLE_STORAGE_KEY);
    return isRoleId(value) ? value : null;
  } catch {
    return null;
  }
}

export function writeRole(role: string | null | undefined): RoleId {
  const resolved = resolveRoleId(role);
  try {
    storage()?.setItem(ROLE_STORAGE_KEY, resolved);
  } catch {
    // Private mode or blocked storage: the ?mode= parameter still carries the choice.
  }
  return resolved;
}
