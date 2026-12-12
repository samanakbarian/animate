// Rena tidsfunktioner (testbara utan WebGL).

import type { Look } from './film';

export const sstep = (a: number, b: number, x: number) => {
  if (a === b) return x < a ? 0 : 1;
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** Tagningens vikt vid t: tonar in över fadeIn från start och ut över fadeOut mot slut. */
export function shotWeight(s: { start: number; end: number; fadeIn?: number; fadeOut?: number }, t: number): number {
  if (t < s.start || t >= s.end) return 0;
  const fi = s.fadeIn ?? 0,
    fo = s.fadeOut ?? 0;
  const a = fi > 0 ? sstep(s.start, s.start + fi, t) : 1;
  const b = fo > 0 ? 1 - sstep(s.end - fo, s.end, t) : 1;
  return a * b;
}

/** Skyltens opacitet vid lokal tid lt (in 0.35 s, ut 0.45 s). */
export function captionAlpha(lt: number, at: number, dur: number): number {
  return sstep(at, at + 0.35, lt) * (1 - sstep(at + dur - 0.45, at + dur, lt));
}

/** Blandar tagningarnas look-ändringar över grundlooken, viktat. */
export function mixLook(base: Look, parts: { look?: Partial<Look>; w: number }[]): Look {
  const out = { ...base };
  const total = parts.reduce((s, p) => s + p.w, 0);
  if (total <= 0) return out;
  for (const key of Object.keys(base) as (keyof Look)[]) {
    let v = 0;
    for (const p of parts) v += (p.look?.[key] ?? base[key]) * p.w;
    out[key] = v / total;
  }
  return out;
}
