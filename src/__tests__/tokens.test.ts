// Guardrail tests for the design tokens: fourteen palettes, identical token names, AA contrast, distinct accents.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const tokensCss = readFileSync(join(process.cwd(), 'src', 'styles', 'tokens.css'), 'utf8');
const cvCss = readFileSync(join(process.cwd(), 'src', 'styles', 'cv.css'), 'utf8');

const ROLES = ['research', 'data', 'dataquality', 'support', 'bi', 'qa', 'frontend'];
const THEMES = ['light', 'dark'] as const;

type Palette = Record<string, string>;

function parsePalettes(source: string): Record<string, Palette> {
  const palettes: Record<string, Palette> = {};
  const block = /html\[data-role='([a-z]+)'\]\[data-theme='(light|dark)'\]\s*\{([\s\S]*?)\}/g;
  for (const match of source.matchAll(block)) {
    const [, role, theme, body] = match;
    const tokens: Palette = {};
    for (const declaration of body.split(';')) {
      const separator = declaration.indexOf(':');
      if (separator === -1) continue;
      const name = declaration.slice(0, separator).trim();
      if (name.startsWith('--')) tokens[name] = declaration.slice(separator + 1).trim();
    }
    palettes[`${role}/${theme}`] = tokens;
  }
  return palettes;
}

const palettes = parsePalettes(tokensCss);
const paletteKeys = Object.keys(palettes);

function toRgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
}

function channel(value: number): number {
  return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
}

function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map(channel) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground: string, background: string): number {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function hue(hex: string): number {
  const [r, g, b] = toRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return 0;
  const raw = max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return (raw * 60 + 360) % 360;
}

function huesByTheme(theme: (typeof THEMES)[number]): Record<string, number> {
  return Object.fromEntries(
    ROLES.map((role) => [role, hue(palettes[`${role}/${theme}`]['--accent'])]),
  );
}

describe('tokens.css palettes', () => {
  it('declares exactly fourteen role/theme palettes', () => {
    const expected = ROLES.flatMap((role) => THEMES.map((theme) => `${role}/${theme}`)).sort();
    expect(paletteKeys.sort()).toEqual(expected);
  });

  it('uses the same token names in every palette', () => {
    const reference = Object.keys(palettes['research/dark']).sort();
    expect(reference.length).toBeGreaterThanOrEqual(10);
    for (const key of paletteKeys) {
      expect(Object.keys(palettes[key]).sort(), key).toEqual(reference);
    }
  });

  it('stores every palette colour as a six-digit hex value', () => {
    for (const key of paletteKeys) {
      for (const [name, value] of Object.entries(palettes[key])) {
        expect(value, `${key} ${name}`).toMatch(/^#[0-9A-Fa-f]{6}$/);
      }
    }
  });

  it('keeps every palette at AA contrast on its own surfaces', () => {
    for (const key of paletteKeys) {
      const palette = palettes[key];
      expect(
        contrast(palette['--accent'], palette['--surface']),
        `${key} accent/surface`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(palette['--accent'], palette['--on-accent']),
        `${key} accent/on-accent`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(palette['--on-surface'], palette['--surface']),
        `${key} on-surface/surface`,
      ).toBeGreaterThanOrEqual(7);
      expect(
        contrast(palette['--on-surface-muted'], palette['--surface']),
        `${key} muted/surface`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(palette['--on-surface'], palette['--accent-soft']),
        `${key} on-surface/accent-soft`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(palette['--focus-ring'], palette['--surface']),
        `${key} focus-ring/surface`,
      ).toBeGreaterThanOrEqual(3);
    }
  });

  it('keeps borders visible against the surface without competing with it', () => {
    for (const key of paletteKeys) {
      const palette = palettes[key];
      expect(palette['--border'], `${key} border`).not.toBe(palette['--surface']);
      expect(contrast(palette['--border'], palette['--surface']), `${key} border`).toBeGreaterThan(1.1);
    }
  });

  it('gives each role a distinct accent hue inside one theme', () => {
    for (const theme of THEMES) {
      const accents = ROLES.map((role) => palettes[`${role}/${theme}`]['--accent'].toUpperCase());
      expect(new Set(accents).size, `${theme} unique accents`).toBe(ROLES.length);
      const hues = huesByTheme(theme);

      for (let i = 0; i < ROLES.length; i += 1) {
        for (let j = i + 1; j < ROLES.length; j += 1) {
          const gap = Math.abs(hues[ROLES[i]] - hues[ROLES[j]]);
          const distance = gap > 180 ? 360 - gap : gap;
          // User story 04 asks for accents at least 20° apart in HSL hue so no two roles read alike.
          expect(distance, `${theme} ${ROLES[i]} vs ${ROLES[j]}`).toBeGreaterThanOrEqual(20);
        }
      }
    }
  });
});

describe('frontend spring palette', () => {
  // The seventh mode lives in the only green window the guardrail leaves open: above the pine green of `bi`
  // (hue 147.6 light, 149.8 dark) and clear of the teal of `research` (186.2 / 185.7), because the emerald and
  // mint greens offered for this pass sit within 9 degrees of `bi` and the teal within 11 of `research`. A
  // blossom secondary carries no accent duty.
  it('keeps the frontend accent in the spring leaf window with a blossom secondary', () => {
    const light = palettes['frontend/light'];
    const dark = palettes['frontend/dark'];
    expect(hue(light['--accent'])).toBeGreaterThanOrEqual(118);
    expect(hue(light['--accent'])).toBeLessThanOrEqual(127);
    expect(hue(dark['--accent'])).toBeGreaterThanOrEqual(118);
    expect(hue(dark['--accent'])).toBeLessThanOrEqual(129);
    expect(hue(light['--accent-2'])).toBeGreaterThanOrEqual(325);
    expect(hue(light['--accent-2'])).toBeLessThanOrEqual(345);
    expect(hue(dark['--accent-2'])).toBeGreaterThanOrEqual(325);
    expect(hue(dark['--accent-2'])).toBeLessThanOrEqual(345);
  });
});

describe('shared motion and footprint tokens', () => {
  it('defines the motion, control and ring tokens once in :root', () => {
    const root = tokensCss.match(/:root\s*\{([\s\S]*?)\}/)?.[1] ?? '';
    for (const name of ['--dur-fast', '--dur-slow', '--ease-rise', '--ctrl', '--ring', '--topbar-h']) {
      expect(root, name).toContain(name);
    }
  });

  it('keeps interactive controls at least 44px tall', () => {
    const control = tokensCss.match(/--ctrl:\s*(\d+)px/)?.[1];
    expect(Number(control)).toBeGreaterThanOrEqual(44);
  });

  it('honours prefers-reduced-motion', () => {
    expect(tokensCss).toContain('@media (prefers-reduced-motion: reduce)');
    expect(tokensCss).toContain('transition-duration: 0.01ms !important');
  });
});

describe('cv.css hygiene', () => {
  it('never hard-codes a hex colour: palettes live in tokens.css only', () => {
    expect(cvCss).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });

  it('has balanced braces', () => {
    const opens = (cvCss.match(/\{/g) ?? []).length;
    const closes = (cvCss.match(/\}/g) ?? []).length;
    expect(opens).toBe(closes);
  });
});

