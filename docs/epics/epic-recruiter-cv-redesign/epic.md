# Epic — Recruiter-first brutalist CV (`epic/recruiter-cv-redesign`)

## Goal
Turn the chosen `brutalist-poster` direction into a recruiter-first digital CV that a hiring manager can read in
seconds: one persistent icon navbar, a click-to-open position switcher driving all six role modes, a strict
top-to-bottom information hierarchy (education → experience → mission-select projects → publication → skills),
progressive disclosure for secondary detail, and sharper per-role accent palettes.

## Why now
The Sprint 1 design report shortlisted `brutalist-poster` and captured previews, but the previews are static
`file://` artefacts: no navigation, no real content layer, no project links. The next five sprints need one
production skeleton that already speaks the role-mode contract.

## Scope (five stories)
1. `userstory-01.md` — persistent icon-only navbar and click-to-open position dropdown (`?mode=`), theme toggle.
2. `userstory-02.md` — hero, evidence strip and progressive education/experience disclosure. (The evidence strip
   was later removed by story 05.)
3. `userstory-03.md` — mission-select project deck driven by `docs/role-project-matrix.md`.
4. `userstory-04.md` — publication, skills/about closing, sharpened token sheet and the verification gate.
5. `userstory-05.md` — role emblems, quiet grid field, section jump rail, choreographed takeover and copy polish.

## Architecture map
| Area | Files |
| --- | --- |
| Tokens | `src/styles/tokens.css`, `src/styles/cv.css`, `src/app/globals.css` |
| Content | `src/cv/types.ts`, `src/cv/cvData.ts`, `src/cv/links.ts` |
| Role logic | `src/modes/roleModes.ts`, `src/modes/selectRoleContent.ts`, `src/modes/roleStorage.ts`, `src/modes/takeover.ts` |
| Theme logic | `src/theme/themeStorage.ts` |
| Chrome | `src/components/Navbar.tsx`, `RoleDropdown.tsx`, `ThemeToggle.tsx`, `ContactDialog.tsx`, `icons.tsx` |
| Emblem + rail | `src/components/RoleEmblem.tsx`, `src/components/SectionRail.tsx` |
| Motion primitives | `src/components/RevealSlot.tsx`, `src/components/ModeTakeover.tsx` |
| Sections | `src/components/CvSection.tsx`, `src/components/CvSections/*`, `src/components/MissionDeck.tsx` |
| Route | `src/app/layout.tsx`, `src/app/page.tsx` |
| Manifest | `docs/role-project-matrix.md` |

## Definition of done
- All six modes render from `?mode=<id>` with the same DOM shape, order and class names; only copy, emphasis,
  ordering and palette change.
- Navbar is sticky at every scroll depth, every utility action is icon-only with `aria-label` + tooltip, and the
  position dropdown is fully keyboard operable (`Esc`, arrows, `Home`/`End`, `Enter`).
- Mission cards link out to their live homepage URL with `target="_blank" rel="noopener noreferrer"`, or show a
  visible link-pending state while the URL is a `TODO_URL`.
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` all pass.
- `git status --ignored` shows `personal-contacts/`, `personalcontext/`, `docs/prompts/`, `docs/reports/` excluded;
  nothing private is tracked.

## Out of scope
Print stylesheet, PDF generation, live GitHub/LinkedIn URL discovery, CMS, analytics.
