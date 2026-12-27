// Mode-switch takeover flag tests: one-shot marking, safe clearing and storage-failure handling.
import { describe, expect, it } from 'vitest';
import { TAKEOVER_KEY, TAKEOVER_MS, consumeTakeover, markTakeover } from '../modes/takeover';

function createStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => (data.has(key) ? (data.get(key) as string) : null),
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
}

describe('mode takeover flag', () => {
  it('marks the next load and is consumed exactly once', () => {
    const storage = createStorage();
    expect(consumeTakeover(storage)).toBe(false);
    markTakeover(storage);
    expect(storage.getItem(TAKEOVER_KEY)).toBe('1');
    expect(consumeTakeover(storage)).toBe(true);
    expect(consumeTakeover(storage)).toBe(false);
  });

  it('keeps the transition window between 600 and 900ms', () => {
    expect(TAKEOVER_MS).toBeGreaterThanOrEqual(600);
    expect(TAKEOVER_MS).toBeLessThanOrEqual(900);
  });

  it('survives missing and throwing storage', () => {
    expect(consumeTakeover(null)).toBe(false);
    expect(() => markTakeover(null)).not.toThrow();
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
      removeItem: () => {
        throw new Error('blocked');
      },
    };
    expect(consumeTakeover(blocked)).toBe(false);
    expect(() => markTakeover(blocked)).not.toThrow();
  });
});
