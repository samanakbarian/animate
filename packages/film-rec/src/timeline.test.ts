import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { COUNT, CUES, DURATION, EARTH, SHOTS, earthPeople } from './timeline';
import { GLYPHS } from './glyphs';
import { SCENES } from './scenes';

describe('PEOPLE: 4 tidslinje', () => {
  it('täcker hela filmen utan glapp', () => {
    expect(SHOTS[0].start).toBe(0);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i].start).toBeCloseTo(SHOTS[i - 1].end);
    expect(DURATION).toBeLessThan(68);
  });
  it('varje klipp finns i arkivet, och bildrutorna räcker', () => {
    expect(Object.keys(COUNT).sort()).toEqual(klipp.map((k) => k.id).sort());
    for (const s of SHOTS) {
      expect(SCENES[s.scene], s.scene).toBeDefined();
      if (!s.clip) continue;
      const last = (s.clip.from ?? 1) - 1 + (s.end - s.start) * 24 * (s.clip.speed ?? 1);
      expect(last, `${s.clip.dir} vid ${s.start}`).toBeLessThanOrEqual(s.clip.count + 0.5);
    }
  });
  it('räknaren hänger ihop mellan tagningarna', () => {
    let n = 0;
    for (const c of CUES)
      for (const [when, value] of c.people ?? []) {
        if (when === 0) expect(value, c.id).toBe(n);
        n = value;
      }
    expect(n).toBe(1);
    for (let t = EARTH.from; t < DURATION - 0.1; t += 0.1) expect(earthPeople(t + 0.1)).toBeLessThanOrEqual(earthPeople(t));
  });
  it('all text går att skriva och ryms', () => {
    for (const c of CUES) {
      for (const [, , rows] of c.lines ?? [])
        for (const r of rows) {
          expect(r.length).toBeLessThanOrEqual(12);
          for (const ch of r) expect(GLYPHS[ch], ch).toBeDefined();
        }
      for (const b of c.boxes ?? []) for (const [, word] of b.label) for (const ch of word) expect(GLYPHS[ch], ch).toBeDefined();
    }
  });
});
