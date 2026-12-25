// 2027 – klipplista. Stående 9:16, 24 bilder/s. Inga ord.
// Året före krönet. En nöjesdag på Coney Island 1940, svartvit, där ingen vet något. Emellan ligger riktig AI, i
// färg. En cell delar sig. Vagnen klättrar. Sedan kortas varje bild tills allt stannar: en kvinna ser på oss och
// mörkret sluter sig om henne. Vad som finns bakom krönet visas aldrig, för det vet ingen.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  lampor: 112,
  kvinnor: 77,
  skratt: 57,
  blick: 156,
  svarm: 80,
  klang1: 102,
  klang2: 102,
  skrik: 76,
  fart1: 85,
  fart2: 90,
  hjul: 124,
  natt: 107,
  ratt: 92,
  ratt2: 72,
  huvud: 61,
  oga: 73,
  hand: 105,
  fangar: 120,
  kropp: 76,
  syn: 138,
  sal: 166,
  kablar: 120,
  cell1: 109,
  cell2: 74,
  cell3: 60,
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
  lampor: [0.45, 0.5, 1, 1.5],
  kvinnor: [0.55, 0.5, 1, 0.85],
  blick: [0.49, 0.5, 1, 0.9],
  cell1: [0.36, 0.5, 1, 0.8],
  cell2: [0.5, 0.5, 1, 1.3],
  cell3: [0.5, 0.5, 1, 1.3],
  svarm: [0.66, 0.5, 1, 0.9],
  klang1: [0.5, 0.5, 1, 0.75],
  klang2: [0.45, 0.5, 1, 0.65],
  skratt: [0.42, 0.5, 1, 0.8],
  skrik: [0.52, 0.5, 1, 0.85],
  fart1: [0.45, 0.5, 1, 0.85],
  fart2: [0.45, 0.5, 1, 0.85],
  hjul: [0.36, 0.5, 1, 1.2],
  natt: [0.5, 0.5, 1, 1.2],
  ratt: [0.32, 0.5, 1, 0.75],
  ratt2: [0.38, 0.5, 1, 0.75],
  huvud: [0.62, 0.5, 1, 0.65],
  oga: [0.42, 0.5, 1, 0.75],
  hand: [0.47, 0.5, 0.72, 0.8],
  fangar: [0.55, 0.5, 0.72, 0.8],
  kropp: [0.55, 0.74, 1.5, 0.6],
  syn: [0.48, 0.5, 1, 0.42],
  sal: [0.45, 0.5, 1, 0.55],
  kablar: [0.5, 0.5, 1, 0.85],
  jorden: [0.5, 0.5, 1, 1],
};

const BEFORE: Take[] = [
  // Nöjesparken på natten
  { id: 'lampor', d: 3, fade: 1.2 },
  { id: 'natt', d: 2.6, fade: 0.7 },
  { id: 'kvinnor', d: 2.8, fade: 0.5 },
  // Något delar sig, och något kör själv
  { id: 'cell1', d: 4.4, fade: 0.5 },
  { id: 'ratt', d: 2 },
  { id: 'huvud', d: 2.4 },
  { id: 'oga', d: 2.2 },
  { id: 'klang1', d: 3.2, from: 14, fade: 0.4 },
  { id: 'skratt', d: 2.2 },
  { id: 'cell2', d: 2.8, fade: 0.4 },
  { id: 'hand', d: 3.3, from: 23 },
  { id: 'kropp', d: 2.4, from: 17 },
  { id: 'klang2', d: 2.6, from: 20 },
];

/** Accelerationen: samma sorts bilder, men varje bild är en fast andel kortare än den förra. */
const RUSH: [string, number][] = [
  ['sal', 20],
  ['cell3', 1],
  ['fangar', 60],
  ['skrik', 8],
  ['syn', 40],
  ['svarm', 1],
  ['fart1', 14],
  ['oga', 40],
  ['kablar', 30],
  ['skrik', 34],
  ['cell3', 24],
  ['ratt2', 10],
  ['fart1', 46],
  ['hand', 80],
  ['svarm', 30],
  ['fart2', 50],
  ['syn', 90],
  ['skrik', 50],
  ['cell3', 44],
  ['fart2', 60],
  ['kablar', 90],
  ['svarm', 50],
  ['fart1', 60],
];
const FIRST = 2;
/** Aldrig snabbare än fem klipp i sekunden: snabbare blinkningar kan vara farliga för ljuskänsliga. */
export const SHORTEST = 0.2;
const RATIO = 0.87;

const AFTER: Take[] = [
  // Stoppet: någon ser på oss, och mörkret sluter sig
  { id: 'blick', d: 6.4 },
  { id: 'hjul', d: 4.4 },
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
export const STOP = CUES.find((c) => c.id === 'blick')!.start;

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
