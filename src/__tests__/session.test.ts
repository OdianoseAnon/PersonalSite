// Session tests: theme/role persistence, the pre-paint boot script contract and pending-link detection.
import { describe, expect, it } from 'vitest';
import { TODO_URL, contactEmail, isPendingUrl, links, pendingDestinations } from '../cv/links';
import { ROLE_IDS } from '../modes/roleModes';
import { ROLE_STORAGE_KEY, readRole, writeRole } from '../modes/roleStorage';
import { resumePdfFor } from '../resume/resumeFiles';
import { bootScript } from '../theme/bootScript';
import {
  THEME_STORAGE_KEY,
  readTheme,
  resolveInitialTheme,
  writeTheme,
} from '../theme/themeStorage';

function createStorage(initial: Record<string, string> = {}): Storage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => (data.has(key) ? (data.get(key) as string) : null),
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
    clear: () => data.clear(),
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    get length() {
      return data.size;
    },
  } as Storage;
}

/** Temporarily provides a window.localStorage (or a throwing one) and always restores the global. */
function withWindow(localStorageValue: Storage | 'throws' | null, run: () => void): void {
  const hadWindow = Object.prototype.hasOwnProperty.call(globalThis, 'window');
  const previous = (globalThis as { window?: unknown }).window;
  const fake = {} as { localStorage?: Storage };
  if (localStorageValue === 'throws') {
    Object.defineProperty(fake, 'localStorage', {
      get() {
        throw new Error('blocked');
      },
    });
  } else if (localStorageValue) {
    fake.localStorage = localStorageValue;
  }
  Object.defineProperty(globalThis, 'window', { value: fake, configurable: true, writable: true });
  try {
    run();
  } finally {
    if (hadWindow) {
      Object.defineProperty(globalThis, 'window', { value: previous, configurable: true, writable: true });
    } else {
      delete (globalThis as { window?: unknown }).window;
    }
  }
}

function runBootScript(search: string, stored: Record<string, string>, prefersLight: boolean) {
  const attributes: Record<string, string> = {};
  const documentStub = {
    documentElement: {
      setAttribute: (name: string, value: string) => {
        attributes[name] = value;
      },
    },
  };
  const windowStub = {
    matchMedia: (query: string) => ({ matches: prefersLight && query.includes('light') }),
  };
  const execute = new Function('document', 'location', 'localStorage', 'window', bootScript);
  execute(documentStub, { search }, createStorage(stored), windowStub);
  return attributes;
}

describe('resolveInitialTheme', () => {
  it('prefers the URL, then storage, then the system preference', () => {
    expect(resolveInitialTheme({ urlTheme: 'light', stored: 'dark', prefersLight: false })).toBe('light');
    expect(resolveInitialTheme({ urlTheme: 'dark', stored: 'light', prefersLight: true })).toBe('dark');
    expect(resolveInitialTheme({ stored: 'light', prefersLight: false })).toBe('light');
    expect(resolveInitialTheme({ stored: 'dark', prefersLight: true })).toBe('dark');
    expect(resolveInitialTheme({ prefersLight: true })).toBe('light');
  });

  it('falls back to the brutalist dark default', () => {
    expect(resolveInitialTheme()).toBe('dark');
    expect(resolveInitialTheme({ prefersLight: false })).toBe('dark');
    expect(resolveInitialTheme({ urlTheme: 'sepia', stored: null })).toBe('dark');
  });
});

describe('themeStorage', () => {
  it('round-trips a theme through localStorage', () => {
    const storage = createStorage();
    withWindow(storage, () => {
      expect(readTheme()).toBeNull();
      writeTheme('light');
      expect(readTheme()).toBe('light');
      writeTheme('dark');
      expect(readTheme()).toBe('dark');
    });
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('ignores corrupt values and survives blocked or missing storage', () => {
    withWindow(createStorage({ [THEME_STORAGE_KEY]: 'neon' }), () => {
      expect(readTheme()).toBeNull();
    });
    withWindow('throws', () => {
      expect(readTheme()).toBeNull();
      expect(() => writeTheme('light')).not.toThrow();
    });
    withWindow(null, () => {
      expect(readTheme()).toBeNull();
      expect(() => writeTheme('dark')).not.toThrow();
    });
  });
});

describe('roleStorage', () => {
  it('stores the resolved role id and reads it back', () => {
    const storage = createStorage();
    withWindow(storage, () => {
      expect(readRole()).toBeNull();
      expect(writeRole('qa')).toBe('qa');
      expect(readRole()).toBe('qa');
      expect(storage.getItem(ROLE_STORAGE_KEY)).toBe('qa');
    });
  });

  it('normalises unknown values to the default role on write and null on read', () => {
    const storage = createStorage({ [ROLE_STORAGE_KEY]: 'astronaut' });
    withWindow(storage, () => {
      expect(readRole()).toBeNull();
      expect(writeRole('astronaut')).toBe('research');
      expect(readRole()).toBe('research');
    });
  });

  it('survives blocked or missing storage', () => {
    withWindow('throws', () => {
      expect(readRole()).toBeNull();
      expect(() => writeRole('bi')).not.toThrow();
      expect(writeRole('bi')).toBe('bi');
    });
    withWindow(null, () => {
      expect(readRole()).toBeNull();
      expect(writeRole(null)).toBe('research');
    });
  });
});

describe('bootScript', () => {
  it('is valid, self-contained JavaScript ES5 with no template artefacts', () => {
    expect(() => new Function(bootScript)).not.toThrow();
    expect(bootScript).not.toContain('${');
    expect(bootScript).not.toMatch(/\b(const|let)\b/);
  });

  it('applies the theme from the URL before storage', () => {
    const attributes = runBootScript('?theme=light', { [THEME_STORAGE_KEY]: 'dark' }, false);
    expect(attributes['data-theme']).toBe('light');
  });

  it('applies the stored theme, then the system preference, then dark', () => {
    expect(runBootScript('', { [THEME_STORAGE_KEY]: 'light' }, false)['data-theme']).toBe('light');
    expect(runBootScript('', {}, true)['data-theme']).toBe('light');
    expect(runBootScript('', {}, false)['data-theme']).toBe('dark');
    expect(runBootScript('?theme=sepia', {}, false)['data-theme']).toBe('dark');
  });

  it('applies the role from the URL, then storage, then the research default', () => {
    expect(runBootScript('?mode=qa', {}, false)['data-role']).toBe('qa');
    expect(runBootScript('?mode=qa', { [ROLE_STORAGE_KEY]: 'bi' }, false)['data-role']).toBe('qa');
    expect(runBootScript('', { [ROLE_STORAGE_KEY]: 'bi' }, false)['data-role']).toBe('bi');
    expect(runBootScript('?mode=astronaut', { [ROLE_STORAGE_KEY]: 'bi' }, false)['data-role']).toBe(
      'bi',
    );
    expect(runBootScript('', { [ROLE_STORAGE_KEY]: 'astronaut' }, false)['data-role']).toBe(
      'research',
    );
    expect(runBootScript('', {}, false)['data-role']).toBe('research');
  });

  it('writes both attributes on every run so no stale palette survives navigation', () => {
    const attributes = runBootScript('?mode=solutions&theme=light', {}, false);
    expect(Object.keys(attributes).sort()).toEqual(['data-role', 'data-theme']);
  });
});

describe('external links', () => {
  it('treats TODO_URL and blanks as pending', () => {
    expect(isPendingUrl(TODO_URL)).toBe(true);
    expect(isPendingUrl('  ')).toBe(true);
    expect(isPendingUrl('')).toBe(true);
    expect(isPendingUrl('https://example.com')).toBe(false);
    expect(isPendingUrl('/resume/odianose-anon-research.pdf')).toBe(false);
  });

  it('points the profile destinations at the published profiles and builds both compose routes', () => {
    expect(links.linkedin).toBe('https://www.linkedin.com/in/odianose-anon-/');
    expect(links.github).toBe('https://github.com/OdianoseAnon/');
    expect(links.outlook).toBe(
      'https://outlook.office.com/mail/deeplink/compose?to=odianose.anon@bsu.edu&subject=Potential%20Recruiter%20Inquiry',
    );
    expect(links.mailto).toBe('mailto:odianose.anon@bsu.edu?subject=Potential%20Recruiter%20Inquiry');
    expect(contactEmail).toBe('odianose.anon@bsu.edu');
  });

  it('lists every destination that still needs a verified target', () => {
    expect(pendingDestinations).toEqual(['publication', 'portfolio']);
    expect(pendingDestinations).not.toContain('resume');
    expect('resumePdf' in links).toBe(false);
    for (const role of ROLE_IDS) {
      expect(isPendingUrl(resumePdfFor(role)), role).toBe(false);
    }
  });
});

