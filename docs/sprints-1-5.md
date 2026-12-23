# Digital CV — Sprints 1 to 5

Working rules for every sprint:
- Branches are `epic/<slug>`; `epic/<slug>` merges to `dev`, `dev` merges to `main`, fast-forward only.
- Nothing merges until `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass.
- `personal-contacts/`, `docs/prompts/`, `docs/reports/`, `docs/humanexample/` and `docs/templates/` are ignored and never staged.
- Every file in `src/` opens with a one or two line header comment.
- Every sprint ends with a short entry in `docs/releases.md` when it reaches `main`.

## Sprint 1 — Planning, guardrails and design direction
Goal: a clean repository, enforceable rules, and one chosen design concept.

- [x] Next.js App Router skeleton in TypeScript, single-responsibility files, header comments
- [x] `.gitignore` guardrails for `personal-contacts/`, `docs/prompts/`, `docs/reports/`, `docs/humanexample/`, `docs/templates/`
- [x] Epic user stories under `docs/epics/` and this backlog
- [ ] Figma design report with five or more distinct concepts (`docs/reports/figma-design/report.md`)
- [ ] One tradeoff document per concept plus a comparison summary
- [ ] PNG exports captured into `docs/reports/figma-design/visuals/` and a concept chosen

Exit: chosen concept written down, semantic tokens named for it.

## Sprint 2 — Epic 01: local CV ingestion (branch `epic/cv-ingestion`)
Goal: private documents become validated, deduplicated, traceable CV data.

- [ ] `src/cv/schema.ts` with education, experience, projects and credentials
- [ ] `src/cv/parsers/` one parser per format plus the filename registry
- [ ] `src/cv/normalize.ts` dedupe and provenance
- [ ] `src/cv/loadCvData.ts` with the sample fallback for CI
- [ ] Tests for validation, missing or empty folder, and deduplication

Exit: builds with no `personal-contacts/` present; with it present the same shape comes back from real documents.

## Sprint 3 — Epic 02: six role modes (branch `epic/six-role-modes`)
Goal: one CV, six framings, one layout.

- [ ] `src/modes/roleModes.ts` registry for the six roles
- [ ] `src/modes/selectRoleContent.ts` pure selector
- [ ] `src/components/RoleModeSwitcher.tsx` accessible tablist synced to `?mode=`
- [ ] `src/components/CvSections/` one component per section plus the shared `CvSection` shell
- [ ] Tests for non-empty framing per mode and layout-invariant snapshots

Exit: switching roles changes words and ordering only.

## Sprint 4 — Epic 03: themes, accessibility and polish (branch `epic/theme-and-release`)
Goal: comfortable reading in light and dark, on any screen.

- [ ] `src/styles/tokens.css` semantic variables for both themes
- [ ] `src/theme/themeStorage.ts` SSR-safe helpers and no-flash pre-hydration script
- [ ] `src/components/ThemeToggle.tsx` keyboard accessible
- [ ] Contrast and focus-ring pass, responsive polish at 390 and 1440 widths
- [ ] Tests for persistence, token presence and contrast

Exit: no hard-coded colour in components; AA contrast in both themes.

## Sprint 5 — Release gate (branch `epic/theme-and-release` to `dev` to `main`)
Goal: nothing broken or private reaches the public remote.

- [ ] `.github/workflows/ci.yml` running lint, typecheck, test and build
- [ ] Leak guard step failing on any tracked path under the private folders
- [ ] Link and data verification pass on the rendered CV
- [ ] `docs/releases.md` entry for the release
- [ ] Merge `epic/theme-and-release` to `dev`, then `dev` to `main`

Exit: `main` builds from a fresh clone and carries no private path.
