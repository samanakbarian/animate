import { describe, expect, it } from 'vitest';
import { captionAlpha, mixLook, shotWeight } from './timing';
import { DEFAULT_LOOK } from './film';

describe('shotWeight', () => {
  const s = { start: 2, end: 6, fadeIn: 1, fadeOut: 1 };
  it('är noll utanför tagningen', () => {
    expect(shotWeight(s, 1.9)).toBe(0);
    expect(shotWeight(s, 6)).toBe(0);
  });
  it('tonar in och ut', () => {
    expect(shotWeight(s, 2.5)).toBeCloseTo(0.5);
    expect(shotWeight(s, 4)).toBe(1);
    expect(shotWeight(s, 5.5)).toBeCloseTo(0.5);
  });
  it('hårt klipp utan toning', () => {
    expect(shotWeight({ start: 0, end: 1 }, 0)).toBe(1);
  });
});

describe('captionAlpha', () => {
  it('syns i mitten och är borta efteråt', () => {
    expect(captionAlpha(1, 0.25, 2)).toBe(1);
    expect(captionAlpha(2.3, 0.25, 2)).toBe(0);
  });
});

describe('mixLook', () => {
  it('viktar tagningarnas ändringar', () => {
    const l = mixLook(DEFAULT_LOOK, [
      { look: { white: 1 }, w: 1 },
      { look: {}, w: 1 },
    ]);
    expect(l.white).toBeCloseTo(0.5);
    expect(l.grain).toBe(DEFAULT_LOOK.grain);
  });
});
