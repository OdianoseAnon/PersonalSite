// Theme toggle: icon only button that flips html[data-theme], persists the choice and exposes pressed state.
// Both icons are always rendered; tokens.css swaps which one is visible per theme, so SSR never mismatches.
'use client';

import { useSyncExternalStore } from 'react';
import { uiCopy } from '../copy/uiCopy';
import { writeTheme, type Theme } from '../theme/themeStorage';
import { MoonIcon, SunIcon } from './icons';

function currentTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark';
}

// The boot script owns the first paint, so the toggle reads <html data-theme> as an external store
// instead of mirroring it into state. Hydration uses the dark server snapshot, then re-reads the DOM.
function subscribeTheme(onChange: () => void): () => void {
  const observer =
    typeof MutationObserver === 'undefined'
      ? null
      : new MutationObserver(() => onChange());
  observer?.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer?.disconnect();
}

const serverTheme = (): Theme => 'dark';

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, serverTheme);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    writeTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggle}
      aria-pressed={theme === 'dark'}
      aria-label={uiCopy.navbar.themeLabel}
      title={uiCopy.navbar.themeTooltip}
    >
      <span className="theme-glyph theme-glyph-sun">
        <SunIcon />
      </span>
      <span className="theme-glyph theme-glyph-moon">
        <MoonIcon />
      </span>
    </button>
  );
}
