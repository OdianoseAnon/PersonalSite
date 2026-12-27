// Dependency free ATS PDF writer: Letter pages, 0.4 inch margins, black text on white, Helvetica faces (Arial metrics).
// Sizes follow the 12 pt resume spec with a bold display hierarchy above the body tier: name 17 pt bold caps, role
// title 13 pt bold, one public contact line at 12 pt over a 0.75 pt header rule, section headings 14.5 pt bold caps
// with a 0.75 pt black rule under them, entry titles 13 pt bold with dates right aligned on the same line at 12 pt,
// subheadings 12.5 pt bold, and body text and bullets 12 pt at 1.2 leading with the bullet text hung 14 pt past its
// marker. Only the research CV may spill onto a second page; every other role throws rather than overflowing, and
// the writer sets no colour other than black on white.

import type { RoleId } from '../cv/types';
import type { ResumeDocument, ResumeLine } from './resumeContent';

export const PAGE_WIDTH = 612;
export const PAGE_HEIGHT = 792;
/** 0.4 inch margin on all four sides, giving a 554.4 by 734.4 pt printable box on US Letter. */
export const PAGE_MARGIN = 28.8;
const CONTENT_WIDTH = PAGE_WIDTH - PAGE_MARGIN * 2;
const CONTENT_TOP = PAGE_HEIGHT - PAGE_MARGIN;
const CONTENT_BOTTOM = PAGE_MARGIN;

const NAME_SIZE = 17;
const ROLE_SIZE = 13;
const HEADING_SIZE = 14.5;
const ENTRY_SIZE = 13;
const DATE_SIZE = 12;
const SUBHEADING_SIZE = 12.5;
const SUBHEADING_LEADING = 14;
const RULE_WIDTH = 0.75;
const ENTRY_GAP = 12;
/** Bullet text hangs this far past the marker so descriptions step in under the bold entry titles. */
export const BULLET_INDENT = 14;
const ASCENT = 0.718;
const DESCENT = 0.207;
const PAGE_CAPACITY = CONTENT_TOP - CONTENT_BOTTOM;

interface FitTier {
  body: number;
  leading: number;
  gap: number;
}

// One tier only: the 12 pt spec at 1.2 leading with full paragraph gaps. Nothing steps below 12 pt, so a role
// that runs over is cut in content rather than shrunk in type.
const FIT_TIERS: FitTier[] = [{ body: 12, leading: 1.2, gap: 1 }];

/** Every size the writer emits: a bold display hierarchy over the 12 pt body tier, nothing below it. */
export const TYPE_SCALE = {
  name: NAME_SIZE,
  heading: HEADING_SIZE,
  role: ROLE_SIZE,
  contact: FIT_TIERS[0].body,
  entry: ENTRY_SIZE,
  subheading: SUBHEADING_SIZE,
  date: DATE_SIZE,
  body: FIT_TIERS[0].body,
} as const;

/** Page allowance: the research and predoc CV may run to two pages, the other five roles hold to one page. */
const PAGE_ALLOWANCE: Partial<Record<RoleId, number>> = { research: 2 };

const pagesAllowed = (role: RoleId): number => PAGE_ALLOWANCE[role] ?? 1;

// Standard Helvetica advance widths in thousandths of an em, for every printable ASCII character plus the bullet.
const HELVETICA_WIDTHS: Record<string, number> = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556, '8': 556, '9': 556,
  ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015,
  A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500, K: 667, L: 556, M: 833,
  N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556, '`': 333,
  a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833,
  n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
  '{': 334, '|': 260, '}': 334, '~': 584, '\u2022': 350,
};

// Standard Helvetica-Bold advance widths in thousandths of an em, for every printable ASCII character plus the bullet.
const HELVETICA_BOLD_WIDTHS: Record<string, number> = {
  ' ': 278, '!': 333, '"': 474, '#': 556, '$': 556, '%': 889, '&': 722, "'": 238,
  '(': 333, ')': 333, '*': 584, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556, '8': 556, '9': 556,
  ':': 333, ';': 333, '<': 584, '=': 584, '>': 584, '?': 611, '@': 975,
  A: 722, B: 722, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 556, K: 722, L: 611, M: 833,
  N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  '[': 333, '\\': 278, ']': 333, '^': 584, '_': 556, '`': 333,
  a: 556, b: 611, c: 556, d: 611, e: 556, f: 333, g: 611, h: 611, i: 278, j: 278, k: 556, l: 278, m: 889,
  n: 611, o: 611, p: 611, q: 611, r: 389, s: 556, t: 333, u: 611, v: 556, w: 778, x: 556, y: 556, z: 500,
  '{': 389, '|': 280, '}': 389, '~': 584, '\u2022': 350,
};

export function measure(text: string, size: number, bold: boolean): number {
  const widths = bold ? HELVETICA_BOLD_WIDTHS : HELVETICA_WIDTHS;
  let total = 0;
  for (const character of text) {
    total += widths[character] ?? 556;
  }
  return (total * size) / 1000;
}

/** Greedy word wrap against the measured line width; a single overlong word keeps its own line. */
export function wrapText(text: string, size: number, bold: boolean, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current === '' ? word : `${current} ${word}`;
    if (current === '' || measure(candidate, size, bold) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current !== '') lines.push(current);
  return lines;
}

/** Encodes text for a WinAnsi string literal: ASCII stays literal, the bullet maps to octal 225, anything else fails the build. */
export function encodePdfText(text: string): string {
  let out = '';
  for (const character of text) {
    if (character === '\u2022') {
      out += '\\225';
      continue;
    }
    if (character === '\\') {
      out += '\\\\';
      continue;
    }
    if (character === '(') {
      out += '\\(';
      continue;
    }
    if (character === ')') {
      out += '\\)';
      continue;
    }
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`unsupported character ${JSON.stringify(character)} in resume text`);
    }
    out += character;
  }
  return out;
}

/** Baseline for a line box whose top sits at cursor and whose height is leading. */
function baselineIn(cursor: number, leading: number, size: number): number {
  return cursor + (leading - (ASCENT + DESCENT) * size) / 2 + DESCENT * size;
}

interface LayoutResult {
  pages: string[][];
  usedHeight: number;
  fits: boolean;
}

function textOp(text: string, x: number, baseline: number, size: number, bold: boolean): string {
  const font = bold ? '/F2' : '/F1';
  return `BT ${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${baseline.toFixed(2)} Tm (${encodePdfText(text)}) Tj ET`;
}

/** Lays the document out at one size tier: paginates inside the role allowance and keeps a heading with the line under it. */
function layoutWith(doc: ResumeDocument, tier: FitTier, paginate = true): LayoutResult {
  const bodyLeading = tier.body * tier.leading;
  const pages: string[][] = [[]];
  let ops = pages[0];
  let cursor = CONTENT_TOP;
  let overflow = false;

  const drawWrapped = (
    value: string,
    x: number,
    width: number,
    leading: number,
    size: number,
    bold: boolean,
  ): void => {
    for (const part of wrapText(value, size, bold, width)) {
      cursor -= leading;
      ops.push(textOp(part, x, baselineIn(cursor, leading, size), size, bold));
    }
  };

  const drawLine = (entry: ResumeLine): void => {
    if (entry.kind === 'name') {
      cursor -= 20;
      ops.push(textOp(entry.text.toUpperCase(), PAGE_MARGIN, baselineIn(cursor, 20, NAME_SIZE), NAME_SIZE, true));
      cursor -= 1;
    } else if (entry.kind === 'role') {
      cursor -= 15;
      ops.push(textOp(entry.text, PAGE_MARGIN, baselineIn(cursor, 15, ROLE_SIZE), ROLE_SIZE, true));
      cursor -= 2.5;
    } else if (entry.kind === 'contact') {
      if (measure(entry.text, tier.body, false) > CONTENT_WIDTH) {
        throw new Error(`resume contact line is wider than the page: "${entry.text}"`);
      }
      cursor -= bodyLeading;
      const baseline = baselineIn(cursor, bodyLeading, tier.body);
      ops.push(textOp(entry.text, PAGE_MARGIN, baseline, tier.body, false));
      const ruleY = baseline - 3.1;
      ops.push(
        `${RULE_WIDTH} w ${PAGE_MARGIN} ${ruleY.toFixed(2)} m ${PAGE_WIDTH - PAGE_MARGIN} ${ruleY.toFixed(2)} l S`,
      );
      cursor -= 4;
    } else if (entry.kind === 'heading') {
      cursor -= 3 * tier.gap;
      cursor -= 15;
      const baseline = baselineIn(cursor, 15, HEADING_SIZE);
      ops.push(textOp(entry.text.toUpperCase(), PAGE_MARGIN, baseline, HEADING_SIZE, true));
      const ruleY = baseline - 3.1;
      ops.push(
        `${RULE_WIDTH} w ${PAGE_MARGIN} ${ruleY.toFixed(2)} m ${PAGE_WIDTH - PAGE_MARGIN} ${ruleY.toFixed(2)} l S`,
      );
      cursor -= 2 * tier.gap;
    } else if (entry.kind === 'entry') {
      cursor -= 0.5 * tier.gap;
      cursor -= 13.5;
      const baseline = baselineIn(cursor, 13.5, ENTRY_SIZE);
      const leftWidth = measure(entry.text, ENTRY_SIZE, true);
      if (leftWidth > CONTENT_WIDTH) {
        throw new Error(`resume entry title is wider than the page: "${entry.text}"`);
      }
      ops.push(textOp(entry.text, PAGE_MARGIN, baseline, ENTRY_SIZE, true));
      if (entry.right !== undefined) {
        const rightWidth = measure(entry.right, DATE_SIZE, false);
        const rightX = PAGE_MARGIN + CONTENT_WIDTH - rightWidth;
        if (PAGE_MARGIN + leftWidth + ENTRY_GAP > rightX) {
          throw new Error(`resume entry title "${entry.text}" collides with its right column "${entry.right}"`);
        }
        ops.push(textOp(entry.right, rightX, baseline, DATE_SIZE, false));
      }
    } else if (entry.kind === 'subheading') {
      cursor -= 1 * tier.gap;
      drawWrapped(entry.text, PAGE_MARGIN, CONTENT_WIDTH, SUBHEADING_LEADING, SUBHEADING_SIZE, true);
      cursor -= 0.5 * tier.gap;
    } else if (entry.kind === 'bullet') {
      const parts = wrapText(entry.text, tier.body, false, CONTENT_WIDTH - BULLET_INDENT);
      parts.forEach((part, partIndex) => {
        cursor -= bodyLeading;
        const baseline = baselineIn(cursor, bodyLeading, tier.body);
        if (partIndex === 0) ops.push(textOp('\u2022', PAGE_MARGIN, baseline, tier.body, false));
        ops.push(textOp(part, PAGE_MARGIN + BULLET_INDENT, baseline, tier.body, false));
      });
    } else {
      drawWrapped(entry.text, PAGE_MARGIN, CONTENT_WIDTH, bodyLeading, tier.body, false);
      cursor -= 0.5 * tier.gap;
    }
  };

  const allowance = paginate ? pagesAllowed(doc.role) : 1;
  let index = 0;
  while (index < doc.lines.length) {
    // A heading travels with the line under it so no section title sits alone at the foot of a page.
    const first = doc.lines[index];
    const group =
      first.kind === 'heading' && index + 1 < doc.lines.length ? doc.lines.slice(index, index + 2) : [first];
    const startCursor = cursor;
    const startOps = ops.length;
    for (const entry of group) drawLine(entry);
    if (paginate && cursor < CONTENT_BOTTOM) {
      cursor = startCursor;
      ops.length = startOps;
      if (pages.length >= allowance) {
        overflow = true;
        break;
      }
      pages.push([]);
      ops = pages[pages.length - 1];
      cursor = CONTENT_TOP;
      for (const entry of group) drawLine(entry);
      if (cursor < CONTENT_BOTTOM) {
        overflow = true;
        break;
      }
    }
    index += group.length;
  }

  const usedHeight = (pages.length - 1) * PAGE_CAPACITY + (CONTENT_TOP - cursor);
  return { pages, usedHeight, fits: !overflow && cursor >= CONTENT_BOTTOM };
}

/** Assembles the page content streams into a complete PDF file with a correct cross reference table. */
function assemblePdf(pageStreams: string[], title: string): string {
  const objects: string[] = [];
  const firstPageObject = 6;
  const kids = pageStreams.map((_, index) => `${firstPageObject + index * 2} 0 R`).join(' ');
  objects[0] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[1] = `<< /Type /Pages /Kids [${kids}] /Count ${pageStreams.length} >>`;
  objects[2] = `<< /Title (${encodePdfText(title)}) /Producer (PersonalSite buildResumes) >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  pageStreams.forEach((stream, index) => {
    const pageObject = firstPageObject + index * 2;
    objects[pageObject - 1] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents ${pageObject + 1} 0 R >>`;
    objects[pageObject] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  });

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  objects.forEach((body, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return pdf;
}

/** Summary of the size tier a resume landed on, kept for the build log and the page limit test. */
export interface ResumeFit {
  bodySize: number;
  leading: number;
  pages: number;
  usedHeight: number;
  availableHeight: number;
}

function chooseLayout(doc: ResumeDocument): { tier: FitTier; layout: LayoutResult } {
  for (const tier of FIT_TIERS) {
    const layout = layoutWith(doc, tier);
    if (layout.fits) return { tier, layout };
  }
  const last = FIT_TIERS[FIT_TIERS.length - 1];
  const measured = layoutWith(doc, last, false);
  const allowance = pagesAllowed(doc.role);
  const allowed = PAGE_CAPACITY * allowance;
  throw new Error(
    `resume for ${doc.role} needs ${measured.usedHeight.toFixed(1)} pt of content but ${allowance} ${
      allowance === 1 ? 'page allows' : 'pages allow'
    } ${allowed.toFixed(1)} pt at ${last.body} pt`,
  );
}

/** Reports which body size, leading and page count fit, or throws when the content runs past the allowance. */
export function resumeFit(doc: ResumeDocument): ResumeFit {
  const { tier, layout } = chooseLayout(doc);
  return {
    bodySize: tier.body,
    leading: tier.leading,
    pages: layout.pages.length,
    usedHeight: layout.usedHeight,
    availableHeight: PAGE_CAPACITY * pagesAllowed(doc.role),
  };
}

/** Renders one resume as a complete PDF, or throws when the content runs past the role page allowance. */
export function buildResumePdf(doc: ResumeDocument): string {
  const { layout } = chooseLayout(doc);
  return assemblePdf(
    layout.pages.map((ops) => `0 g 0 G\n${ops.join('\n')}`),
    doc.title,
  );
}

