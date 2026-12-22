import { describe, expect, it } from 'vitest';
import { BEATS, DURATION, SHOTS } from './timeline';
import { SCENES } from './scenes';
import { shown, strokes } from './text';

describe('3:07 AM tidslinje', () => {
  it('täcker hela filmen utan glapp', () => {
    expect(SHOTS[0].start).toBe(0);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i].start).toBeCloseTo(SHOTS[i - 1].end);
    expect(SHOTS[SHOTS.length - 1].end).toBe(DURATION);
  });
  it('varje klipp har en scen, och bildrutorna räcker', () => {
    for (const s of SHOTS) {
      expect(SCENES[s.scene]).toBeDefined();
      if (s.clip) expect((s.clip.from ?? 1) - 1 + (s.end - s.start) * 24 * (s.clip.speed ?? 1)).toBeLessThanOrEqual(s.clip.count + 0.5);
    }
  });
  it('allt hon skriver blir klart innan AI:n svarar, och varje rad hinner läsas', () => {
    for (const b of BEATS) {
      const len = b.end - b.start;
      const done = b.her ? strokes(b.her).at(-1)!.at : 0;
      expect(len - done).toBeGreaterThanOrEqual(0.7);
      for (const l of b.ai ?? []) {
        expect(l.at).toBeGreaterThan(done + 0.3);
        expect(len - l.at).toBeGreaterThanOrEqual(1.5);
      }
    }
  });
  it('hon hinner skriva ”i miss her” och sudda det', () => {
    const her = BEATS[1].her!;
    const all = strokes(her).map((k) => k.text);
    expect(all).toContain('i miss her');
    expect(all).toContain('');
    expect(shown(her, 99)).toBe('what should i say to her');
  });
});
