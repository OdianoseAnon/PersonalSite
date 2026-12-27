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

function saturation(hex: string): number {
  const [r, g, b] = toRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return 0;
  const lightness = (max + min) / 2;
  return delta / (1 - Math.abs(2 * lightness - 1));
}

function huesByTheme(theme: (typeof THEMES)[number]): Record<string, number> {
  return Object.fromEntries(
    ROLES.map((role) => [role, hue(palettes[`${role}/${theme}`]['--accent'])]),
  );
}

/** Shortest arc between two hues, so 350 and 10 read as 20 degrees apart. */
function hueGap(one: string, other: string): number {
  const gap = Math.abs(hue(one) - hue(other));
  return gap > 180 ? 360 - gap : gap;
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
      // Hover states paint the accent on the soft tint, so that pair holds AA as well.
      expect(
        contrast(palette['--accent'], palette['--accent-soft']),
        `${key} accent/accent-soft`,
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

describe('frontend poppy palette', () => {
  // The seventh mode must never read as a clone of `bi` or `research`, so its accent stays at least 60 degrees
  // of hue from both in each theme. Light mode paints palette #2748 on warm cream: espresso ink carries body copy,
  // a lifted poppy terracotta carries `--accent`, and a cerulean blue echoing the dark secondary carries
  // `--accent-2` for the emblem, browser-frame details and decorative borders. The poppy is wedged between the
  // `qa` red at 358.2 and the `dataquality` amber at 39.1, so it has to stay inside the 18.2 to 19.1 sliver while
  // clearing both roles by 20 degrees. Dark mode keeps the pale gold because the dark warm arc is shut: `qa` dark
  // at 4.5 and `dataquality` dark at 38.7 leave no 20 degree gap for an orange to sit in, and `bi` and `research`
  // take the cool half. Green, mint, emerald and teal occupy hue 100 to 195, so no frontend surface may sit there
  // and both secondaries keep a cerulean hue at least 45 degrees from the accent.
  const LOCKOUT = ['bi', 'research'] as const;
  const GREEN_BAND = { from: 100, to: 195 };
  const POPPY_ARC = { from: 10, to: 30 };
  const NIGHT_GOLD = { from: 59, to: 88 };
  const CERULEAN_ARC = { from: 195, to: 215 };
  const SAND = { from: 25, to: 50 };

  it('keeps the frontend accent at least 60 degrees of hue from bi and research', () => {
    for (const theme of THEMES) {
      for (const role of LOCKOUT) {
        expect(
          hueGap(palettes[`frontend/${theme}`]['--accent'], palettes[`${role}/${theme}`]['--accent']),
          `${theme} frontend vs ${role}`,
        ).toBeGreaterThanOrEqual(60);
      }
    }
  });

  it('wedges the light poppy vermilion between the qa red and the dataquality amber', () => {
    const accent = palettes['frontend/light']['--accent'];
    expect(hue(accent)).toBeGreaterThanOrEqual(POPPY_ARC.from);
    expect(hue(accent)).toBeLessThanOrEqual(POPPY_ARC.to);
    expect(saturation(accent), 'poppy saturation').toBeGreaterThanOrEqual(0.75);
    for (const neighbour of ['qa', 'dataquality']) {
      expect(
        hueGap(accent, palettes[`${neighbour}/light`]['--accent']),
        `${neighbour} light`,
      ).toBeGreaterThanOrEqual(20);
    }
  });

  it('keeps the dark gold because the dark warm arc leaves no room for a warm accent', () => {
    const accent = palettes['frontend/dark']['--accent'];
    expect(hue(accent)).toBeGreaterThanOrEqual(NIGHT_GOLD.from);
    expect(hue(accent)).toBeLessThanOrEqual(NIGHT_GOLD.to);
    // The premise of that exception: qa red and dataquality amber pinch the dark warm arc shut.
    expect(
      hueGap(palettes['qa/dark']['--accent'], palettes['dataquality/dark']['--accent']),
    ).toBeLessThan(40);
  });

  it('keeps a cerulean secondary at least 45 degrees from the accent in both themes', () => {
    for (const theme of THEMES) {
      const palette = palettes[`frontend/${theme}`];
      expect(hue(palette['--accent-2']), `${theme} accent-2`).toBeGreaterThanOrEqual(CERULEAN_ARC.from);
      expect(hue(palette['--accent-2']), `${theme} accent-2`).toBeLessThanOrEqual(CERULEAN_ARC.to);
      expect(
        hueGap(palette['--accent'], palette['--accent-2']),
        `${theme} accent vs accent-2`,
      ).toBeGreaterThanOrEqual(45);
      expect(
        contrast(palette['--accent-2'], palette['--surface']),
        `${theme} accent-2/surface`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps every frontend surface out of the green, mint and teal band', () => {
    for (const theme of THEMES) {
      const palette = palettes[`frontend/${theme}`];
      for (const name of ['--surface', '--surface-2', '--accent-soft']) {
        const value = hue(palette[name]);
        expect(
          value < GREEN_BAND.from || value > GREEN_BAND.to,
          `${theme} ${name} hue ${value.toFixed(1)}`,
        ).toBe(true);
      }
    }
  });

  it('builds the light surfaces from warm cream and sand rather than a cool wash', () => {
    const palette = palettes['frontend/light'];
    for (const name of ['--surface', '--surface-2', '--accent-soft']) {
      const value = hue(palette[name]);
      expect(value, `${name} sand`).toBeGreaterThanOrEqual(SAND.from);
      expect(value, `${name} sand`).toBeLessThanOrEqual(SAND.to);
    }
  });

  it('holds the light poppy at high contrast instead of a washed-out pastel', () => {
    const palette = palettes['frontend/light'];
    expect(contrast(palette['--accent'], palette['--surface']), 'accent/surface').toBeGreaterThanOrEqual(
      5,
    );
    expect(
      contrast(palette['--accent'], palette['--on-accent']),
      'accent/on-accent',
    ).toBeGreaterThanOrEqual(5.5);
    expect(
      contrast(palette['--on-surface'], palette['--surface']),
      'on-surface/surface',
    ).toBeGreaterThanOrEqual(12);
    expect(
      contrast(palette['--on-surface-muted'], palette['--surface']),
      'muted/surface',
    ).toBeGreaterThanOrEqual(4.5);
  });
});

describe('bi surface and dataquality gold alignment', () => {
  // `bi` owns the green family, so its dark surface is green tinted while the accent keeps its emerald hue.
  // `dataquality` owns gold, so the light accent holds the hue of the amber the dark palette already runs.
  it('keeps the bi accent emerald while its dark surface turns green tinted', () => {
    const palette = palettes['bi/dark'];
    expect(hue(palette['--accent'])).toBeGreaterThanOrEqual(140);
    expect(hue(palette['--accent'])).toBeLessThanOrEqual(160);
    expect(hue(palette['--surface'])).toBeGreaterThanOrEqual(100);
    expect(hue(palette['--surface'])).toBeLessThanOrEqual(160);
  });

  it('holds the dataquality light gold within 8 degrees of its dark gold', () => {
    for (const name of ['--accent', '--focus-ring']) {
      expect(
        hueGap(palettes['dataquality/light'][name], palettes['dataquality/dark'][name]),
        name,
      ).toBeLessThanOrEqual(8);
    }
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

  it('keeps mission cards free of the scanline sweep and LIVE badge rules', () => {
    expect(cvCss).not.toMatch(/\.mission-(?:scan|status|top)\b/);
    expect(cvCss).not.toContain('@keyframes mission-scan');
  });
});

