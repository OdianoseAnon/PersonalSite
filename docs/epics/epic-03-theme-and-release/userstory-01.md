# User Story 01 — Persistent light and dark theme, decoupled from role modes

## Use Case
As a visitor I want the CV to follow my system preference or my chosen colour scheme and remember that choice, independent of which role mode is displayed, so reading in a bright room or at night both stay comfortable.

## Stack
- CSS custom properties in `src/styles/tokens.css`
- `src/theme/themeStorage.ts` and `src/components/ThemeToggle.tsx`
- Vitest for storage logic; manual pass for the no-flash behaviour

## Intended Architecture
- `src/styles/tokens.css`: semantic variables such as `--surface`, `--on-surface`, `--accent`, `--focus-ring`, declared for `:root` (light) and `[data-theme="dark"]`. Components consume variables only.
- `src/theme/themeStorage.ts`: `readTheme`, `writeTheme` and `resolveInitialTheme`, all guarded for absent `localStorage` so server rendering stays stable.
- `src/components/ThemeToggle.tsx`: accessible button with `aria-pressed`, writes the preference and sets `data-theme` on the document element.
- A small pre-hydration inline script in `layout.tsx` applies the stored theme before first paint so nothing flashes.

## Constraints
- No hard-coded hex values inside component files; tokens only.
- Theme choice and role mode choice are independent; neither resets the other.
- Both themes meet WCAG AA contrast for body text, headings, links and focus rings.
- System preference (`prefers-color-scheme`) is used only when no stored choice exists.

## Best Case Scenario
- A first-time visitor gets their system preference; after choosing once the choice survives reloads.
- No flash of the wrong theme on load.
- One token file change restyles the whole site in both themes.

## Suggested Tests
- `resolveInitialTheme` returns the system preference when storage is empty and the stored value when present.
- `writeTheme` then `readTheme` round-trips both values.
- `readTheme` does not throw when storage access is denied.
- Token presence: every token referenced in `globals.css` and components exists in both theme blocks.
- Contrast: computed ratios for the key colour pairs meet AA.
