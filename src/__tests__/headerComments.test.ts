// Repo guardrail test: every source file under src/ must open with an objective comment.
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { describe, expect, it } from 'vitest';

const sourceRoot = join(process.cwd(), 'src');
const sourceExtensions = new Set(['.ts', '.tsx', '.css']);

function listSourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      return listSourceFiles(fullPath);
    }
    return sourceExtensions.has(extname(entry.name)) ? [fullPath] : [];
  });
}

describe('header comments', () => {
  it('every source file opens with a comment line', () => {
    const offenders = listSourceFiles(sourceRoot).filter((file) => {
      const firstLine = readFileSync(file, 'utf8').split(/\r?\n/)[0].trim();
      return !firstLine.startsWith('//') && !firstLine.startsWith('/*');
    });

    expect(offenders).toEqual([]);
  });
});
