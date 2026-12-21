import { describe, expect, it } from 'vitest';
import { DURATION, HOOK, LINES, SHOTS, TYPE } from './timeline';
import { SCENES } from './scenes';

describe('THE LAST GENERATION tidslinje', () => {
  it('börjar på noll och slutar på DURATION', () => {
    expect(SHOTS[0].start).toBe(0);
    expect(SHOTS[SHOTS.length - 1].end).toBe(DURATION);
  });
  it('tagningarna går framåt och överlappar bara i övertoningen', () => {
    for (let i = 1; i < SHOTS.length; i++) {
      expect(SHOTS[i].start).toBeGreaterThan(SHOTS[i - 1].start);
      expect(SHOTS[i - 1].end - SHOTS[i].start).toBeLessThanOrEqual(2.01);
    }
  });
  it('slutet får minst fyra sekunder', () => {
    const last = SHOTS[SHOTS.length - 1];
    expect(last.end - last.start).toBeGreaterThanOrEqual(4);
  });
  it('varje tagning pekar på en scen som finns', () => {
    for (const s of SHOTS) expect(SCENES[s.scene]).toBeDefined();
  });
  it('varje textrad hinner synas minst två sekunder', () => {
    for (const l of LINES) expect(l.end - l.start).toBeGreaterThanOrEqual(2);
  });
  it('kroken finns från början', () => {
    expect(HOOK.spans[0].start).toBeLessThan(0.5);
  });
  it('AI:n hinner skriva klart och står kvar en stund', () => {
    const last = TYPE.parts[TYPE.parts.length - 1];
    const done = TYPE.start + last.at + last.text.length / TYPE.cps;
    expect(TYPE.end - done).toBeGreaterThanOrEqual(1.5);
  });
});
