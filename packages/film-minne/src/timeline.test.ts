import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { COUNT, CUES, DURATION, FADE, SHOTS } from './timeline';
import { SCENES } from './scenes';
import { writing } from './text';

describe('TRAINING DATA tidslinje', () => {
  it('är ungefär en minut och tonar mellan bilderna', () => {
    expect(DURATION).toBeGreaterThan(60);
    expect(DURATION).toBeLessThan(66);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i - 1].end - SHOTS[i].start).toBeCloseTo(FADE);
  });
  it('varje klipp finns i arkivet, och bildrutorna räcker', () => {
    expect(Object.keys(COUNT).sort()).toEqual(klipp.map((k) => k.id).sort());
    for (const s of SHOTS) {
      expect(SCENES[s.scene], s.scene).toBeDefined();
      if (!s.clip) continue;
      const last = (s.clip.from ?? 1) - 1 + (s.end - s.start) * 24 * (s.clip.speed ?? 1);
      expect(last, s.clip.dir).toBeLessThanOrEqual(s.clip.count + 0.5);
    }
  });
  it('alla amatörfilmer anges som public domain', () => {
    for (const k of klipp) if (k.id !== 'jorden') expect(k.kalla).toContain('public domain');
  });
  it('texterna hinner skrivas och läsas', () => {
    for (const c of CUES) if (c.text) expect(c.d - FADE - c.at! - writing(c.text), c.text).toBeGreaterThan(1.2);
  });
});
