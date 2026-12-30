// INGEN – klipplista. Stående 9:16, 24 bilder/s. Inga ord.
// Människorna finns bara så länge man ser dem. Först en familj i färg. Sedan går de ut genom dörren, och en efter en
// löses de upp medan rummen står kvar. Sist är ingenting kvar, bara jorden. Där vänder filmen: i en enda sekund är alla
// tillbaka runt bordet, för de fanns där hela tiden.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  ansikte: 131,
  bla: 131,
  bord: 214,
  dorr: 275,
  flicka: 70,
  flod: 109,
  fonster: 123,
  gar: 419,
  hall: 143,
  jorden: 133,
  pojke: 158,
  sal: 130,
  slatt: 226,
  soffa: 194,
  stol: 157,
  syster: 160,
  tomhall: 104,
  torg: 215,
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
  bord: [0.5, 0.5, 1, 1.5],
  flicka: [0.66, 0.5, 1, 0.85],
  bla: [0.6, 0.5, 1, 0.6],
  hall: [0.45, 0.5, 0.8, 0.95],
  gar: [0.52, 0.5, 0.8, 0.95],
  stol: [0.52, 0.5, 1, 0.8],
  pojke: [0.52, 0.5, 1, 1.15],
  ansikte: [0.44, 0.5, 1, 0.8],
  soffa: [0.48, 0.5, 1, 0.95],
  syster: [0.52, 0.5, 1, 1.1],
  tomhall: [0.55, 0.5, 1, 0.8],
  dorr: [0.5, 0.5, 1, 0.9],
  sal: [0.45, 0.5, 0.8, 1],
  torg: [0.52, 0.5, 0.8, 1.9],
  flod: [0.5, 0.5, 1, 0.55],
  slatt: [0.45, 0.5, 0.8, 2.6],
  fonster: [0.38, 0.5, 1, 1.6],
  jorden: [0.5, 0.5, 1, 1],
};

const TAKES: Take[] = [
  // De finns
  { id: 'bord', d: 5, fade: 1.5 },
  { id: 'flicka', d: 2.8, fade: 0.6 },
  { id: 'bla', d: 4, fade: 0.6 },
  { id: 'hall', d: 3.4, from: 40, fade: 0.9 },
  // De går, en helt vanlig dag
  { id: 'gar', d: 8, from: 120, speed: 1.4, fade: 0.5 },
  { id: 'stol', d: 3.2, from: 75, fade: 0.5 },
  // De slutar finnas. Rummen står kvar.
  { id: 'pojke', d: 5.2, from: 30, fade: 0.8 },
  { id: 'soffa', d: 5.2, from: 58, fade: 0.8 },
  { id: 'ansikte', d: 3.4, from: 30, fade: 0.5 },
  { id: 'syster', d: 5, from: 34, fade: 0.8 },
  { id: 'tomhall', d: 3.8, from: 57, speed: 0.5, fade: 0.8 },
  // Tomheten
  { id: 'dorr', d: 6.4, from: 110, fade: 0.8 },
  { id: 'sal', d: 3.2, fade: 0.5 },
  { id: 'torg', d: 7.4, from: 32, fade: 0.8 },
  { id: 'flod', d: 4.4, fade: 0.9 },
  { id: 'slatt', d: 5, from: 90, fade: 1 },
  { id: 'fonster', d: 3.4, from: 40, fade: 1 },
  { id: 'jorden', d: 9.4, speed: 0.55 },
  // De fanns där hela tiden
  { id: 'bord', d: 1.2, from: 20 },
];

export interface Cue extends Take {
  start: number;
}
export const CUES: Cue[] = [];
for (const x of TAKES) {
  const before = CUES.at(-1);
  CUES.push({ ...x, start: before ? before.start + before.d - (x.fade ?? 0) : 0 });
}
const LAST = CUES.at(-1)!;
/** När alla är tillbaka. Den andra versionen av filmen slutar precis här, i svart. */
export const RETURN = LAST.start;
/** När de försvinner igen, med ett klipp. */
export const GONE = RETURN + 1.1;
export const DURATION = LAST.start + LAST.d + 0.8;

export const SHOTS: Shot[] = CUES.map((c, i) => ({
  start: c.start,
  end: c === LAST ? DURATION : c.start + c.d,
  scene: c.id === 'jorden' ? 'jorden' : 'arkiv',
  fadeIn: c.fade ?? 0,
  fadeOut: CUES[i + 1]?.fade ?? 0,
  params: CAM[c.id],
  clip: { dir: `frames/${c.id}`, count: COUNT[c.id], from: c.from ?? 1, speed: c.speed ?? 1 },
}));

export function lookAt(t: number): Partial<Look> {
  return {
    exposure: t >= GONE ? -12 : 0,
    saturation: 0.95,
    warmth: 0.02,
    lift: 0.001,
    vignette: 0.55,
    flicker: 0.25,
    weave: 0.3,
    grain: 0.5,
    dust: 0.04,
    halation: 0.3,
    bloom: 0.35,
    fringe: 0.15,
  };
}
