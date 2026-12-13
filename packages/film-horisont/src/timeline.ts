// HORISONT – klipplistan. Uppföljaren till GRYNING: 28 sekunder, stående 9:16, 24 bilder/s.
// GRYNING slutade med raketen på väg upp. Här fortsätter vi: steget släpper, jorden krymper och
// försvinner bakom månen, datorhallarna, allt går fortare – och sist färden in i ett svart hål.
// Görs för den nedsaktade versionen av Solitude (läggs på i TikTok). Ingen text i bild.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const DURATION = 28;
/** Övertoning mellan tagningar (sekunder) när inget annat anges. */
const X = 0.5;

interface Row extends Omit<Shot, 'start' | 'end' | 'caption'> {
  /** Tagningens längd inklusive övertoning. */
  d: number;
  /** Vad tagningen står för i berättelsen (syns inte i bild). */
  vad: string;
  /** Vad bilden visar. Källor i arkiv/klipp.json. */
  bild: string;
  /** Överlapp mot förra tagningen (sekunder); 0 = hårt klipp. */
  x?: number;
}

const clip = (dir: string, count: number) => ({ dir: `frames/${dir}`, count });
const tandning = clip('tandning', 192);
const ring = clip('ring', 288);
const jorden = clip('jorden', 168);
const manen = clip('manen', 192);
const solflamma = clip('solflamma', 264);
const jordnedgang = clip('jordnedgang', 97);
const hall = clip('hall', 312);
const kablar = clip('kablar', 361);
const kretskort = clip('kretskort', 360);
const sol = clip('sol', 96);
const svartHal = clip('svart-hal', 360);
const storta = clip('storta', 960);
const eamesHjarna = clip('eames-hjarna', 67);
const eamesHuvud = clip('eames-huvud', 106);
const eamesLjus = clip('eames-ljus', 336);
const eamesHal = clip('eames-hal', 192);

/** Arkivtagning: p = [inzoomning, ljusstyrka (0 = standard), värme, färg (0 = svartvitt)]. */
type P = readonly [number, number, number, number];
const FARG: P = [0.03, 0, 0.15, 0.9];

// Allt går fortare: glimtar med hårda klipp, varje kortare än den förra. Maskinens bilder blandas
// med Eames 1950-talsbilder av tankar som ljus och mönster.
const GLIMT: [Row['clip'], P, number][] = [
  [kretskort, [0, 0.8, 0.1, 0.8], 40],
  [eamesLjus, [0, 0.9, 0.2, 0.7], 150],
  [solflamma, [0, 0.8, 0.2, 1], 60],
  [kablar, [0, 0.8, 0.1, 0.8], 200],
  [eamesHjarna, [0, 0.85, 0.2, 0.7], 10],
  [sol, [0, 0, 2.6, 0], 20],
  [tandning, [0, 0.9, 0.1, 1], 100],
  [eamesHal, [0, 0.85, 0.2, 0.6], 40],
  [hall, [0, 0.8, 0.1, 0.8], 160],
  [manen, [0, 0.75, 0.1, 0.6], 60],
  [eamesLjus, [0, 0.9, 0.2, 0.7], 220],
  [ring, [0, 0.68, 0.1, 1], 150],
  [eamesHuvud, [0, 0.9, 0.2, 0.7], 80],
  [kretskort, [0, 0.8, 0.1, 0.8], 250],
  [solflamma, [0, 0.8, 0.2, 1], 160],
];
const glimtar: Row[] = [];
{
  let d = 0.45;
  for (const [c, params, from] of GLIMT) {
    glimtar.push({ d, x: 0, scene: 'arkiv', params, clip: { ...c!, from }, vad: 'accelerationen', bild: `glimt: ${c!.dir.slice(7)}` });
    d = Math.max(0.125, d * 0.86);
  }
}

const rows: Row[] = [
  // Uppåt: andra steget tänds med jorden under, mellansteget faller bort.
  {
    d: 3.0,
    scene: 'arkiv',
    params: [0.05, 0.9, 0.1, 1],
    clip: { ...tandning, from: 60 },
    fadeIn: 0.6,
    vad: 'steget tänds',
    bild: 'Raketens andra steg tänds, jorden blå under (Apollo)',
  },
  {
    d: 3.2,
    x: 0,
    scene: 'arkiv',
    params: [0.07, 0.68, 0.1, 1],
    clip: { ...ring, from: 1 },
    vad: 'steget släpper',
    bild: 'Mellansteget faller bort i mörkret, sett från raketen',
  },
  // Bort från jorden.
  {
    d: 3.4,
    x: 0.6,
    scene: 'arkiv',
    params: [0.04, 0.9, 0.1, 0.8],
    clip: jorden,
    vad: 'jorden krymper',
    bild: 'Jorden blir allt mindre bakom rymdskeppet',
  },
  {
    d: 3.2,
    x: 0.6,
    scene: 'arkiv',
    params: [0.12, 0.85, 0.05, 0.7],
    clip: jordnedgang,
    vad: 'jorden försvinner',
    bild: 'Jorden, en blå prick, glider in bakom månen (Artemis I, 250 × fortare)',
  },
  // Det vi bygger hemma.
  {
    d: 2.8,
    x: 0.5,
    scene: 'arkiv',
    params: [0.08, 0.8, 0.1, 0.8],
    clip: hall,
    vad: 'datorhallen',
    bild: 'Rader av datorskåp i en superdatorhall',
  },
  { d: 2.0, x: 0, scene: 'arkiv', params: FARG, clip: { ...kablar, from: 30 }, vad: 'maskinen', bild: 'Kablar och fläktar, tätt' },
  // Tanken: ljus som tänds i ett huvud (Eames, 1953).
  {
    d: 2.2,
    x: 0.3,
    scene: 'arkiv',
    params: [0.1, 0.9, 0.2, 0.7],
    clip: eamesHuvud,
    vad: 'tanken',
    bild: 'Ett huvud i siluett där ljuspunkter tänds (A Communications Primer, 1953)',
  },
  ...glimtar,
  // Händelsehorisonten.
  {
    d: 3.3,
    x: 0,
    scene: 'arkiv',
    params: [0.05, 0.45, 0, 1],
    clip: { ...svartHal, speed: 2.6 },
    vad: 'det svarta hålet',
    bild: 'Ett svart hål närmar sig (simulering från NASA:s superdator)',
  },
  {
    d: 0,
    x: 0.4,
    scene: 'arkiv',
    params: [0.03, 0.9, 0, 1],
    clip: { ...storta, from: 72, speed: 3.2 },
    fadeOut: 0.01,
    vad: 'singulariteten',
    bild: 'Färden in i det svarta hålet, genom horisonten, till svart',
  },
];

/** Bygger tagningar ur raderna; sista tagningen fyller ut till DURATION. */
function build(list: Row[]): Shot[] {
  const out: Shot[] = [];
  let t = 0;
  list.forEach((r, i) => {
    const last = i === list.length - 1;
    const x = r.x ?? X;
    const start = i === 0 ? 0 : t - x;
    const end = last ? DURATION : start + r.d;
    out.push({
      start,
      end,
      scene: r.scene,
      params: r.params,
      clip: r.clip,
      look: r.look,
      fadeIn: r.fadeIn ?? (i === 0 ? 0 : x),
      fadeOut: r.fadeOut ?? (last ? 0 : (list[i + 1]?.x ?? X)),
    });
    t = end;
  });
  return out;
}

export const SHOTS = build(rows);
export const ROWS = rows;

const sstep = (a: number, b: number, t: number) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const ACC_START = SHOTS.find((_, i) => rows[i]?.vad === 'accelerationen')!.start;
const HOLE = SHOTS[SHOTS.length - 2].start;

/**
 * Kallare och hårdare än GRYNING. Glimtarna drar upp flimmer, darr och ljus; vid det svarta hålet
 * blir det stilla, ett vitt blixtljus i klippet, och sist slocknar allt till svart.
 */
export function lookAt(t: number): Partial<Look> {
  const acc = sstep(ACC_START, HOLE, t) * (t < HOLE ? 1 : 0);
  const blixt = t >= HOLE ? Math.max(0, 1 - (t - HOLE) / 0.25) : 0;
  const ut = sstep(DURATION - 1.6, DURATION - 0.15, t);
  return {
    warmth: 0.35,
    saturation: 0.9,
    lift: 0.02 * (1 - ut),
    vignette: 0.7,
    white: 0.85 * blixt,
    exposure: 0.4 * acc * acc - 9 * ut * ut,
    flicker: 0.6 + 1.8 * acc,
    weave: 1 + 3 * acc,
    grain: 0.6 * (1 + 0.5 * acc),
    dust: 0.45 * (1 + acc) * (1 - ut),
    halation: 0.85,
  };
}
