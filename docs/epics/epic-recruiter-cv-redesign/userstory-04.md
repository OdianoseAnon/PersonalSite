# User Story 04 — Publication, skills matrix, builder note, sharpened tokens and the verification gate

## Use Case
As a recruiter at the end of the page I want the publication, a uniform skills matrix and a short builder note in
one compact closing band, and as the site owner I want the twelve role palettes sharpened and measured so the page
is memorable without dropping below AA contrast.

## Stack
- `src/components/CvSections/PublicationsSection.tsx`, `SkillsAboutSection.tsx`
- `src/styles/tokens.css` (tokens and palettes), `src/styles/cv.css` (layout + components)
- Vitest contrast test reading `tokens.css`

## Intended Architecture
- `PublicationsSection`: paper title, venue/status line (`IDEA 2026 · ACCEPTED`), one-line scope, and a link
  affordance that respects the `TODO_URL` pending state.
- `SkillsAboutSection`: four uniform capability rows (Languages, Methods, Data engineering, Scientific) ordered by
  role emphasis, each a set of chips; closing builder note and leadership line.
- `tokens.css`: twelve palettes on `html[data-role][data-theme]`, same eleven token names in every block; sharpened
  accents chosen for maximum chroma at AA (cyan research, electric blue data, amber automation, violet solutions,
  green BI, signal red QA), deeper dark surfaces, accent-2 restricted to decoration. Role-agnostic tokens carry
  motion (`--dur-fast`, `--dur-slow`, `--ease-rise`), control footprint (`--ctrl`, `--ring`) and the grid dot pitch.
- `cv.css`: brutalist layout — dot-grid field, sticky topbar, hero split, two-column bands, hairline section rules,
  poster numerals, bracket-corner mission cards, focus ring, reduced-motion block, 900px/620px breakpoints.

## Constraints
- No hard-coded hex values in component files or `cv.css`; colours come from tokens only.
- Every text pair used by the UI is measured: body ≥ 4.5:1, large text ≥ 3:1, focus ring ≥ 3:1 against surface.
- `--accent-2` is decoration only and never used for text.
- Every `src/` file opens with an objective comment; no unused tokens or dead CSS selectors.
- `git status --short` clean of private paths before any commit.

## Best Case Scenario
- Switching role repaints the whole page in one accent family while geometry never moves.
- Toggling light/dark keeps every ratio in the table above AA.
- `npm run lint && npm run typecheck && npm test && npm run build` passes on a clean clone with no
  `personal-contacts/` folder present.

## Suggested Tests
- `tokens.css` parses into twelve palettes; every palette declares the same eleven token names.
- Contrast: `on-surface`/`surface`, `on-surface-muted`/`surface`, `accent`/`surface`, `on-accent`/`accent`,
  `on-surface`/`accent-soft` and `focus-ring`/`surface` all pass their thresholds in all twelve palettes.
- Every palette accent hue is distinct between roles (≥ 20° apart in HSL hue for the six light accents).
- Header comment guardrail test still passes for every new source file.
