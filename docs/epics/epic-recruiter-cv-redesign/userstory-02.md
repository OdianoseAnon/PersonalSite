# User Story 02 — Hero, evidence strip and progressive education/experience disclosure

## Use Case
As a hiring manager skimming on a laptop or phone I want the name, the role-framed statement, the three headline
proof points and my role's coursework and honours visible within seconds, with secondary detail (honours terms,
extra bullets, independent study, teaching outcomes) one hover, focus or tap away instead of in a wall of text.

## Stack
- Server components `src/components/CvSections/HeroGate.tsx`, `EvidenceStrip.tsx`, `EducationSection.tsx`,
  `ExperienceSection.tsx`, `src/components/CvSection.tsx`, `src/components/FigureMesh.tsx`
- Client primitive `src/components/RevealSlot.tsx` (IntersectionObserver + pointer/focus disclosure)
- `src/modes/selectRoleContent.ts` provides every slice already ordered and weighted

## Intended Architecture
- `HeroGate`: eyebrow (`Computer Science / <role eyebrow>`), `h1` name with the surname in the accent colour,
  one-line role-framed statement, three keyword chips, and the wireframe `FigureMesh` panel (deterministic SVG,
  role-specific figure label, corner registration ticks).
- `EvidenceStrip`: three headline metrics (GPA, datasets consolidated, modelled solar cost, students supported)
  ordered by role emphasis; each numeral is a drawer of receipts via `RevealSlot`.
- `CvSection`: shared shell — numbered label, `h2`, optional meta line, hairline rule, reveal-on-scroll.
- `EducationSection`: institution, degree, minor, role-weighted concentration chips, expected graduation as
  `<time>`; `RevealSlot` for honours (Dean's List terms, Global Presidential Scholars, Top 100 nomination) and for
  role-ordered coursework.
- `ExperienceSection`: primary entries (research lab, teaching assistantship) with dated scope and outcome bullets;
  `RevealSlot` holds independent study as secondary-order detail plus per-entry extra receipts.
- `RevealSlot`: renders a native `<details>`-style disclosure that opens on hover/focus (pointer-fine) and pins on
  click or `Enter`; adds `is-in` once scrolled into view. Reduced-motion users get the content instantly with no
  transition, and without JavaScript every slot stays open and readable.

## Constraints
- DOM order is fixed to the Research Assistant order; other modes only change text, chips and emphasis — never
  layout or class names.
- No fixed-height text containers; 200% zoom reflows without clipping.
- Dates use `<time>`; numerals use `font-variant-numeric: tabular-nums`.
- No JavaScript-only content: server-rendered HTML is complete with scripting disabled.
- One `h1` per page; heading order `h1` → `h2` → `h3` with no skips.

## Best Case Scenario
- First viewport answers: who, which role, graduation date, GPA, and one hard number.
- Hovering "Honours & terms" slides open the exact Dean's List semesters without pushing the primary rows apart.
- With `prefers-reduced-motion: reduce`, nothing animates and nothing is hidden.

## Suggested Tests
- `selectRoleContent` returns non-empty statement, chips, coursework and both experience tiers for all six modes.
- The same mode and input always return an identical object (deterministic, snapshot-safe).
- Highlighted coursework differs between at least two modes.
- Unknown slug falls back to `research` without throwing.
