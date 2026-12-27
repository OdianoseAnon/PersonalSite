// Resume guardrail test: every role renders black and white Letter pages with 0.4 inch margins, 12 pt body text
// under a bold heading and entry hierarchy, no summary, no deck codes and no typographic dashes, in a single
// column stream with plain bullet markers and a hanging bullet indent. The header is the OPT style block: the name
// in bold caps, the role label, one public contact line and a 0.75 pt rule, carrying no postal address and no photo.
// Every experience and project entry runs an entry title, a Tech line naming the stack and three bullets, only the
// research CV is allowed a second page, only research carries the Publications band, and no bullet may be reused
// across two roles. The frontend Red Elephant sheet is the one documented exception to the entry shape: it lists
// its stack in the right aligned column on both projects, keeps no Relevant coursework line and no Leadership band,
// and still holds to one page at the 12 pt floor.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { cvData } from '../cv/cvData';
import { ROLE_IDS, roleModes } from '../modes/roleModes';
import {
  BULLET_INDENT,
  buildResumePdf,
  measure,
  PAGE_HEIGHT,
  PAGE_MARGIN,
  PAGE_WIDTH,
  resumeFit,
  TYPE_SCALE,
} from '../resume/pdfWriter';
import { buildResumeDocument, plain, RESUME_CONTACT } from '../resume/resumeContent';
import { resumePdfFor, resumePdfs } from '../resume/resumeFiles';

const build = (role: string) => buildResumeDocument(role);
const text = (role: string) => build(role).lines.map((entry) => entry.text).join('\n');

// The page allowance the build script enforces: research runs to two pages, everything else holds to one.
const PAGE_ALLOWANCE: Record<string, number> = { research: 2 };
const allowedPages = (role: string): number => PAGE_ALLOWANCE[role] ?? 1;

const DEFAULT_HEADINGS = ['Education', 'Experience', 'Projects', 'Technical skills', 'Leadership'];
// research is the only role that carries the Research interests band under Education and the Publications band
// above Projects, the two page CV where the paper list belongs. The six one page roles close their foot band
// with a second project entry instead, so no other heading list leaves the default order. frontend answers with
// the stack before the work history, so Technical skills sits second and its Projects band closes the sheet.
const HEADINGS: Record<string, string[]> = {
  research: [
    'Education',
    'Research interests',
    'Experience',
    'Publications',
    'Projects',
    'Technical skills',
    'Leadership',
  ],
  frontend: ['Education', 'Technical skills', 'Experience', 'Projects'],
};

// Three bullets under every work and project entry, plus the two Leadership lines. research carries four
// projects instead of two, so it runs six entries and twenty bullets. The Red Elephant sheet runs three dated
// experience entries and two projects inside the one page budget, so twelve bullets reach the page.
const BULLET_COUNTS: Record<string, number> = {
  research: 20,
  data: 14,
  dataquality: 14,
  support: 14,
  bi: 14,
  qa: 14,
  frontend: 12,
};

const WORK_ENTRY_COUNTS: Record<string, number> = { research: 6, frontend: 5 };

// The Red Elephant sheet carries its stack in the right aligned column of both project titles and no Tech line.
const RED_ELEPHANT_ENTRY_BULLETS = [2, 3, 1, 3, 3];

const METRICS: Record<string, string[]> = {
  research: [
    '214 source datasets',
    '36 data center sites',
    '$2.85B',
    'eight economies',
    'Journal of Conflict Resolution',
    'VSTOP RLA Tool',
    'AppTracker.AI',
  ],
  data: ['214 source datasets', '200+ students', 'CS 224', 'Automated Data Pipeline', 'AppTracker.AI'],
  dataquality: ['214 ingested datasets', '200+ student records', '11 field audio to text lineage table', '390 MB'],
  support: ['200+ students', '14 code support runbook', 'HTTPS host allowlisting', 'Tier 1 and Tier 2', 'JOptionPane'],
  bi: ['200+ students', '36 sites and eight regional markets', 'KPI definitions', 'Client Storefront and Office Dashboard'],
  qa: ['214 dataset ingestion updates', 'S1 through S4', 'F Droid', 'M4A and WAV', 'Vitest'],
  frontend: [
    '200 students',
    'Design Intern, Ofure Global International Services',
    'Impressed by Renee',
    'Decap CMS',
    'GitHub Pages',
    'VSTOP Risk Limiting Audit Tool',
    'Indiana county election staff',
  ],
};

// One entry title per line of this map carries a right aligned date: Education and the two experience entries.
// The project entries carry their stack on the Tech line under the title instead, so no project title is paired.
// The Red Elephant sheet pairs its education title, its three experience titles and both project titles.
const PAIRED_ENTRIES: Record<string, number> = {
  research: 3,
  data: 3,
  dataquality: 3,
  support: 3,
  bi: 3,
  qa: 3,
  frontend: 6,
};

interface PlacedText {
  x: number;
  y: number;
  size: number;
  bold: boolean;
  text: string;
}

interface ParsedPdf {
  stream: string;
  pages: number;
  texts: PlacedText[];
  pageTexts: PlacedText[][];
  rules: number;
}

const decodePdfText = (raw: string): string =>
  raw.replace(/\\225/g, '\u2022').replace(/\\([()\\])/g, '$1');

function parsePdf(pdf: string): ParsedPdf {
  const streams = [...pdf.matchAll(/stream\n([\s\S]*?)\nendstream/g)].map((match) => match[1]);
  const pattern =
    /BT \/(F1|F2) ([0-9.]+) Tf 1 0 0 1 ([0-9.]+) ([0-9.]+) Tm \(((?:[^()\\]|\\.)*)\) Tj ET/g;
  const pageTexts: PlacedText[][] = [];
  for (const stream of streams) {
    const placed: PlacedText[] = [];
    for (const match of stream.matchAll(pattern)) {
      placed.push({
        bold: match[1] === 'F2',
        size: Number(match[2]),
        x: Number(match[3]),
        y: Number(match[4]),
        text: decodePdfText(match[5]),
      });
    }
    pageTexts.push(placed);
  }
  const stream = streams.join('\n');
  const rules = stream.match(/^0\.75 w [0-9.]+ [0-9.]+ m [0-9.]+ [0-9.]+ l S$/gm) ?? [];
  return { stream, pages: streams.length, texts: pageTexts.flat(), pageTexts, rules: rules.length };
}

describe('resume documents', () => {
  it('maps every role to one PDF path under the resume directory', () => {
    expect(Object.keys(resumePdfs).sort()).toEqual([...ROLE_IDS].sort());
    for (const role of ROLE_IDS) {
      // The frontend sheet publishes as odianose-anon-redelephant.pdf; every other stem is the role id.
      const expected =
        role === 'frontend' ? '/resume/odianose-anon-redelephant.pdf' : `/resume/odianose-anon-${role}.pdf`;
      expect(resumePdfs[role], role).toBe(expected);
      expect(resumePdfFor(role), role).toBe(expected);
    }
  });

  it('opens with the name, the target role and one contact line, with no summary section and no postal address', () => {
    for (const role of ROLE_IDS) {
      const doc = build(role);
      expect(doc.lines[0]).toEqual({ kind: 'name', text: cvData.profile.fullName });
      expect(doc.lines[1]).toEqual({ kind: 'role', text: roleModes[role].label });
      expect(doc.lines[2]).toEqual({ kind: 'contact', text: RESUME_CONTACT });
      expect(doc.title).toBe(`${cvData.profile.fullName} resume for ${doc.label}`);
      const body = doc.lines
        .slice(3)
        .map((entry) => entry.text)
        .join('\n');
      // No summary or objective block: neither word may open a line or title a section. A bullet that hands a
      // reader summary tables stays legal, which is why the words are matched at the start of a line only.
      for (const entry of doc.lines.slice(3)) {
        expect(entry.text, role).not.toMatch(/^(summary|objective)\b/i);
        if (entry.kind === 'heading') {
          expect(entry.text, role).not.toMatch(/\b(summary|objective)\b/i);
        }
      }
      expect(body).not.toContain('@');
      expect(body).not.toMatch(/\b20\d{2}\s?\d{3}\s?\d{4}\b/);
      expect(body).not.toContain('http');
      expect(body, role).not.toMatch(/\bM0[1-4]\b/);
      expect(RESUME_CONTACT, role).not.toMatch(/\b\d{5}(?:\s?\d{4})?\b/);
      expect(doc.lines.filter((entry) => entry.kind === 'contact'), role).toHaveLength(1);
    }
  });

  it('keeps the approved heading order and drops the job intro sentences and deck codes', () => {
    for (const role of ROLE_IDS) {
      const headings = build(role)
        .lines.filter((entry) => entry.kind === 'heading')
        .map((entry) => entry.text);
      expect(headings, role).toEqual(HEADINGS[role] ?? DEFAULT_HEADINGS);
    }
    const all = ROLE_IDS.map((role) => text(role)).join('\n');
    for (const entry of cvData.experience) {
      expect(all).not.toContain(plain(entry.summary));
    }
    expect(all).not.toMatch(/\(M0[1-4]\)/);
  });

  it('keeps every line plain ASCII with no dashes, underscores or bullet markers in the stored text', () => {
    for (const role of ROLE_IDS) {
      for (const entry of build(role).lines) {
        expect(entry.text, role).not.toMatch(/[\u2010-\u2015_]/);
        expect(entry.text, role).toMatch(/^[\x20-\x7e]+$/);
        expect(entry.text, role).not.toMatch(/^[-*\u2022]/);
        if (entry.right !== undefined) {
          expect(entry.right, role).not.toMatch(/[\u2010-\u2015_]/);
          expect(entry.right, role).toMatch(/^[\x20-\x7e]+$/);
        }
      }
    }
  });

  it('keeps the concrete numbers and the approved evidence on every resume', () => {
    for (const role of ROLE_IDS) {
      const body = text(role);
      expect(body, role).toContain('GPA 3.66 of 4.00');
      for (const metric of METRICS[role]) {
        expect(body, `${role}: ${metric}`).toContain(metric);
      }
    }
    // Only the research CV carries the paper list. Every one page role reaches its foot band with the second
    // project entry instead, so no one page role repeats the publication.
    expect(text('research')).toContain('IDEA 2026, accepted');
    for (const role of ROLE_IDS.filter((id) => id !== 'research')) {
      expect(text(role), role).not.toContain('Publications');
      expect(text(role), role).not.toContain('IDEA 2026');
    }
    // The Android habit and voice meal tracker is a resume only project that cvData does not hold: it sits on the
    // three roles carried by the runbook, the lineage table and the regression gate, and stays off the other three.
    for (const role of ['dataquality', 'support', 'qa']) {
      expect(text(role), role).toContain('Android Habit and Voice Meal Tracker');
    }
    for (const role of ['research', 'data', 'bi']) {
      expect(text(role), role).not.toContain('Android Habit and Voice Meal Tracker');
    }
  });

  it('trims education to concentration, GPA and coursework on every resume', () => {
    for (const role of ROLE_IDS) {
      const lines = build(role).lines;
      const start = lines.findIndex((entry) => entry.kind === 'heading' && entry.text === 'Education');
      // The band ends at the next heading, which is Experience on the five one page roles and Research interests
      // on the research CV, so the Research interests body line never counts as education.
      const end = lines.findIndex((entry, index) => index > start && entry.kind === 'heading');
      const education = lines
        .slice(start + 1, end)
        .filter((entry) => entry.kind === 'body')
        .map((entry) => entry.text);
      const joined = education.join('\n');
      expect(joined, role).not.toMatch(/credits completed/i);
      expect(joined, role).not.toMatch(/Honours/i);
      expect(joined, role).not.toMatch(/Dean's List/i);
      expect(education[0], role).toMatch(/^Concentrations?: /);
      expect(joined.indexOf('Concentration'), role).toBeLessThan(joined.indexOf('GPA 3.66'));
      if (role === 'frontend') {
        // The Red Elephant sheet spends its single page on three dated experience entries and four full skills
        // rows, so it stops the education block at the concentration and GPA line.
        expect(education, role).toHaveLength(1);
      } else {
        expect(education[education.length - 1], role).toMatch(/^Relevant coursework: /);
        expect(joined.indexOf('GPA 3.66'), role).toBeLessThan(joined.indexOf('Relevant coursework'));
      }
    }
  });

  it('gives every project at least two sentences of description', () => {
    for (const role of ROLE_IDS) {
      const lines = build(role).lines;
      const start = lines.findIndex((entry) => entry.kind === 'heading' && entry.text === 'Projects');
      const end = lines.findIndex(
        (entry, index) => index > start && entry.kind === 'heading',
      );
      const projects = lines.slice(start + 1, end === -1 ? undefined : end);
      const descriptions: string[] = [];
      for (const entry of projects) {
        if (entry.kind === 'entry') descriptions.push('');
        if (entry.kind === 'bullet') descriptions[descriptions.length - 1] += ` ${entry.text}`;
      }
      expect(descriptions.length, role).toBeGreaterThan(0);
      for (const description of descriptions) {
        const sentences = description.match(/\.(\s|$)/g) ?? [];
        expect(sentences.length, `${role}: ${description.trim()}`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('runs a Tech line and three bullets under every work and project entry', () => {
    for (const role of ROLE_IDS.filter((id) => id !== 'frontend')) {
      const lines = build(role).lines;
      // Education is the first entry title. The two experience entries and the projects follow it, and each one
      // names its stack on a Tech line under the title before the three bullets that describe the work.
      // The six one page roles carry two projects; the research CV carries four.
      const workEntries = lines.filter((entry) => entry.kind === 'entry').slice(1);
      expect(workEntries, role).toHaveLength(WORK_ENTRY_COUNTS[role] ?? 4);
      for (const workEntry of workEntries) {
        const index = lines.indexOf(workEntry);
        const tech = lines[index + 1];
        expect(tech.kind, `${role}: ${workEntry.text}`).toBe('body');
        expect(tech.text, `${role}: ${workEntry.text}`).toMatch(/^Tech: /);
        expect(tech.right, `${role}: ${workEntry.text}`).toBeUndefined();
        const described: string[] = [];
        for (let cursor = index + 2; lines[cursor]?.kind === 'bullet'; cursor += 1) {
          described.push(lines[cursor].text);
        }
        expect(described, `${role}: ${workEntry.text}`).toHaveLength(3);
      }
    }
  });

  it('replaces the Tech line on the Red Elephant sheet with a right aligned stack and no fourth experience band', () => {
    const lines = build('frontend').lines;
    const workEntries = lines.filter((entry) => entry.kind === 'entry').slice(1);
    expect(workEntries).toHaveLength(WORK_ENTRY_COUNTS.frontend);
    expect(workEntries.map((entry) => entry.text)).toEqual([
      'Undergraduate Researcher, Cohen Research Lab',
      'Design Intern, Ofure Global International Services',
      'Teaching Assistant, Ball State University',
      'Impressed by Renee (Nail Studio Site and CMS)',
      'VSTOP Risk Limiting Audit Tool',
    ]);
    // Both project titles carry their stack in the right aligned column, so the bullet opens straight under the title.
    expect(workEntries.slice(3).map((entry) => entry.right)).toEqual([
      'GitHub Pages, Decap CMS',
      'Indiana Election Audit UI',
    ]);
    workEntries.forEach((workEntry, position) => {
      const index = lines.indexOf(workEntry);
      expect(lines[index + 1].kind, workEntry.text).toBe('bullet');
      const described: string[] = [];
      for (let cursor = index + 1; lines[cursor]?.kind === 'bullet'; cursor += 1) {
        described.push(lines[cursor].text);
      }
      expect(described, workEntry.text).toHaveLength(RED_ELEPHANT_ENTRY_BULLETS[position]);
    });
  });

  it('does not reuse a bullet across two roles', () => {
    const dated = /, (19|20)\d{2}\b/;
    const seen = new Map<string, string>();
    for (const role of ROLE_IDS) {
      for (const entry of build(role).lines) {
        if (entry.kind !== 'bullet' || dated.test(entry.text)) continue;
        const key = entry.text.toLowerCase().replace(/[^a-z0-9 ]/g, '');
        const owner = seen.get(key);
        expect(owner, `${role} repeats a bullet already used by ${owner}: ${entry.text}`).toBeUndefined();
        seen.set(key, role);
      }
    }
  });

  it('plain() rewrites typographic punctuation into ASCII', () => {
    expect(plain('2023\u20132027')).toBe('2023 to 2027');
    expect(plain('Lab \u00b7 School')).toBe('Lab, School');
    expect(plain('  a   b  ')).toBe('a b');
  });
});

describe('resume PDFs', () => {
  it('builds valid single column Letter pages at the allowed count for every role', () => {
    for (const role of ROLE_IDS) {
      const pdf = buildResumePdf(build(role));
      const pages = allowedPages(role);
      const kids = pages === 1 ? '6 0 R' : '6 0 R 8 0 R';
      expect(pdf.startsWith('%PDF-1.4\n'), role).toBe(true);
      expect(pdf.trimEnd().endsWith('%%EOF'), role).toBe(true);
      expect(pdf, role).toContain(`/Type /Pages /Kids [${kids}] /Count ${pages} >>`);
      expect((pdf.match(/\/Type \/Page\b/g) ?? []).length, role).toBe(pages);
      expect(pdf, role).toContain('/MediaBox [0 0 612 792]');
      expect(pdf, role).toContain('/BaseFont /Helvetica /Encoding /WinAnsiEncoding');
      expect(pdf, role).toContain('/BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding');
      expect(pdf, role).toContain('(ODIANOSE J. ANON) Tj');
      expect(pdf, role).not.toMatch(/[^\x00-\x7f]/);
    }
  });

  it('sets every resume at the 12 pt body tier inside its page allowance', () => {
    for (const role of ROLE_IDS) {
      const fit = resumeFit(build(role));
      const pages = allowedPages(role);
      expect(fit.availableHeight, role).toBeCloseTo(734.4 * pages, 5);
      expect(fit.pages, role).toBe(pages);
      expect(fit.usedHeight, role).toBeLessThanOrEqual(fit.availableHeight);
      expect(fit.bodySize, role).toBe(12);
      expect(fit.leading, role).toBe(1.2);
    }
  });

  it('ends the final page on its last source line with no reserved footer or trailing spacer', () => {
    // The writer reserves nothing at the foot of a page: the deepest baseline of the final page sits exactly one
    // line box below the free band, so the gap under the last bullet is leftover budget, never a hidden margin.
    const LINE_BOX_BELOW_BASELINE = (12 * 1.2 - (0.718 + 0.207) * 12) / 2 + 0.207 * 12;
    for (const role of ROLE_IDS) {
      const doc = build(role);
      const parsed = parsePdf(buildResumePdf(doc));
      const lastPage = parsed.pageTexts[parsed.pageTexts.length - 1];
      const deepest = lastPage.reduce((low, item) => Math.min(low, item.y), Infinity);
      const fit = resumeFit(doc);
      // availableHeight minus usedHeight is the free band of the last page, because a full page costs PAGE_CAPACITY.
      const band = fit.availableHeight - fit.usedHeight;
      expect(band, role).toBeGreaterThanOrEqual(0);
      expect(deepest, role).toBeCloseTo(PAGE_MARGIN + band + LINE_BOX_BELOW_BASELINE, 1);
    }
  });

  it('steps the display hierarchy above the body tier, never below it', () => {
    expect(TYPE_SCALE).toEqual({
      name: 17,
      heading: 14.5,
      role: 13,
      contact: 12,
      entry: 13,
      subheading: 12.5,
      date: 12,
      body: 12,
    });
    expect(TYPE_SCALE.heading).toBeGreaterThan(TYPE_SCALE.entry);
    expect(TYPE_SCALE.entry).toBeGreaterThan(TYPE_SCALE.subheading);
    expect(TYPE_SCALE.subheading).toBeGreaterThan(TYPE_SCALE.body);
    expect(TYPE_SCALE.contact).toBe(TYPE_SCALE.body);
    expect(TYPE_SCALE.date).toBe(TYPE_SCALE.body);
  });

  it('keeps every glyph inside the 0.4 inch margins and never sets text below 12 pt', () => {
    for (const role of ROLE_IDS) {
      const parsed = parsePdf(buildResumePdf(build(role)));
      expect(parsed.pages, role).toBe(allowedPages(role));
      const allowedSizes = [12, 12.5, 13, 14.5, 17];
      for (const item of parsed.texts) {
        expect(allowedSizes, `${role}: ${item.text}`).toContain(item.size);
        expect(item.x, `${role}: ${item.text}`).toBeGreaterThanOrEqual(PAGE_MARGIN - 0.01);
        expect(item.y, `${role}: ${item.text}`).toBeGreaterThanOrEqual(PAGE_MARGIN);
        expect(item.y, `${role}: ${item.text}`).toBeLessThanOrEqual(PAGE_HEIGHT - PAGE_MARGIN);
        const right = item.x + measure(item.text, item.size, item.bold);
        expect(right, `${role}: ${item.text}`).toBeLessThanOrEqual(PAGE_WIDTH - PAGE_MARGIN + 0.05);
      }
      const name = parsed.texts[0];
      expect(name).toMatchObject({
        size: 17,
        bold: true,
        x: PAGE_MARGIN,
        text: cvData.profile.fullName.toUpperCase(),
      });
      const contact = parsed.texts[2];
      expect(contact, role).toMatchObject({ size: 12, bold: false, x: PAGE_MARGIN, text: RESUME_CONTACT });
      expect(contact.y, role).toBeLessThan(name.y);
      const bodyText = parsed.texts.find((item) => item.text.includes('GPA 3.66'));
      expect(bodyText?.size, role).toBe(12);
      expect(parsed.texts.filter((item) => item.size < 12), role).toEqual([]);
    }
  });

  it('right aligns the dates on the same baseline as each entry title', () => {
    const contentWidth = PAGE_WIDTH - PAGE_MARGIN * 2;
    for (const role of ROLE_IDS) {
      const parsed = parsePdf(buildResumePdf(build(role)));
      let paired = 0;
      for (const page of parsed.pageTexts) {
        const lines = new Map<number, PlacedText[]>();
        for (const item of page) {
          lines.set(item.y, [...(lines.get(item.y) ?? []), item]);
        }
        for (const items of lines.values()) {
          if (items.length !== 2) continue;
          const [left, right] = items;
          if (left.text === '\u2022') continue;
          expect(left.bold, role).toBe(true);
          expect(left.size, role).toBe(13);
          expect(right.bold, role).toBe(false);
          expect(right.size, role).toBe(12);
          expect(right.x, role).toBeGreaterThan(left.x + measure(left.text, left.size, true));
          expect(right.x + measure(right.text, right.size, false), role).toBeCloseTo(
            PAGE_MARGIN + contentWidth,
            1,
          );
          paired += 1;
        }
      }
      expect(paired, role).toBe(PAIRED_ENTRIES[role]);
    }
  });

  it('draws the header rule and one heading rule per section at 0.75 pt and hangs 12 pt bullets past their marker', () => {
    for (const role of ROLE_IDS) {
      const doc = build(role);
      const parsed = parsePdf(buildResumePdf(doc));
      const headings = HEADINGS[role] ?? DEFAULT_HEADINGS;
      // One rule under the contact line plus one under each ALL CAPS section heading.
      expect(parsed.rules, role).toBe(headings.length + 1);
      for (const heading of headings) {
        const found = parsed.texts.find((item) => item.text === heading.toUpperCase());
        expect(found, `${role}: ${heading}`).toMatchObject({ size: 14.5, bold: true, x: PAGE_MARGIN });
      }
      const roleLabel = parsed.texts.find((item) => item.text === roleModes[role].label);
      expect(roleLabel, role).toMatchObject({ size: 13, bold: true, x: PAGE_MARGIN });
      const bullets = parsed.texts.filter((item) => item.text === '\u2022');
      expect(bullets.length, role).toBe(BULLET_COUNTS[role]);
      expect(bullets.length, role).toBe(doc.lines.filter((entry) => entry.kind === 'bullet').length);
      for (const bullet of bullets) {
        expect(bullet.x, role).toBe(PAGE_MARGIN);
        expect(bullet.size, role).toBe(12);
      }
      // A bullet and its text share a baseline, so measure the hang on the page they sit on: a right aligned
      // date on page one can share the same y as a bullet near the top of page two.
      for (const page of parsed.pageTexts) {
        const pageBullets = page.filter((item) => item.text === '\u2022');
        const bodyLeadX = new Set<number>();
        for (const item of page) {
          if (item.size !== 12 || item.bold || item.text === '\u2022') continue;
          if (pageBullets.some((bullet) => bullet.y === item.y)) bodyLeadX.add(item.x);
        }
        expect([...bodyLeadX], role).toEqual([PAGE_MARGIN + BULLET_INDENT]);
      }
      expect(BULLET_INDENT, role).toBeGreaterThan(0);
    }
  });

  it('uses black on white only, with no colour or shading operators anywhere', () => {
    const writerSource = readFileSync(join(process.cwd(), 'src', 'resume', 'pdfWriter.ts'), 'utf8');
    expect(writerSource).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(writerSource).not.toMatch(/var\(--/);
    for (const role of ROLE_IDS) {
      const pdf = buildResumePdf(build(role));
      const parsed = parsePdf(pdf);
      // Every text operator sits on its own line, so a greedy per line strip removes the string contents even
      // when the text itself carries escaped parentheses such as "CS 120 (Streamlit)".
      const withoutStrings = parsed.stream.replace(/\(.*\) Tj/g, '() Tj');
      const colorOps = [...withoutStrings.matchAll(/(?:^|\s)([0-9.]+)\s+(rg|RG|g|G|k|K)\b/g)].map(
        (match) => `${match[1]} ${match[2]}`,
      );
      expect(new Set(colorOps), role).toEqual(new Set(['0 g', '0 G']));
      expect(withoutStrings, role).not.toMatch(/\b(?:sc|SC|scn|SCN|cs|CS)\b/);
      expect(pdf, role).not.toMatch(/\/DeviceRGB|\/DeviceCMYK|\/DeviceGray|\/Shading|\/Pattern/);
    }
  });

  it('throws instead of spilling for the five single page roles', () => {
    const filler = { kind: 'bullet' as const, text: 'Extra line used to force the page limit guard.' };
    for (const role of ROLE_IDS.filter((id) => allowedPages(id) === 1)) {
      const doc = build(role);
      const crowded = { ...doc, lines: [...doc.lines, ...Array.from({ length: 40 }, () => filler)] };
      expect(() => buildResumePdf(crowded), role).toThrow(/needs .* pt of content/);
    }
  });

  it('spills the research CV onto a second page and refuses a third', () => {
    const doc = build('research');
    const filler = {
      kind: 'bullet' as const,
      text: 'Extra line used to check the two page allowance holds at 12 pt.',
    };
    const longer = { ...doc, lines: [...doc.lines, ...Array.from({ length: 6 }, () => filler)] };
    expect(parsePdf(buildResumePdf(longer)).pages).toBe(2);
    const crowded = { ...doc, lines: [...doc.lines, ...Array.from({ length: 40 }, () => filler)] };
    expect(() => buildResumePdf(crowded)).toThrow(/needs .* pt of content/);
  });

  it('keeps the shipped public PDFs in step with the resume content', () => {
    for (const role of ROLE_IDS) {
      const target = join(process.cwd(), 'public', resumePdfs[role].replace(/^\//, ''));
      const written = readFileSync(target, 'utf8');
      expect(written, `${resumePdfs[role]} is stale, run npm run resumes`).toBe(
        buildResumePdf(build(role)),
      );
    }
  });
});

describe('Red Elephant frontend resume', () => {
  const doc = build('frontend');
  const pdf = buildResumePdf(doc);
  const parsed = parsePdf(pdf);
  const source = text('frontend');

  it('ships as odianose-anon-redelephant.pdf and opens with the frontend title', () => {
    expect(resumePdfs.frontend).toBe('/resume/odianose-anon-redelephant.pdf');
    expect(resumePdfFor('frontend')).toBe('/resume/odianose-anon-redelephant.pdf');
    expect(doc.lines[1]).toEqual({ kind: 'role', text: 'Frontend Engineer and Web Developer' });
    expect(doc.title).toBe('Odianose J. Anon resume for Frontend Engineer and Web Developer');
  });

  it('holds to exactly one page at the 12 pt floor inside the 0.4 inch margins', () => {
    expect(parsed.pages).toBe(1);
    expect((pdf.match(/\/Type \/Page\b/g) ?? []).length).toBe(1);
    const fit = resumeFit(doc);
    expect(fit).toMatchObject({ bodySize: 12, leading: 1.2, pages: 1 });
    expect(fit.availableHeight).toBeCloseTo(PAGE_HEIGHT - PAGE_MARGIN * 2, 5);
    expect(fit.usedHeight).toBeLessThanOrEqual(fit.availableHeight);
    expect(parsed.texts.filter((item) => item.size < 12)).toEqual([]);
    for (const item of parsed.texts) {
      expect(item.x, item.text).toBeGreaterThanOrEqual(PAGE_MARGIN - 0.01);
      expect(item.y, item.text).toBeGreaterThanOrEqual(PAGE_MARGIN);
      expect(item.y, item.text).toBeLessThanOrEqual(PAGE_HEIGHT - PAGE_MARGIN);
      const right = item.x + measure(item.text, item.size, item.bold);
      expect(right, item.text).toBeLessThanOrEqual(PAGE_WIDTH - PAGE_MARGIN + 0.05);
    }
  });

  it('runs the stack band second and closes on Projects with twelve hanging bullets', () => {
    const headings = doc.lines.filter((entry) => entry.kind === 'heading').map((entry) => entry.text);
    expect(headings).toEqual(['Education', 'Technical skills', 'Experience', 'Projects']);
    expect(parsed.rules).toBe(headings.length + 1);
    expect(parsed.texts.filter((item) => item.text === '\u2022')).toHaveLength(BULLET_COUNTS.frontend);
    expect(doc.lines.filter((entry) => entry.kind === 'bullet')).toHaveLength(BULLET_COUNTS.frontend);
  });

  it('prints the four skills rows and no Leadership band', () => {
    expect(source).not.toContain('Leadership');
    expect(source).not.toContain('Vice President, Computer Science Collective');
    expect(source).not.toContain('Relevant coursework');
    for (const row of [
      'Design and Prototyping: Figma, Adobe Photoshop, Adobe Illustrator, Canva, Wireframing, Responsive UI/UX Design',
      'Frontend and Styling: HTML5, CSS3, JavaScript, jQuery, React, Tailwind CSS, Bootstrap, Sass, Responsive Grid Systems, Accessibility',
      'PHP and CMS Stack: PHP, WordPress, WooCommerce, Decap CMS, MySQL, MariaDB, Composer, REST APIs, SEO Fundamentals',
      'Deployment and Collaboration: Git, GitHub Actions, CI/CD Deployment, GitHub Pages, Cloudflare, Pull Request Reviews',
    ]) {
      expect(source).toContain(row);
    }
  });
});
