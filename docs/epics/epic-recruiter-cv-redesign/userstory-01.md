# User Story 01 — Persistent icon navbar and click-to-open position switcher

## Use Case
As a recruiter I want a compact bar that stays with me at every scroll depth, with one tap on the current position
switching the whole CV to the role I am hiring for, and one tap on an icon for LinkedIn, GitHub, a resume download
or contact, so I never hunt for the action I need.

## Stack
- Next.js App Router; server component `src/components/Navbar.tsx` wrapping three client leaves
- `src/components/RoleDropdown.tsx`, `src/components/ThemeToggle.tsx`, `src/components/ContactDialog.tsx`,
  `src/components/icons.tsx` (inline SVG marks, no icon dependency)
- `src/modes/roleStorage.ts`, `src/theme/themeStorage.ts`

## Intended Architecture
- `Navbar.tsx` renders `header.topbar`: brand mark, availability pill, then the action cluster — the role trigger
  (the active position label is the button), LinkedIn, GitHub, resume (download anchor with a `PDF` badge), contact
  (opens `ContactDialog`), theme toggle.
- `RoleDropdown.tsx`: `aria-haspopup="true"`, `aria-expanded`, `aria-controls`; closed by default; opens on click,
  closes on `Esc`, outside pointerdown or selection. `ArrowDown`/`ArrowUp`/`Home`/`End` move focus across the six
  options (real `<a href="?mode=<id>">` links), `Enter` follows the link, and the chosen id is persisted to
  `localStorage` before navigation.
- `ContactDialog.tsx`: native `<dialog>` opened via `showModal()`; states referees-available-on-request and the
  verification links, never a raw scraped mailto.
- `ThemeToggle.tsx`: 44px `aria-pressed` button that flips `html[data-theme]` and persists `ps.theme`.
- A pre-hydration inline script in `layout.tsx` resolves theme (`?theme=` → storage → system) and role
  (`?mode=` → storage → `research`) before first paint, so no palette flash.

## Constraints
- Utility actions carry no visible text label: icon only, `aria-label` plus `title` tooltip.
- Every interactive target is at least 44×44 CSS px; focus ring is never removed.
- A link whose URL is still `TODO_URL` renders as a non-interactive icon in a visible pending state — never a dead
  anchor.
- Role and theme are independent: changing one never resets the other; `?mode=` round-trips in the URL.
- Breakpoint 390px: brand text and availability pill collapse, icons and role trigger remain usable.

## Best Case Scenario
- `?mode=qa` opens the CV framed for QA; copying that URL to a colleague lands on the same view.
- A keyboard-only visitor tabs to the trigger, presses `Enter`, arrows to a role, presses `Enter`, lands on the new
  mode with focus visible throughout.
- No flash of the wrong palette on first paint.

## Suggested Tests
- `resolveInitialTheme` prefers URL, then storage, then system; `readTheme`/`writeTheme` round-trip; blocked storage
  never throws.
- `roleStorage`: unknown ids resolve to `research`; valid ids round-trip.
- Token presence: every token consumed by `cv.css` exists in all twelve palette blocks.
