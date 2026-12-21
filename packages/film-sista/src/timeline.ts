// THE LAST GENERATION – klipplista och text. Stående 9:16, 24 bilder/s, engelsk text.
// ”You are the last generation who …”: vardagsögonblick som snart försvinner, ett per rad.
// Sist: ”… who grew up without AI.” Svart skärm, en markör som skriver själv. Jorden, och mörker.
// Ingen musik i filen (läggs på i TikTok). Klippen är fri stockfilm, källor i arkiv/klipp.json.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const DURATION = 47;

interface Row extends Omit<Shot, 'start' | 'end' | 'caption'> {
  /** Tagningens längd (sekunder). */
  d: number;
  /** Textraden under kroken, eller ingen. */
  line?: string;
  /** Vad bilden visar. */
  bild: string;
}

const clip = (dir: string, count: number) => ({ dir: `frames/${dir}`, count });
const skriva = clip('skriva', 168);
const karta = clip('karta', 168);
const kora = clip('kora', 168);
const morfar = clip('morfar', 192);
const lakare = clip('lakare', 168);
const laxa = clip('laxa', 168);
const gitarr = clip('gitarr', 168);
const lera = clip('lera', 192);
const tanka = clip('tanka', 168);
const jorden = clip('jorden', 168);

/** p = [inzoomning, ljusstyrka (0 = standard), värme, färg (1 = källans färg)]. */
const NU = [0.03, 0.68, 0, 1.15] as const;

const shot = (d: number, c: ReturnType<typeof clip> & { from?: number; speed?: number }, line: string, bild: string): Row => ({
  d,
  scene: 'arkiv',
  params: NU,
  clip: c,
  line,
  bild,
});

const rows: Row[] = [
  shot(3.6, skriva, 'who learned to write by hand.', 'Ett barn skriver med penna på rött papper'),
  shot(3.4, karta, 'who got lost with a paper map.', 'En papperskarta uppslagen i bilen'),
  shot(3.4, kora, 'who learned to drive.', 'Händer på ratten, vägen framför'),
  shot(3.6, morfar, 'who asked grandpa, not a machine.', 'En morfar som berättar'),
  shot(3.4, lakare, 'who trusted a human doctor.', 'En läkare håller en bebis'),
  shot(3.4, { ...laxa, speed: 0.8 }, 'who did their own homework.', 'En flicka funderar över läxan'),
  shot(3.4, gitarr, 'who practiced for years to get good.', 'Fingrar på gitarrhalsen'),
  shot(3.4, lera, 'who made things with their own hands.', 'Händer formar lera på drejskivan'),
  shot(3.6, tanka, 'who had to think for themselves.', 'Håret blåser, blicken långt bort'),
  { d: 3.0, scene: 'svart', line: 'who grew up without AI.', bild: 'Svart' },
  { d: 6.4, scene: 'svart', bild: 'Svart skärm; en markör skriver själv' },
  {
    d: 0,
    scene: 'arkiv',
    params: [0.05, 0.9, 0.1, 0.8],
    clip: { ...jorden, speed: 0.75 },
    fadeIn: 0.6,
    fadeOut: 0.01,
    line: 'to be the smartest thing on Earth.',
    bild: 'Jorden, liten bakom rymdskeppet; allt blir mörkt',
  },
];

function build(list: Row[]): Shot[] {
  let t = 0;
  return list.map((r, i) => {
    const last = i === list.length - 1;
    const start = last ? t - (r.fadeIn ?? 0) : t;
    const end = last ? DURATION : start + r.d;
    t = end;
    return { start, end, scene: r.scene, params: r.params, clip: r.clip, look: r.look, fadeIn: r.fadeIn ?? 0, fadeOut: r.fadeOut ?? 0 };
  });
}

export const SHOTS = build(rows);
export const ROWS = rows;

/** Textrader med tider (läses av textlagret). */
export const LINES = rows.flatMap((r, i) => (r.line ? [{ text: r.line, start: SHOTS[i].start + 0.25, end: SHOTS[i].end - 0.05 }] : []));

/** Kroken överst: hela vägen till AI:n, och tillbaka med jorden. */
export const HOOK = {
  text: 'You are the last generation',
  spans: [
    { start: 0.15, end: SHOTS[9].end - 0.05 },
    { start: SHOTS[11].start + 0.6, end: DURATION - 0.6 },
  ],
};

/** AI:n på den svarta skärmen: text som skrivs tecken för tecken, med pauser. */
export const TYPE = {
  start: SHOTS[10].start + 0.5,
  end: SHOTS[10].end - 0.1,
  /** Tecken per sekund. */
  cps: 16,
  parts: [
    { at: 0.6, text: 'Hello.' },
    { at: 2.0, text: '\nI’ll take it from here.' },
  ],
};

const sstep = (a: number, b: number, t: number) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** Ren, nutida bild: nästan inget korn eller flimmer. Svärtan i slutet. */
export function lookAt(t: number): Partial<Look> {
  const ut = sstep(DURATION - 2.2, DURATION - 0.2, t);
  return {
    warmth: 0,
    saturation: 1.05,
    lift: 0,
    vignette: 0.35,
    exposure: -9 * ut * ut,
    flicker: 0.05,
    weave: 0,
    grain: 0.18,
    dust: 0,
    halation: 0.2,
    bloom: 0.05,
    fringe: 0,
    textAfter: 1,
  };
}
