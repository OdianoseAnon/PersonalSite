// Build script: writes one plain single column PDF resume per role mode into public/resume.
// The research CV is allowed two pages; every other role, the frontend Red Elephant sheet included, lands on one.
// Node strips the TypeScript types itself, and the resolve hook below lets the extensionless source imports load.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.js', '.mjs', '/index.ts'];

// Source files import siblings without an extension; try the real file names before failing the resolve.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && context.parentURL && !/\.[cm]?[jt]sx?$/.test(specifier)) {
      for (const extension of SOURCE_EXTENSIONS) {
        const candidate = new URL(specifier + extension, context.parentURL);
        if (existsSync(fileURLToPath(candidate))) {
          return nextResolve(candidate.href, context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sourceUrl = (relativePath) => pathToFileURL(join(root, 'src', relativePath)).href;

const { ROLE_IDS } = await import(sourceUrl('modes/roleModes.ts'));
const { buildResumeDocument } = await import(sourceUrl('resume/resumeContent.ts'));
const { buildResumePdf, resumeFit } = await import(sourceUrl('resume/pdfWriter.ts'));
const { resumePdfs } = await import(sourceUrl('resume/resumeFiles.ts'));

// Page allowance per role: the research and predoc CV runs to two pages, everything else is one page.
const EXPECTED_PAGES = { research: 2 };

for (const role of ROLE_IDS) {
  const resume = buildResumeDocument(role);
  const pdf = buildResumePdf(resume);
  const target = join(root, 'public', resumePdfs[role].replace(/^\//, ''));
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, pdf, 'utf8');

  // Re-read what landed on disk and fail the build if the page count is wrong or any colour is set.
  const written = readFileSync(target, 'utf8');
  const pageCount = (written.match(/\/Type \/Page\b/g) ?? []).length;
  const expectedPages = EXPECTED_PAGES[role] ?? 1;
  if (pageCount !== expectedPages) {
    throw new Error(`${resumePdfs[role]} has ${pageCount} pages, expected exactly ${expectedPages}`);
  }
  if (/\/DeviceRGB|\/DeviceCMYK|\/DeviceGray|\sd[0-9.]|\srg\b|\sRG\b/.test(written)) {
    throw new Error(`${resumePdfs[role]} sets a colour or shading operator`);
  }
  const fit = resumeFit(resume);
  console.log(
    `wrote ${resumePdfs[role]} for ${resume.label}, ${pageCount} ${pageCount === 1 ? 'page' : 'pages'}, ` +
      `${resume.lines.length} source lines, ` +
      `${fit.bodySize} pt body at ${fit.leading} leading, ${fit.usedHeight.toFixed(1)} of ${fit.availableHeight.toFixed(1)} pt used`,
  );
}
