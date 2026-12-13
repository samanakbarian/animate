import { describe, expect, it } from 'vitest';
import { DURATION, SHOTS } from './timeline';
import { SCENES } from './scenes';

describe('HORISONT tidslinje', () => {
  it('är exakt 28 sekunder och börjar på noll', () => {
    expect(SHOTS[0].start).toBe(0);
    expect(SHOTS[SHOTS.length - 1].end).toBe(DURATION);
  });
  it('tagningarna går framåt och överlappar bara i övertoningen', () => {
    for (let i = 1; i < SHOTS.length; i++) {
      expect(SHOTS[i].start).toBeGreaterThan(SHOTS[i - 1].start);
      expect(SHOTS[i - 1].end - SHOTS[i].start).toBeLessThanOrEqual(0.61);
    }
  });
  it('slutet får minst fyra sekunder', () => {
    const last = SHOTS[SHOTS.length - 1];
    expect(last.end - last.start).toBeGreaterThanOrEqual(4);
  });
  it('varje tagning pekar på en scen som finns', () => {
    for (const s of SHOTS) expect(SCENES[s.scene]).toBeDefined();
  });
  it('har ingen text i bild', () => {
    for (const s of SHOTS) expect(s.caption).toBeUndefined();
  });
});
