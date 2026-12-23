# User Story 02 — Accessible role switcher and single-purpose CV section views

## Use Case
As a recruiter or hiring manager, I pick the role I am hiring for and immediately see the CV framed for that role, with keyboard and screen-reader support, so the experience feels intentional rather than gimmicky.

## Stack
- React Server Components for content, one small client component for the switcher
- `src/components/RoleModeSwitcher.tsx`, `src/components/CvSection.tsx` (shared shell), `src/components/CvSections/{HeroGate,EducationSection,ExperienceSection,ProjectsSection,LinksSection}.tsx`

## Intended Architecture
- `src/components/RoleModeSwitcher.tsx`: client component rendering a `role="tablist"` of the six modes and syncing the choice into `?mode=` so a view is shareable and reload safe.
- `src/components/CvSections/`: one component per section; each receives already-selected content as props and renders it. No loading and no selection logic inside.
- `src/components/CvSection.tsx`: shared heading/spacing shell reused by every section to keep DRY.
- The page composes the flow: read `mode` from the query, call `selectRoleContent`, hand slices to the sections.

## Constraints
- Layout invariants hold across all six modes: same grid, spacing scale and heading levels; only text and ordering change.
- The switcher is keyboard operable (arrow keys plus Enter), announces selection, and keeps a visible focus ring.
- No layout shift when switching: the content container reserves its height.
- Every file opens with its header comment.

## Best Case Scenario
- A recruiter copies a URL with `?mode=qa` and the recipient lands on the same view.
- Sections read like a printed CV; switching reorders emphasis without the page jumping.
- An accessibility and contrast pass reports no violation in either theme (checked in Sprint 4).

## Suggested Tests
- Snapshot: DOM structure and class names identical across all six modes.
- Keyboard: ArrowRight/ArrowLeft move selection, Enter commits, `?mode=` updates.
- URL param round-trip: an unknown value falls back without tripping an error boundary.
- Each section renders nothing, rather than crashing, when handed an empty slice.
