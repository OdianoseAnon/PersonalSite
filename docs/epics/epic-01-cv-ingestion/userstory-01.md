# User Story 01 — Normalized CV schema and safe loader

## Use Case
As the site owner, I want one validated CV data model plus a loader that reads `personal-contacts/` when it exists and falls back to a checked-in sample, so the site builds on any machine and in CI without ever publishing private documents.

## Stack
- TypeScript with Zod schemas in `src/cv/schema.ts`
- Next.js App Router; Node `fs` only inside a server-only module
- Vitest for schema and loader tests

## Intended Architecture
- `src/cv/schema.ts`: Zod objects for education (institution, degree, GPA, Dean's List terms, coursework), experience (role, organisation, dates, bullets, verification links), projects (name, stack, links, highlights) and credentials, with `provenance` on every record.
- `src/cv/sampleCv.ts`: a small invented sample that satisfies the schema; used for CI and first render.
- `src/cv/loadCvData.ts`: single exported async loader that resolves `personal-contacts/` relative to the project root, delegates parsing, validates against the schema, and returns the sample when the folder is missing or empty.
- The loader imports `server-only` so private text can never enter a client bundle.

## Constraints
- A missing or empty `personal-contacts/` folder must not throw: log one line, return the sample.
- Reject malformed records individually with a readable message naming file and field; never coerce silently.
- No absolute local paths in tracked files.
- `personal-contacts/`, `docs/prompts/` and `docs/reports/` stay ignored and untracked.

## Best Case Scenario
- `npm run build` succeeds on a fresh clone that has no `personal-contacts/` folder.
- With the folder present the loader returns validated data; without it the identical shape comes back from the sample.
- Any schema violation surfaces as one clear message rather than a stack trace.

## Suggested Tests
- The sample parses cleanly with `cvSchema.parse`.
- Missing folder returns the sample without throwing.
- Empty folder returns the sample without throwing.
- A record with an invalid date or GPA is rejected with a message naming the field.
- Header comment present on every file added by this story.
