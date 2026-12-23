# User Story 02 — CI gate, data verification and release notes

## Use Case
As the site owner I want a release gate that blocks anything broken or anything private, so `main` on GitHub only ever holds a buildable, public-safe CV and each release is documented.

## Stack
- GitHub Actions workflow in `.github/workflows/ci.yml`
- Node from the repo lockfile with `npm ci`
- Project scripts: `lint`, `typecheck`, `test`, `build`

## Intended Architecture
- `.github/workflows/ci.yml`: on push and pull request runs `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
- A guard step fails when `git ls-files` reports any path under `personal-contacts/`, `docs/prompts/` or `docs/reports/` — a leak check, not just an ignore check.
- Branch gate: pull requests into `dev` and `main` require the job to pass; merge order is `epic/<slug>` -> `dev` -> `main` with fast-forward only.
- `docs/releases.md` (tracked) records one dated entry per `dev` -> `main` merge.

## Constraints
- CI never needs `personal-contacts/` or any secret; the sample path is the default.
- The guard step fails loudly and lists the offending paths.
- Release notes never quote personal document text.
- Every check script reads only tracked files, so it passes on a clean clone.

## Best Case Scenario
- A pull request that accidentally stages a prompt or report file fails the guard before review.
- A fresh clone builds in one command.
- `docs/releases.md` gives a dated, human summary of each release.

## Suggested Tests
- Guard script: a fake staged path under each private folder is reported.
- Local dry run: `npm run lint && npm run typecheck && npm test && npm run build` passes.
- Release-note check: every entry carries date, scope and links.
- `git ls-files` on `main` contains none of the three private paths.
