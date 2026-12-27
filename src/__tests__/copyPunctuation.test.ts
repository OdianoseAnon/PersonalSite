// Copy guardrail test: every rendered string in uiCopy, roleModes and cvData stays free of dashes, underscores and sales phrasing.
import { describe, expect, it } from 'vitest';
import { uiCopy } from '../copy/uiCopy';
import { cvData } from '../cv/cvData';
import { roleModes } from '../modes/roleModes';

const FORBIDDEN_PUNCTUATION = /[\u2010-\u2015\u2018\u2019\u201c\u201d_-]/;
const SALES_PHRASES = [
  'passionate',
  'leverage',
  'cutting edge',
  'world class',
  'seamless',
  'synergy',
  'rockstar',
  'ninja',
  'guru',
  'best in class',
  'revolutionary',
  'unlock',
  'empower',
];
const SKIP_KEYS = new Set(['id', 'url', 'code', 'href', 'key']);

function collectStrings(value: unknown, key: string, out: string[]): void {
  if (typeof value === 'string') {
    if (!SKIP_KEYS.has(key)) out.push(value);
    return;
  }
  if (typeof value === 'function') {
    const arity = (value as (...args: unknown[]) => unknown).length;
    const sample = ['Odianose J. Anon', 'Research Assistant', '91 of 100'][arity - 1] ?? 'Sample';
    const args = Array.from({ length: arity }, (_, index) => (index === 0 ? sample : '7'));
    collectStrings((value as (...args: unknown[]) => unknown)(...args), key, out);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, key, out));
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const [entryKey, entryValue] of Object.entries(value)) {
      collectStrings(entryValue, entryKey, out);
    }
  }
}

const renderedStrings = (source: unknown): string[] => {
  const out: string[] = [];
  collectStrings(source, '', out);
  return out;
};

describe('rendered copy punctuation', () => {
  const sources = { uiCopy, roleModes, cvData };

  it('never uses a dash, an underscore or curly quotes in rendered copy', () => {
    const offenders: string[] = [];
    for (const [name, source] of Object.entries(sources)) {
      for (const text of renderedStrings(source)) {
        if (FORBIDDEN_PUNCTUATION.test(text)) offenders.push(`${name}: ${text}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('never uses sales phrasing in rendered copy', () => {
    const offenders: string[] = [];
    for (const [name, source] of Object.entries(sources)) {
      for (const text of renderedStrings(source)) {
        const lower = text.toLowerCase();
        for (const phrase of SALES_PHRASES) {
          if (lower.includes(phrase)) offenders.push(`${name}: ${phrase} in ${text}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it('keeps every rendered string trimmed and free of doubled spaces', () => {
    const offenders: string[] = [];
    for (const [name, source] of Object.entries(sources)) {
      for (const text of renderedStrings(source)) {
        if (text !== text.trim() || /\s{2,}/.test(text)) offenders.push(`${name}: ${text}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
