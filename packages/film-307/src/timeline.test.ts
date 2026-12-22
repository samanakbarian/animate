import { describe, expect, it } from 'vitest';
import { CPS, DURATION, SCREENS, SHOTS } from './timeline';
import { SCENES } from './scenes';
import { typed } from './text';

describe('3:07 AM tidslinje', () => {
  it('täcker hela filmen utan glapp', () => {
    expect(SHOTS[0].start).toBe(0);
    for (let i = 1; i < SHOTS.length; i++) expect(SHOTS[i].start).toBeCloseTo(SHOTS[i - 1].end);
    expect(SHOTS[SHOTS.length - 1].end).toBe(DURATION);
  });
  it('slutet får minst fyra sekunder', () => {
    const last = SHOTS[SHOTS.length - 1];
    expect(last.end - last.start).toBeGreaterThanOrEqual(4);
  });
  it('varje tagning har en scen, och klippen räcker', () => {
    for (const s of SHOTS) {
      expect(SCENES[s.scene]).toBeDefined();
      if (s.clip) expect((s.end - s.start) * 24 * (s.clip.speed ?? 1)).toBeLessThanOrEqual(s.clip.count);
    }
  });
  it('varje meddelande skrivs klart och hinner läsas', () => {
    for (const s of SCREENS)
      for (const m of s.chat) {
        const done = m.at + m.text.length / CPS[m.who];
        expect(s.end - s.start - done).toBeGreaterThanOrEqual(1);
        expect(typed(m, done)).toBe(m.text);
        expect(typed(m, m.at - 0.01)).toBe('');
      }
  });
  it('nästa meddelande börjar först när det förra är klart', () => {
    for (const s of SCREENS)
      for (let i = 1; i < s.chat.length; i++) {
        const p = s.chat[i - 1];
        expect(s.chat[i].at).toBeGreaterThan(p.at + p.text.length / CPS[p.who]);
      }
  });
});
