// Mode-switch takeover flag: a role link marks the next page load so the ~700ms arrival transition runs once.
// Storage is guarded so private mode or blocked storage simply skips the takeover instead of throwing.

export const TAKEOVER_KEY = 'ps.mode-takeover';
export const TAKEOVER_MS = 700;

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function sessionStorageSafe(): StorageLike | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

/** Called on the role link click, right before the browser navigates to the new ?mode=. */
export function markTakeover(storage: StorageLike | null = sessionStorageSafe()): void {
  try {
    storage?.setItem(TAKEOVER_KEY, '1');
  } catch {
    // Blocked storage: the navigation still works, it just arrives without the takeover.
  }
}

/** Called once on arrival: returns true at most once per marked navigation and always clears the flag. */
export function consumeTakeover(storage: StorageLike | null = sessionStorageSafe()): boolean {
  try {
    const marked = storage?.getItem(TAKEOVER_KEY) === '1';
    storage?.removeItem(TAKEOVER_KEY);
    return marked;
  } catch {
    return false;
  }
}
