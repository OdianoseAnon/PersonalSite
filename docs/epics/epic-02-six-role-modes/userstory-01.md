# User Story 01 — Role mode registry and content selection

## Use Case
As a job seeker, I want one CV re-framed instantly for six entry-level roles (Research Assistant, Data Analyst, Automation Engineer, Solutions Architect, Business Intelligence, QA / Quality Tester) instead of maintaining six documents, so each application opens with the framing that role screens for.

## Stack
- TypeScript, pure functions only
- `src/modes/roleModes.ts` (registry) and `src/modes/selectRoleContent.ts` (selector)
- Vitest

## Intended Architecture
- `src/modes/roleModes.ts`: the six modes as data — slug, label, one-line framing, tone keywords, and the priority order over record tags. Single source of truth for labels and ordering.
- `src/modes/selectRoleContent.ts`: pure `selectRoleContent(cv, modeSlug)` returning headline, summary, education, experience, projects and links in the mode's priority order, with that mode's highlighted coursework.
- Emphasis comes from `tags` carried on the CV records, so selection never names individual records in code.

## Constraints
- Every mode must return a non-empty headline, summary, at least one experience entry and at least one project.
- Selection is content-only: no CSS, no per-mode class names, no layout branching.
- An unknown mode slug falls back to the documented default instead of throwing in the render path.
- Deterministic and pure, so output can be snapshot tested.

## Best Case Scenario
- Adding a role is one registry entry plus tags on existing records.
- Switching modes changes words and ordering while the DOM structure and class names stay identical.
- Reading two modes shows the same CV framed for two different screenings.

## Suggested Tests
- All six slugs exist and each yields non-empty headline, summary, experience and projects.
- The same mode and input always return an identical object.
- Unknown slug falls back to the default mode without throwing.
- Highlighted coursework differs between at least two modes for the same CV.
