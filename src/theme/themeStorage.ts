// Theme persistence: SSR-safe read/write helpers plus the pure resolver used by the pre-paint boot script.
// Storage access is always guarded — a blocked or private-mode storage degrades to the URL and system default.

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ps.theme';

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readTheme(): Theme | null {
  try {
    const value = storage()?.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function writeTheme(theme: Theme): void {
  try {
    storage()?.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or blocked storage: the attribute on <html> still carries the choice for this view.
  }
}

export interface ThemeEnvironment {
  /** `?theme=` value, if present. */
  urlTheme?: string | null;
  /** Persisted choice, if any. */
  stored?: Theme | null;
  /** `prefers-color-scheme: light` when known. */
  prefersLight?: boolean;
}

/** URL beats storage, storage beats system; dark is the documented fallback for the brutalist identity. */
export function resolveInitialTheme(env: ThemeEnvironment = {}): Theme {
  if (env.urlTheme === 'light' || env.urlTheme === 'dark') {
    return env.urlTheme;
  }
  if (env.stored === 'light' || env.stored === 'dark') {
    return env.stored;
  }
  return env.prefersLight ? 'light' : 'dark';
}
