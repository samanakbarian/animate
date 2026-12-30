import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { CAM, COUNT, CUES, DURATION, GONE, RETURN, SHOTS, lookAt } from './timeline';
import { SCENES } from './scenes';

describe('INGEN tidslinje', () => {
  it('är drygt en minut utan glapp', () => {
    expect(DURATION).toBeGreaterThan(60);
    expect(DURATION).toBeLessThan(80);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i - 1].end - SHOTS[i].start).toBeCloseTo(CUES[i].fade ?? 0);
  });
  it('varje klipp finns i arkivet och används, och bildrutorna räcker', () => {
    expect(Object.keys(COUNT).sort()).toEqual(klipp.map((k) => k.id).sort());
    expect([...new Set(CUES.map((c) => c.id))].sort()).toEqual(Object.keys(COUNT).sort());
    for (const s of SHOTS) {
      expect(SCENES[s.scene], s.scene).toBeDefined();
      const c = s.clip!;
      const last = (c.from ?? 1) - 1 + (s.end - s.start) * 24 * (c.speed ?? 1);
      expect(last, c.dir).toBeLessThanOrEqual(c.count + 0.5);
    }
    for (const c of CUES) expect(CAM[c.id], c.id).toBeDefined();
  });
  it('börjar och slutar vid samma bord, och de försvinner igen', () => {
    expect(CUES.at(-1)!.id).toBe(CUES[0].id);
    expect(GONE - RETURN).toBeLessThan(1.5);
    expect(lookAt(DURATION).exposure).toBeLessThan(-8);
  });
  it('innehåller inga ord, och alla klipp har en fri källa', () => {
    for (const s of SHOTS) expect(s.caption).toBeUndefined();
    for (const k of klipp) if (k.id !== 'jorden') expect(k.kalla).toMatch(/public domain/);
  });
});
