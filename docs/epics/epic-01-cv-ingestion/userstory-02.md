# User Story 02 — Per-format parsers, deduplication and provenance

## Use Case
As the site owner, I want every document in `personal-contacts/` (resume, transcript, recommendation letter, links list) parsed by its own small parser, then merged and tagged with its source, so one fact appears once and every claim can be traced to a file.

## Stack
- TypeScript, pure functions
- One parser module per format under `src/cv/parsers/`
- `src/cv/normalize.ts` for merge, dedupe and provenance
- Vitest with invented fixtures

## Intended Architecture
- `src/cv/parsers/resumeParser.ts`, `transcriptParser.ts`, `letterParser.ts`, `linksParser.ts` — each exports the same `parse(input: string): ParsedRecord[]` contract plus a filename matcher, so the pipeline never needs a switch statement.
- `src/cv/parsers/index.ts`: filename-to-parser registry; dispatch only.
- `src/cv/normalize.ts`: pure merge that drops duplicates on a stable key (institution+degree, organisation+role+dates, URL) and attaches `provenance: { file, parser }`.
- Fixtures live in `src/cv/parsers/__fixtures__/` and contain invented data only.

## Constraints
- No network calls and no third-party parsing services; documents are read locally.
- Parsers are pure — string in, records out, no filesystem access — so they test without disk.
- Deduplication is deterministic: the same set of inputs always yields the same output order.
- Recommendation letter text feeds credentials and highlights only; nothing is published verbatim without review.

## Best Case Scenario
- Supporting a new format is one new parser file plus one registry line.
- The same degree stated in resume and transcript collapses to one record carrying both provenance entries.
- Every rendered bullet can answer "which file did this come from?".

## Suggested Tests
- Each parser returns the expected record count and fields for its fixture.
- Registry dispatches on filename and rejects unknown extensions with a clear message.
- Duplicate degree across two sources collapses to one record listing both provenances.
- Order stability: reversed input order produces the same deduped result.
