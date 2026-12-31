import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { CAM, COUNT, CUES, DURATION, GONE, HOME, SHOTS, lookAt } from './timeline';
import { SCENES } from './scenes';

describe('INGEN tidslinje', () => {
  it('är knappt en minut utan glapp', () => {
    expect(DURATION).toBeGreaterThan(50);
    expect(DURATION).toBeLessThan(64);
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
    for (const c of CUES) expect(c.after ?? CAM[c.id], c.id).toBeDefined();
  });
  it('sista efterbilden är helt glömd innan de kommer hem', () => {
    const last = CUES[CUES.findIndex((c) => c.start === HOME) - 1];
    expect(last.after![2] + last.after![3] * last.d).toBeGreaterThan(0.9);
  });
  it('slutar i svart mitt i nästa avsked, så att filmen kan börja om', () => {
    expect(CUES.at(-1)!.id).toBe('gar');
    expect(lookAt(GONE - 0.1).exposure).toBe(0);
    expect(lookAt(DURATION).exposure).toBeLessThan(-8);
  });
  it('innehåller inga ord, och alla klipp har en fri källa', () => {
    for (const s of SHOTS) expect(s.caption).toBeUndefined();
    for (const k of klipp) expect(k.kalla).toMatch(/public domain/);
  });
});
