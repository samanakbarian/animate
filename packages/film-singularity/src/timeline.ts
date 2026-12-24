// SINGULARITY – klipplista. Stående 9:16, 24 bilder/s. Inte ett enda ord, varken titel eller skylt.
// Vägen dit, berättad med händer. Först människans, som faller genom mörkret en efter en, spelar, smider och
// räcker över. En hand tar en spak. Sedan går maskinerna själva. Skorstenen faller, händerna har inget kvar att
// göra och gatorna är tomma. En maskinhand rör sig mot samma svarta mörker. En sista hand faller. Jorden.
// Färgen är berättande: människans värld är svartvit, och färgen kommer med maskinerna. Klippen är så från början.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  hand1: 99,
  hand2: 96,
  knappta: 79,
  piano: 95,
  gjuteri: 93,
  smed: 56,
  ger: 55,
  folk: 59,
  spak: 64,
  hjul: 107,
  trissa: 71,
  snurr: 52,
  lampor: 119,
  sal: 143,
  ljus: 109,
  upp: 87,
  skorsten: 98,
  tomma: 124,
  gata: 102,
  gata2: 89,
  maskinhand: 139,
  sista: 95,
  jorden: 133,
};

interface Take {
  id: string;
  d: number;
  from?: number;
  speed?: number;
  /** [mitt x i källan, zoom, ljus, inzoomning]. Zoom under 1 visar mer; kanterna går då ut i svart. */
  cam: readonly [number, number, number, number];
  /** Övertoning från föregående bild, i sekunder. 0 = klipp. */
  fade?: number;
}

const TAKES: Take[] = [
  // Händerna
  { id: 'hand1', d: 4, cam: [0.46, 0.66, 0.6, 0.03] },
  { id: 'hand2', d: 3.9, cam: [0.55, 0.66, 0.6, 0.03] },
  { id: 'knappta', d: 3.2, cam: [0.45, 0.68, 0.5, 0.03] },
  { id: 'piano', d: 3.6, from: 6, cam: [0.33, 0.7, 0.5, 0], fade: 0.6 },
  { id: 'gjuteri', d: 3.2, cam: [0.79, 1, 1.2, 0.04], fade: 0.5 },
  { id: 'smed', d: 1.8, from: 9, speed: 0.52, cam: [0.46, 1, 1.35, 0.05] },
  { id: 'ger', d: 2, cam: [0.5, 0.7, 0.6, 0.06] },
  { id: 'folk', d: 2.2, cam: [0.5, 1, 0.95, 0.08] },
  // Spaken, och sedan går det av sig självt
  { id: 'spak', d: 2.5, cam: [0.42, 0.85, 1.1, 0.03] },
  { id: 'hjul', d: 2.8, from: 14, cam: [0.5, 1, 0.95, 0.06] },
  { id: 'trissa', d: 1.8, cam: [0.55, 1, 0.9, 0.05] },
  { id: 'snurr', d: 1.7, cam: [0.42, 1, 1, 0.08] },
  { id: 'lampor', d: 3, cam: [0.5, 1, 1.1, 0.12] },
  // Färgen kommer
  { id: 'sal', d: 4.4, cam: [0.45, 1, 1.35, 0.12], fade: 0.7 },
  { id: 'ljus', d: 2.9, from: 16, cam: [0.5, 1, 1, 0.1] },
  // Priset
  { id: 'upp', d: 2.8, from: 14, cam: [0.52, 1, 0.85, 0.05] },
  { id: 'skorsten', d: 3.3, from: 16, cam: [0.52, 1, 0.7, 0] },
  { id: 'tomma', d: 4.6, cam: [0.47, 0.68, 0.8, 0.06], fade: 0.9 },
  { id: 'gata', d: 3.6, from: 12, cam: [0.55, 1, 1, 0.06], fade: 0.9 },
  { id: 'gata2', d: 3.2, cam: [0.42, 1, 0.9, 0.05], fade: 0.9 },
  // Handen som är kvar
  { id: 'maskinhand', d: 5.4, cam: [0.44, 0.7, 0.62, 0.05], fade: 1 },
  { id: 'sista', d: 3.9, cam: [0.52, 0.66, 0.6, 0], fade: 0.5 },
  { id: 'jorden', d: 8.4, speed: 0.6, cam: [0.5, 1, 1, 0] },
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

export const SHOTS: Shot[] = CUES.map((c, i) => ({
  start: c.start,
  end: c.start + c.d,
  scene: c.id === 'jorden' ? 'jorden' : 'arkiv',
  fadeIn: c.fade ?? 0,
  fadeOut: CUES[i + 1]?.fade ?? 0,
  params: c.cam,
  clip: { dir: `frames/${c.id}`, count: COUNT[c.id], from: c.from ?? 1, speed: c.speed ?? 1 },
  look: c.id === 'maskinhand' ? { saturation: 0.6, warmth: -0.04 } : {},
}));

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

export function lookAt(t: number): Partial<Look> {
  return {
    exposure: -9 * sstep(DURATION - 1.4, DURATION - 0.1, t),
    saturation: 0.85,
    warmth: 0,
    lift: 0.001,
    vignette: 0.55,
    flicker: 0.5,
    weave: 0.4,
    grain: 0.6,
    dust: 0.12,
    halation: 0.35,
    bloom: 0.4,
    fringe: 0.2,
  };
}
