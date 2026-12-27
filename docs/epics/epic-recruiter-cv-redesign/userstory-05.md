# User Story 05 — Role emblems, quiet grid field, jump rail and choreographed takeover

## Use Case
As a recruiter skimming a single role mode I want the top bar, hero and background to carry only role-specific
signals — an icon for the role, two complete sentences about what the role owns, no uncontextualised KPI strip and no
`01`–`06` index noise — and I want a one-click jump rail for the five CV bands plus a short, skippable arrival
transition when the role changes.

## Stack
- `src/modes/roleModes.ts` (label, summary sentences, emblem caption), `src/modes/takeover.ts` (one-shot flag)
- `src/components/RoleEmblem.tsx` (`RoleGlyph` + `RoleEmblem`), `SectionRail.tsx`, `ModeTakeover.tsx`
- `src/components/Navbar.tsx`, `RoleDropdown.tsx`, `CvSection.tsx`, `CvSections/*`, `RevealSlot.tsx`
- `src/styles/cv.css` (grid field, emblem, rail, takeover, breakpoints, print), `src/styles/tokens.css` (`--grid-pitch`)

## Intended Architecture
- **Navbar**: brand mark left, active role selector centred (`RoleGlyph` + position name, no descriptor or index),
  icon-only utility cluster right. The availability strip is removed from the bar.
- **Role dropdown**: the trigger reads `[role glyph] + [position name]`; menu options are `[role glyph] + label +
  descriptor` with no numeric prefixes. Choosing a role writes storage, marks the takeover flag and navigates.
- **Hero**: `ODIANOSE ANON` lockup, position title with its glyph, two third-person sentences (ownership, then core
  stack) and the framed `RoleEmblem` panel replacing the static orbital figure. Keyword chips are removed.
- **Stats and numbering**: the evidence strip, per-band section numbers, mode index readouts and the footer mode
  number are removed; every bullet is a complete, self-contained sentence.
- **Field**: the dot background is replaced by a role-tinted minor/major grid derived from the accent token at two
  low alphas, so the pattern changes hue with the mode and stays quiet behind type.
- **Jump rail**: a fixed right-docked rail (bottom pill below 900px) linking Education, Experience, Projects,
  Publications and Skills; the active band is tracked with IntersectionObserver and marked with `aria-current`.
  It is plain anchors, never a drag handle, and is hidden in print.
- **Takeover**: `ModeTakeover` consumes the session flag once, bails out under `prefers-reduced-motion: reduce`, and
  sets `html[data-takeover]` for 700ms: accent-soft wash, emblem lock keyframe and staggered band unlock. Any
  pointerdown or keydown clears the attribute immediately (skippable).
- **Progressive disclosure**: coursework, honours, independent study and receipts open on hover, focus or a scroll
  reveal; the reveal opens the slot with or without motion, and no-JS visitors keep native `<details>` toggling.

## Constraints
- No hard-coded hex values in components or `cv.css`; `--accent-2` stays decorative.
- Every mode keeps the same DOM shape, order and class names; only copy, order and palette change.
- Role palettes validated in `tokens.test.ts` stay untouched.
- Every `src/` file opens with an objective comment; `npm run lint`, `npm run typecheck`, `npm test` and
  `npm run build` pass.

## Best Case Scenario
- Switching roles lands with a ~700ms wash + emblem lock + staged unlock that any click or key skips instantly, and
  reduced-motion visitors get the new mode immediately with no transition.
- A recruiter can reach any of the five bands in one click without scrolling or dragging.
- Screenshot review shows no KPI tiles, no `01`–`06` labels and no name/availability clutter in the top bar.

## Suggested Tests
- `selectRoleContent.test.ts`: each mode has one or two third-person summary sentences ending in a full stop.
- `takeover.test.ts`: the flag is consumed exactly once, the window stays within 600–900ms, and blocked storage is
  tolerated.
- `tokens.test.ts`, `headerComments.test.ts` continue to pass unchanged.
