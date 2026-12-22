import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { BOTTOM, COUNT, DURATION, HELLO, LINES, MAX, SHOTS, SURFACE, TURN, depthAt } from './timeline';
import { GLYPHS } from './glyphs';
import { SCENES } from './scenes';

describe('10 935 M tidslinje', () => {
  it('täcker hela filmen utan glapp', () => {
    expect(SHOTS[0].start).toBe(0);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i].start).toBeCloseTo(SHOTS[i - 1].end);
    expect(DURATION).toBeLessThan(68);
  });
  it('varje klipp finns i arkivet, och bildrutorna räcker', () => {
    expect(Object.keys(COUNT).sort()).toEqual(klipp.map((k) => k.id).sort());
    for (const s of SHOTS) {
      expect(SCENES[s.scene]).toBeDefined();
      if (!s.clip) continue;
      const last = (s.clip.from ?? 1) - 1 + (s.end - s.start) * 24 * (s.clip.speed ?? 1);
      expect(last, `${s.clip.dir} vid ${s.start}`).toBeLessThanOrEqual(s.clip.count + 0.5);
    }
  });
  it('djupet går bara neråt till botten, och sedan bara uppåt till ytan', () => {
    for (let t = 0.1; t < BOTTOM; t += 0.1) expect(depthAt(t)).toBeGreaterThanOrEqual(depthAt(t - 0.1));
    expect(depthAt(BOTTOM)).toBe(MAX);
    for (let t = TURN + 0.1; t < SURFACE; t += 0.1) expect(depthAt(t)).toBeLessThan(depthAt(t - 0.1));
    expect(depthAt(SURFACE)).toBe(0);
  });
  it('raderna överlappar inte, ryms i bredd och går att skriva', () => {
    LINES.forEach((l, i) => {
      if (i) expect(l.at).toBeGreaterThanOrEqual(LINES[i - 1].to);
      for (const r of l.rows) {
        expect(r.length).toBeLessThanOrEqual(24);
      }
      // Tid att läsa: högst sexton tecken i sekunden, som för undertexter.
      expect(l.rows.join(' ').length / (l.to - l.at)).toBeLessThan(16);
    });
    for (const c of HELLO.rows.join('')) expect(GLYPHS[c], c).toBeDefined();
  });
});
