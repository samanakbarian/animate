import { describe, expect, it } from 'vitest';
import klipp from '../arkiv/klipp.json';
import { CARDS, COUNT, DURATION, SHOTS } from './timeline';
import { ALPHABET } from './letters';
import { SCENES } from './scenes';

describe('KARUSELLEN tidslinje', () => {
  it('täcker hela filmen utan glapp', () => {
    expect(SHOTS[0].start).toBe(0);
    for (let i = 1; i < SHOTS.length; i++) {
      expect(SHOTS[i].start).toBeCloseTo(SHOTS[i - 1].end);
      expect(SHOTS[i].end).toBeGreaterThan(SHOTS[i].start);
    }
    expect(SHOTS.at(-1)!.end).toBe(DURATION);
  });
  it('varje klipp finns i arkivet, och bildrutorna räcker', () => {
    const ids = klipp.map((k) => k.id);
    expect(Object.keys(COUNT).sort()).toEqual([...ids].sort());
    for (const s of SHOTS) {
      expect(SCENES[s.scene]).toBeDefined();
      if (!s.clip) continue;
      const last = (s.clip.from ?? 1) - 1 + (s.end - s.start) * 24 * (s.clip.speed ?? 1);
      expect(last, `${s.clip.dir} vid ${s.start}`).toBeLessThanOrEqual(s.clip.count + 0.5);
    }
  });
  it('skyltarna ligger i ordning och överlappar inte', () => {
    for (let i = 1; i < CARDS.length; i++) expect(CARDS[i].at).toBeGreaterThanOrEqual(CARDS[i - 1].to);
  });
  it('alla ord på skyltarna går att skriva med de klippta bokstäverna', () => {
    const words = CARDS.flatMap((c) => (c.kind === 'ord' ? c.words.map(([, w]) => w) : []));
    const all = [...words, 'KARUSELLEN', 'TIO FÖR DE STORA', 'FEM FÖR DE SMÅ', 'HOPPAS PÅ', 'RUNT'].join('');
    for (const ch of all) expect(ALPHABET.has(ch), ch).toBe(true);
  });
});
