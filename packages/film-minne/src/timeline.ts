// TRAINING DATA – klipplista och text. Stående 9:16, 24 bilder/s, engelsk text.
// Ett fotoalbum. Någon skriver under bilderna med vit penna, lugnt och ömt. Mamman är en ny kvinna varje gång.
// Ingen kommenterar det. Klippen är riktiga amatörfilmer (public domain). Sista bilden är jorden.
// Texten beskriver bara bilderna, som i ett album. Den förklarar aldrig handlingen. Ingen musik i filen.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  rod: 187,
  sjo: 215,
  monster: 192,
  dorr: 194,
  vag: 251,
  strand: 232,
  flod: 215,
  jorden: 133,
};

interface Page {
  id: string;
  /** Längd i sekunder, övertoningarna inräknade. */
  d: number;
  from?: number;
  speed?: number;
  /** [mitt x, mitt y, zoom, ljus] */
  cam?: readonly [number, number, number, number];
  saturation?: number;
  warmth?: number;
  /** Bildtexten och när den börjar skrivas. */
  text?: string;
  at?: number;
}

/** Bilderna tonas över varandra så här länge. */
export const FADE = 1.3;

const PAGES: Page[] = [
  { id: 'sida', d: 4.6, text: 'Training data', at: 0.7 },
  { id: 'rod', d: 7.7, cam: [0.5, 0.5, 1, 1.1], text: 'My mother.', at: 2.4 },
  { id: 'sjo', d: 8.4, cam: [0.62, 0.5, 1, 1.7], text: 'Our house by the lake.', at: 1.9 },
  { id: 'monster', d: 7.6, from: 9, cam: [0.57, 0.5, 1, 1], text: 'My mother.', at: 2.2 },
  { id: 'dorr', d: 8, cam: [0.43, 0.5, 1, 1.35], text: 'My mother, the year we moved.', at: 2 },
  { id: 'vag', d: 10.2, cam: [0.56, 0.5, 1, 0.85], saturation: 0.32, warmth: -0.05 },
  { id: 'strand', d: 9.4, cam: [0.42, 0.5, 1, 0.8], saturation: 0.4 },
  { id: 'flod', d: 7.6, from: 20, cam: [0.5, 0.5, 1, 0.75], saturation: 0.45, text: 'They showed me every film they had.', at: 1.2 },
  { id: 'jorden', d: 10.4, speed: 0.52, cam: [0.37, 0.45, 1.05, 1], text: 'My mother.', at: 3.6 },
];

export interface Cue extends Page {
  start: number;
}
export const CUES: Cue[] = [];
for (const p of PAGES) {
  const before = CUES.at(-1);
  CUES.push({ ...p, start: before ? before.start + before.d - FADE : 0 });
}
export const DURATION = CUES.at(-1)!.start + CUES.at(-1)!.d;

export const SHOTS: Shot[] = CUES.map((c, i) => ({
  start: c.start,
  end: c.start + c.d,
  scene: c.id === 'sida' ? 'sida' : 'album',
  fadeIn: i ? FADE : 1.2,
  fadeOut: i < CUES.length - 1 ? FADE : 0,
  params: c.cam,
  clip: c.id === 'sida' ? undefined : { dir: `frames/${c.id}`, count: COUNT[c.id], from: c.from ?? 1, speed: c.speed ?? 1 },
  look: { saturation: c.saturation ?? 0.72, warmth: c.warmth ?? 0 },
}));

/** Fotots plats på sidan: bredd och höjd som andel av bilden, och mitten uppifrån. */
export const PHOTO = { w: 0.9, h: 0.633, y: 0.385 };

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Ljuset i rummet sjunker så sakta att det knappt märks. */
export function lookAt(t: number): Partial<Look> {
  return {
    exposure: 0.05 - 0.22 * sstep(8, 52, t) - 9 * sstep(DURATION - 1.6, DURATION - 0.1, t),
    lift: 0.003,
    vignette: 0.3,
    flicker: 0.35,
    weave: 0.25,
    grain: 0.5,
    dust: 0.12,
    halation: 0.2,
    bloom: 0.3,
    fringe: 0.2,
    textAfter: 0,
  };
}
