# User Story 03 — Mission-select project deck linked to each project homepage

## Use Case
As a technical hiring manager I want the projects presented as a deck of selectable missions that read like a space
game picker — each card showing its stack and outcome telemetry on hover, and opening the project's live homepage on
click — so the evidence I care about is one interaction away and one click from proof.

## Stack
- Server component `src/components/MissionDeck.tsx` (no client JS needed: links and CSS transforms only)
- Project records in `src/cv/cvData.ts` with `emphasis` weights per role and a `url` field
- URL manifest and verification list in `docs/role-project-matrix.md`

## Intended Architecture
- `MissionDeck` receives `projects` already ordered by `selectRoleContent`. Each card shows: mission code
  (`M-01`), name, one-line thesis, telemetry rows (STACK / OUTCOME), a `PDF`-free plain `OPEN ↗` affordance, and a
  status tag (`LIVE` or `LINK PENDING`).
- Cards are real anchors: `href={url}` with `target="_blank" rel="noopener noreferrer"`. When `url` is a
  `TODO_URL`, the card renders as a non-interactive `<article>` with the visible `LINK PENDING` tag so no false
  link ships.
- Timespace styling lives in `cv.css`: perspective tilt, bracket corners, accent hairline, hover scanline sweep and
  a slight depth lift on `:hover`/`:focus-visible`; stack chips expand from a compact readout on hover/focus.
- CSS custom property `--i` carries the card index for a staggered entrance and depth offset.

## Constraints
- Card click target is the whole card; the anchor text is the mission name (no "click here").
- Hover/focus effects are `transform`, `opacity`, `color` and `background` only — never layout properties.
- `prefers-reduced-motion: reduce` disables tilt, lift and scanline; cards stay legible and clickable.
- Cards are keyboard focusable in deck order with a visible focus ring in every palette.
- Adding a project is one record plus one row in `docs/role-project-matrix.md`; no component edits.

## Best Case Scenario
- A recruiter switches to Automation Engineer and the deck reorders to put the pipeline and PirateLab first.
- Hovering a card lifts it, sweeps an accent scanline and lifts the stack readout without the grid shifting.
- Clicking a card opens the live project homepage in a new tab with `noopener noreferrer`.

## Suggested Tests
- Every mode returns at least two projects and the order differs between at least two modes.
- A project with a `TODO_URL` is rendered in its pending state (no anchor with `href="#"`).
- A project with a real URL renders `target="_blank"` plus `rel="noopener noreferrer"`.
- Contrast: the mission status tag and telemetry labels use token pairs recorded in the contrast table.
