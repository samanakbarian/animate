import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { COUNT, CUES, DURATION, SHOTS } from './timeline';
import { SCENES } from './scenes';

describe('SINGULARITY tidslinje', () => {
  it('är en dryg minut utan glapp', () => {
    expect(DURATION).toBeGreaterThan(60);
    expect(DURATION).toBeLessThan(75);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i - 1].end - SHOTS[i].start).toBeCloseTo(CUES[i].fade ?? 0);
  });
  it('varje klipp finns i arkivet, och bildrutorna räcker', () => {
    expect(Object.keys(COUNT).sort()).toEqual(klipp.map((k) => k.id).sort());
    for (const s of SHOTS) {
      expect(SCENES[s.scene], s.scene).toBeDefined();
      const c = s.clip!;
      const last = (c.from ?? 1) - 1 + (s.end - s.start) * 24 * (c.speed ?? 1);
      expect(last, c.dir).toBeLessThanOrEqual(c.count + 0.5);
    }
  });
  it('innehåller inga ord', () => {
    for (const s of SHOTS) expect(s.caption).toBeUndefined();
  });
  it('alla klipp har en fri källa', () => {
    for (const k of klipp) if (k.id !== 'jorden') expect(k.kalla).toMatch(/public domain|NASA/);
  });
});
