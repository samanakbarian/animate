// 2027 – klipplista. Stående 9:16, 24 bilder/s. Inga ord.
// Året före krönet. En nöjesdag på Coney Island 1940, svartvit, där ingen vet något. Emellan ligger riktig AI, i
// färg. Ett ägg delar sig: två, fyra, åtta. Vagnen klättrar. Sedan kortas varje bild tills allt stannar i ett
// datorgjort ansikte som åldras. Vad som finns bakom krönet visas aldrig, för det vet ingen.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  strand: 90,
  par: 88,
  leende: 79,
  klang1: 102,
  klang2: 102,
  skratt: 88,
  skrik: 76,
  fart1: 85,
  fart2: 90,
  hjul: 124,
  natt: 107,
  agg1: 101,
  agg2: 67,
  agg3: 58,
  agg4: 52,
  agg5: 58,
  ratt: 92,
  ratt2: 72,
  huvud: 61,
  oga: 73,
  hand: 105,
  fangar: 120,
  gripa: 61,
  ansikte: 223,
  kropp: 76,
  syn: 138,
  orm: 179,
  sal: 166,
  kablar: 120,
  jorden: 133,
};

type Cam = readonly [number, number, number, number];
interface Take {
  id: string;
  d: number;
  from?: number;
  speed?: number;
  /** Övertoning från föregående bild, i sekunder. 0 = klipp. */
  fade?: number;
}

/** Utsnitt per klipp: [mitt x, mitt y, zoom, ljus]. Zoom under 1 visar mer; kanterna går då ut i svart. */
export const CAM: Record<string, Cam> = {
  strand: [0.5, 0.5, 1, 0.75],
  par: [0.42, 0.45, 1, 0.85],
  leende: [0.62, 0.42, 1.25, 0.95],
  klang1: [0.5, 0.5, 1, 0.75],
  klang2: [0.45, 0.5, 1, 0.65],
  skratt: [0.42, 0.5, 1, 0.8],
  skrik: [0.52, 0.5, 1, 0.85],
  fart1: [0.45, 0.5, 1, 0.85],
  fart2: [0.45, 0.5, 1, 0.85],
  hjul: [0.36, 0.5, 1, 1.2],
  natt: [0.5, 0.5, 1, 1.2],
  agg1: [0.47, 0.5, 1.3, 0.7],
  agg2: [0.47, 0.5, 1.3, 0.7],
  agg3: [0.47, 0.5, 1.3, 0.7],
  agg4: [0.47, 0.5, 1.3, 0.7],
  agg5: [0.47, 0.5, 1.3, 0.7],
  ratt: [0.32, 0.5, 1, 0.75],
  ratt2: [0.38, 0.5, 1, 0.75],
  huvud: [0.62, 0.5, 1, 0.65],
  oga: [0.42, 0.5, 1, 0.75],
  hand: [0.47, 0.5, 0.72, 0.8],
  fangar: [0.55, 0.5, 0.72, 0.8],
  gripa: [0.45, 0.5, 1, 0.65],
  ansikte: [0.5, 0.57, 1.12, 0.7],
  kropp: [0.55, 0.74, 1.5, 0.6],
  syn: [0.48, 0.5, 1, 0.42],
  orm: [0.62, 0.5, 1, 0.8],
  sal: [0.45, 0.5, 1, 0.55],
  kablar: [0.5, 0.5, 1, 0.85],
  jorden: [0.5, 0.5, 1, 1],
};

const BEFORE: Take[] = [
  { id: 'strand', d: 3.2, from: 14 },
  { id: 'par', d: 2.9, from: 16 },
  { id: 'leende', d: 2.5, from: 17 },
  // Något delar sig, och något kör själv
  { id: 'agg1', d: 4, fade: 0.6 },
  { id: 'ratt', d: 2 },
  { id: 'huvud', d: 2.4 },
  { id: 'oga', d: 2.2 },
  { id: 'klang1', d: 3.2, from: 14, fade: 0.4 },
  { id: 'skratt', d: 2.2, from: 34 },
  { id: 'agg2', d: 2.7 },
  { id: 'hand', d: 3.3, from: 23 },
  { id: 'orm', d: 3, from: 36, fade: 0.5 },
  { id: 'klang2', d: 2.6, from: 20 },
];

/** Accelerationen: samma sorts bilder, men varje bild är en fast andel kortare än den förra. */
const RUSH: [string, number][] = [
  ['sal', 20],
  ['agg3', 14],
  ['fangar', 60],
  ['skrik', 8],
  ['syn', 40],
  ['agg4', 1],
  ['fart1', 14],
  ['kropp', 20],
  ['kablar', 30],
  ['skrik', 34],
  ['agg4', 24],
  ['ratt2', 10],
  ['fart1', 46],
  ['hand', 80],
  ['agg4', 38],
  ['fart2', 50],
  ['syn', 90],
  ['skrik', 50],
  ['agg5', 1],
  ['fart2', 60],
  ['kablar', 90],
  ['agg5', 16],
  ['fart1', 60],
];
const FIRST = 2;
/** Aldrig snabbare än fem klipp i sekunden: snabbare blinkningar kan vara farliga för ljuskänsliga. */
export const SHORTEST = 0.2;
const RATIO = 0.87;

const AFTER: Take[] = [
  // Stoppet
  { id: 'ansikte', d: 9 },
  { id: 'hjul', d: 4.6, fade: 1 },
  { id: 'jorden', d: 8.4, speed: 0.6 },
];

const TAKES: Take[] = [
  ...BEFORE,
  ...RUSH.map(([id, from], i) => ({ id, from, d: Math.max(SHORTEST, Math.round(FIRST * RATIO ** i * 24) / 24) })),
  ...AFTER,
];

export interface Cue extends Take {
  start: number;
}
export const CUES: Cue[] = [];
for (const x of TAKES) {
  const before = CUES.at(-1);
  CUES.push({ ...x, start: before ? before.start + before.d - (x.fade ?? 0) : 0 });
}
export const DURATION = CUES.at(-1)!.start + CUES.at(-1)!.d;
/** När det rusar som värst och tvärstannar. Musikens tystnad ska ligga här. */
export const STOP = CUES.find((c) => c.id === 'ansikte')!.start;

export const SHOTS: Shot[] = CUES.map((c, i) => ({
  start: c.start,
  end: c.start + c.d,
  scene: c.id === 'jorden' ? 'jorden' : 'arkiv',
  fadeIn: c.fade ?? 0,
  fadeOut: CUES[i + 1]?.fade ?? 0,
  params: CAM[c.id],
  clip: { dir: `frames/${c.id}`, count: COUNT[c.id], from: c.from ?? 1, speed: c.speed ?? 1 },
}));

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

export function lookAt(t: number): Partial<Look> {
  return {
    exposure: -9 * sstep(DURATION - 1.4, DURATION - 0.1, t),
    saturation: 0.72,
    warmth: 0,
    lift: 0.001,
    vignette: 0.55,
    flicker: 0.3,
    weave: 0.3,
    grain: 0.5,
    dust: 0.04,
    halation: 0.3,
    bloom: 0.35,
    fringe: 0.15,
  };
}
