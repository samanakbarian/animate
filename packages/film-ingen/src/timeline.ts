// INGEN – klipplista. Stående 9:16, 24 bilder/s. Inga ord.
// Människorna finns bara så länge man ser dem. En familj går, vinkar, och löses upp en efter en. Han försöker minnas dem,
// men varje efterbild glöms fortare än den förra. Mamman ser ut att vara
// tillbaka, men ansiktet smälter bort. Till sist är han själv borta, och rummet krymper till en prick: jorden.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  bla: 131,
  bord: 214,
  flicka: 70,
  gar: 419,
  hall: 143,
  ansikte: 131,
  ensam: 194,
  jorden: 133,
  mamma: 163,
  pojke: 158,
  soffa: 194,
  syster: 160,
};

type Cam = readonly [number, number, number, number];
interface Take {
  id: string;
  d: number;
  from?: number;
  speed?: number;
  /** Övertoning från föregående bild, i sekunder. 0 = klipp. */
  fade?: number;
  /** Visas som efterbild i mörkret i stället för som film: [mitt x, ljus, glömt, glöms per sekund]. */
  after?: Cam;
  /** Egen scen med egna parametrar, se scenes.ts. */
  scene?: string;
  params?: Cam;
}

/** Utsnitt per klipp: [mitt x, mitt y, zoom, ljus]. Zoom under 1 visar mer; kanterna går då ut i svart. */
export const CAM: Record<string, Cam> = {
  bord: [0.5, 0.5, 1, 1.5],
  flicka: [0.66, 0.5, 1, 0.85],
  bla: [0.6, 0.5, 1, 0.6],
  hall: [0.45, 0.5, 0.8, 0.95],
  gar: [0.52, 0.5, 0.8, 0.95],
  pojke: [0.52, 0.5, 1, 1.15],
  soffa: [0.48, 0.5, 1, 0.95],
  syster: [0.52, 0.5, 1, 1.1],
  ansikte: [0.44, 0.5, 1, 0.8],
  jorden: [0.5, 0.5, 1, 1],
};

const TAKES: Take[] = [
  // De finns
  { id: 'bord', d: 4.6, fade: 1.2 },
  { id: 'flicka', d: 2.8, fade: 0.6 },
  { id: 'bla', d: 3.6, fade: 0.6 },
  { id: 'hall', d: 2.8, from: 40, fade: 0.8 },
  // De går, en helt vanlig dag, och vinkar
  { id: 'gar', d: 8.2, from: 130, speed: 1.35, fade: 0.5 },
  // De slutar finnas. Rummen står kvar.
  { id: 'pojke', d: 5.2, from: 30, fade: 0.8 },
  { id: 'soffa', d: 5.2, from: 58, fade: 0.8 },
  { id: 'syster', d: 5.2, from: 32, fade: 0.8 },
  // Efterbilderna: han försöker minnas dem. Varje försök är kortare och suddigare.
  { id: 'mamma', d: 5.6, fade: 1, after: [0.56, 1, 0, 0.08] },
  { id: 'pojke', d: 3.6, fade: 0.8, after: [0.52, 1.3, 0.04, 0.17] },
  { id: 'mamma', d: 4, from: 65, fade: 0.8, after: [0.56, 1, 0.26, 0.14] },
  { id: 'bord', d: 4, from: 20, fade: 0.9, after: [0.5, 2.1, 0.02, 0.24] },
  // Är hon tillbaka? Nej.
  { id: 'mamma', d: 4.8, speed: 0.5, scene: 'ansiktslos', params: [0.56, 0.25, 0.6, 0.58] },
  { id: 'pojke', d: 3.8, speed: 0.5, scene: 'ansiktslos', params: [0.52, 0.125, 0.52, 0.67] },
  // Ingen ser honom, så han slutar också finnas
  { id: 'ansikte', d: 2.4, from: 24 },
  { id: 'ansikte', d: 3.2, from: 48, fade: 0.8, after: [0.44, 1.15, 0.05, 0.2] },
  { id: 'ensam', d: 6.6, fade: 0.8, scene: 'krymp', params: [0.62, 0, 0, 1.2] },
  { id: 'jorden', d: 8.6, speed: 0.6, fade: 0.6 },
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
/** När mamman ser ut att vara tillbaka, med ett klipp ur mörkret. */
export const BACK = CUES.find((c) => c.scene === 'ansiktslos')!.start;
export const DURATION = LAST.start + LAST.d;

export const SHOTS: Shot[] = CUES.map((c, i) => ({
  start: c.start,
  end: c.start + c.d,
  scene: c.scene ?? (c.after ? 'efterbild' : c.id === 'jorden' ? 'jorden' : 'arkiv'),
  fadeIn: c.fade ?? 0,
  fadeOut: CUES[i + 1]?.fade ?? 0,
  params: c.params ?? c.after ?? CAM[c.id],
  clip: { dir: `frames/${c.id}`, count: COUNT[c.id], from: c.from ?? 1, speed: c.speed ?? 1 },
}));

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

export function lookAt(t: number): Partial<Look> {
  return {
    exposure: -9 * sstep(DURATION - 2, DURATION - 0.2, t),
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
