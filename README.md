# PersonalSite

Recruiter CV for seven job families, each with its own colour palette, its own project order and its own resume PDF.

## Requirements

- Node.js 20 or newer
- npm

## Run it locally

1. Clone the repository.

   ```bash
   git clone <repository-url>
   ```

2. Enter the directory.

   ```bash
   cd PersonalSite
   ```

3. Install the dependencies.

   ```bash
   npm install
   ```

4. Build the resume PDFs. They are kept out of version control, so a fresh clone has none until this runs.

   ```bash
   npm run resumes
   ```

5. Start the development server and open http://localhost:3000.

   ```bash
   npm run dev
   ```

## Verify the build

1. Run the tests: `npm test -- --run`
2. Run type checking: `npm run typecheck`
3. Run linting: `npm run lint`
4. Build the application: `npm run build`

## Scripts

- `npm run dev` starts the development server.
- `npm run build` builds the production site.
- `npm start` serves the production build.
- `npm test -- --run` runs the guardrail tests once.
- `npm run typecheck` type checks the project.
- `npm run lint` lints the project.
- `npm run resumes` regenerates the resume PDFs in `public/resume/`.

## Files kept out of version control

- `public/resume/` holds the generated resume PDFs.
- `personal-contacts/` and `personalcontext/` hold private contact and background notes.
- `docs/prompts/` and `docs/reports/` hold working notes.
- `.env*` holds local environment values.
