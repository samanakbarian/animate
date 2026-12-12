import { describe, expect, it } from 'vitest';
import { DURATION, ROWS, SHOTS } from './timeline';
import { SCENES } from './scenes';

describe('GRYNING tidslinje', () => {
  it('är exakt en minut och börjar på noll', () => {
    expect(SHOTS[0].start).toBe(0);
    expect(SHOTS[SHOTS.length - 1].end).toBe(DURATION);
  });
  it('tagningarna går framåt och överlappar bara i övertoningen', () => {
    for (let i = 1; i < SHOTS.length; i++) {
      expect(SHOTS[i].start).toBeGreaterThan(SHOTS[i - 1].start);
      expect(SHOTS[i - 1].end - SHOTS[i].start).toBeLessThanOrEqual(0.31);
    }
  });
  it('slutet får minst sju sekunder', () => {
    const last = SHOTS[SHOTS.length - 1];
    expect(last.end - last.start).toBeGreaterThanOrEqual(7);
  });
  it('varje tagning pekar på en scen som finns', () => {
    for (const s of SHOTS) expect(SCENES[s.scene]).toBeDefined();
  });
  it('texterna är korta', () => {
    for (const r of ROWS) if (r.caption) expect(r.caption.text.split(' ').length).toBeLessThanOrEqual(4);
  });
});
