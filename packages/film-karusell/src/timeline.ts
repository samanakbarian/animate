// KARUSELLEN – klipplista. Stående 9:16, 24 bilder/s, svartvitt.
// Musikfilm till grundarens egen låt ”Tio för de stora (kapitalets karusell)”, en mörkare version av
// en film från 2025. Alla tider nedan är sekunder IN I LÅTEN, så att klippen kan läsas mot musiken;
// filmen börjar START sekunder in i den (0 i helversionen). 144 slag/min, nästan varje klipp ligger på ett slag.
//
// De stora: den leende döde mannen i kostym och hans danssällskap. De små: folkmassan i kön.
// Hon står utanför, går in, ser sig själv dansa och jagas i kapp. Sist snurrar jorden: samma karusell.
// Källor i arkiv/klipp.json. Låten ligger inte i repot.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

/** VITE_KORT=1 ger kortversionen (börjar strax före första slaget), annars hela låten. */
export const KORT = import.meta.env.VITE_KORT === '1';
/** Heltal bildrutor mellan versionernas starter, så att bildrutorna i mitten sammanfaller. */
export const START = KORT ? 11.7 : 11.7 - 280 / 24;
export const END = KORT ? 85.7 : START + 2234 / 24;

export const COUNT: Record<string, number> = {
  vag: 106,
  hjul: 62,
  grind: 144,
  hus: 120,
  spar: 336,
  dorr: 192,
  staket: 96,
  bal: 168,
  sal: 192,
  valv: 120,
  man1: 111,
  man2: 72,
  hon: 144,
  vit: 228,
  ogon: 106,
  grupp: 312,
  bojd: 72,
  skrack: 43,
  jakt1: 111,
  ansikte: 34,
  par: 43,
  jakt2: 228,
  dans2: 115,
  pir: 144,
  hastar: 192,
  clown: 62,
  clown2: 82,
  docka: 96,
  docka2: 48,
  folk: 101,
  folk2: 120,
  pojke: 48,
  ljus: 86,
  snurr: 180,
  ring: 82,
  gunga: 192,
  sedlar: 192,
  brand: 192,
  hast: 216,
  tak: 192,
  jorden: 133,
};

/** [tid i låten, klipp, första bildruta, utsnitt, ljusstyrka, vridning, panorering, fart] */
type Row = [number, string, number, number?, number?, number?, number?, number?];

// prettier-ignore
const alla: Row[] = [
  // Vägen dit (bara helversionen; kortversionen börjar i dörren).
  [0, 'vag', 1, 1.03, 1.5, 0, 0],
  [3.55, 'hjul', 7, 1.03, 0.75, 0, -0.1, 0.75],
  [5.2, 'grind', 14, 1.03, 1.6, 0, 0.1],
  [8.16, 'hus', 40, 1.03, 1.2, 0, 0.5],
  [10.04, 'dorr', 70, 1.03, 1.2, 0, 0.35],
  [13.41, 'clown', 24, 1.03, 1.0, 0.1, -0.75],
  [13.83, 'hastar', 16, 1.06, 0.9, 0.03, 0.0],
  [15.10, 'staket', 1, 1.03, 0.8, 0, 0.1],
  // Goda råd är dyra
  [16.35, 'ljus', 40, 1.03, 0.8, 0.2, 0.0],
  [16.56, 'docka', 40, 1.03, 1.0, 0, 0.0],
  [16.76, 'sedlar', 26, 1.03, 1.5, 0, -0.4],
  [17.84, 'man1', 48, 1.11, 2.6, 0, 0.05],
  [18.72, 'folk', 1, 1.03, 0.8, 0, 0.0],
  [19.28, 'hastar', 50, 1.19, 0.9, 0.1, -0.3],
  [19.71, 'snurr', 64, 1.03, 1.0, 0.4, 0.0],
  [20.13, 'vit', 100, 1.03, 1.9, -0.04, -0.4],
  [21.38, 'man2', 18, 1.11, 2.8, 0.05, 0.05],
  [22.14, 'pojke', 1, 1.06, 0.7, 0, 0.0],
  [22.63, 'clown2', 30, 1.06, 0.9, -0.1, 0.0],
  [23.06, 'hast', 96, 1.03, 1.1, 0, -0.2],
  [24.34, 'ogon', 30, 1.03, 1.9, 0, 0.1],
  [25.15, 'tak', 1, 1.03, 0.9, 0.3, 0.0],
  [26.00, 'docka2', 1, 1.06, 0.9, 0.1, -0.35],
  [26.42, 'clown', 34, 1.15, 1.0, -0.15, -0.75],
  [26.84, 'brand', 36, 1.03, 1.3, 0, -0.6],
  [27.96, 'bojd', 16, 1.06, 2.0, 0, 0.0],
  [28.84, 'folk2', 76, 1.03, 0.8, 0, 0.0],
  [29.57, 'hastar', 114, 1.08, 0.9, 0, 0.0],
  [29.78, 'ljus', 50, 1.08, 0.8, 0.3, 0.0],
  [29.99, 'docka', 60, 1.08, 1.0, 0, 0.2],
  [30.20, 'snurr', 64, 1.03, 1.0, 0.35, 0],
  [31.34, 'grupp', 174, 1.03, 1.9, 0, 0.0],
  [32.22, 'folk', 40, 1.31, 0.8, 0, 0.5],
  [32.70, 'clown2', 50, 1.14, 0.9, 0.1, 0.0],
  [33.13, 'hast', 126, 1.08, 1.1, 0, 0.0],
  [33.55, 'hon', 40, 1.03, 1.7, 0.05, -0.35],
  [34.68, 'man1', 72, 1.25, 2.4, 0, 0.05],
  [35.58, 'pojke', 20, 1.25, 0.7, 0, 0.0],
  [36.06, 'tak', 60, 1.03, 0.9, -0.4, 0.0],
  [36.49, 'hast', 150, 1.03, 1.1, 0.03, -0.2],
  [37.80, 'ogon', 70, 1.08, 1.9, 0, 0.1],
  [38.58, 'ring', 40, 1.03, 1.1, 0.25, 0.0],
  // Stilla: musiken håller andan.
  [40.10, 'valv', 76, 1.03, 0.8, 0, 0.6],
  [41.75, 'sal', 100, 1.03, 1.1, 0, 0.0],
  [43.32, 'grupp', 32, 1.06, 2.0, 0, -0.05],
  [44.42, 'pir', 14, 1.03, 1.5, 0, 0],
  [46.97, 'grupp', 102, 1.03, 1.9, 0, -0.1],
  [48.10, 'folk', 10, 1.03, 0.6, 0, 0.0],
  [49.49, 'clown', 30, 1.08, 1.0, 0.1, -0.75],
  [49.92, 'hastar', 20, 1.11, 0.9, 0.05, 0.2],
  [51.18, 'ogon', 60, 1.17, 1.9, 0, 0.0],
  [52.10, 'skrack', 15, 1.06, 2.2, 0, 0.0],
  // Jakten börjar, bilden vrider sig mer och mer.
  [53.30, 'bal', 1, 1.19, 2.2, 0.05, 0.1],
  [53.68, 'jakt1', 15, 1.03, 0.8, 0.03, 0.0],
  [54.84, 'man2', 30, 1.19, 2.8, -0.06, 0.05],
  [55.70, 'folk2', 80, 1.25, 0.8, 0, 0.3],
  [56.42, 'docka', 42, 1.14, 1.0, 0.2, 0.0],
  [56.63, 'clown2', 36, 1.19, 0.9, -0.2, 0.0],
  [56.84, 'docka2', 12, 1.14, 0.9, 0.2, -0.35],
  [57.05, 'brand', 90, 1.06, 1.3, 0, -0.6],
  [58.02, 'bojd', 30, 1.25, 2.0, -0.08, 0.1],
  [59.08, 'pojke', 8, 1.14, 0.7, 0, 0.0],
  [59.56, 'gunga', 60, 1.03, 0.7, 0.4, 0.0],
  [59.99, 'snurr', 70, 1.08, 1.0, -0.6, 0.0],
  [60.41, 'dans2', 28, 1.03, 1.8, 0.1, 0],
  [61.48, 'grupp', 184, 1.14, 2.0, 0.05, 0.0],
  [62.34, 'folk', 60, 1.03, 0.8, 0.05, 0.0],
  [62.91, 'hast', 100, 1.08, 1.1, 0.12, -0.2],
  [64.56, 'ogon', 34, 1.12, 2.0, 0.05, 0.1],
  [65.43, 'clown', 20, 1.08, 1.0, 0.3, -0.75],
  [65.86, 'jakt2', 64, 1.03, 1.3, -0.05, 0.0],
  [66.28, 'docka', 50, 1.08, 1.0, 0.4, 0.0],
  // Runt, runt, runt
  [66.70, 'snurr', 66, 1.06, 1.1, 1.4, 0],
  [67.12, 'tak', 20, 1.06, 0.9, -1.8, 0.0],
  [67.52, 'ring', 60, 1.06, 1.3, 2.4, 0],
  // Hålet i låten: svart.
  [67.94, '',         1],
  [68.78, 'jakt2', 72, 1.14, 1.4, 0, 0.2],
  [69.20, 'ansikte', 15, 1.08, 1.2, 0, 0.3],
  [69.62, 'par', 30, 1.03, 2.0, 0, -0.7],
  [70.06, 'jakt1', 22, 1.19, 0.8, 0.1, 0.2],
  [70.38, 'jakt2', 112, 1.06, 0.8, 0.03, 0.0],
  // Hon är redan där: hon dansar.
  [72.98, 'ogon', 40, 1.25, 1.9, 0, 0.0],
  [73.41, 'hon', 48, 1.15, 1.9, 0, -0.35],
  [73.84, 'dans2', 26, 1.03, 2.0, -0.08, 0],
  [75.92, 'clown2', 44, 1.08, 0.9, 0.2, 0.0],
  [76.33, 'jakt2', 186, 1.08, 0.8, -0.1, 0.0],
  [76.76, 'docka2', 8, 1.08, 0.9, 0.2, -0.35],
  [77.18, 'man1', 62, 1.11, 2.6, 0.04, 0.05],
  [78.86, 'snurr', 62, 1.06, 1.1, 0.7, 0],
];

/** Efter kraschen vid 80,6 s. Helversionen: tom sal, fotspår som tar slut, och sist jorden. */
const slut: Row[] = KORT
  ? [[80.6, 'jorden', 1, 1.15, 1.0, 0, 0, 0.85]]
  : [
      [80.6, 'sal', 104, 1.03, 1.1, 0, 0],
      [82.3, 'spar', 105, 1.03, 1.3, 0, -0.2, 2],
      [86.9, 'jorden', 1, 1.15, 1.0, 0, 0, 0.85],
    ];

const rows: Row[] = [
  ...(KORT ? [[START, 'dorr', 110, 1.03, 1.2, 0, 0.35] as Row] : []),
  ...alla.filter(([at]) => !KORT || at > START),
  ...slut,
];

export const DURATION = END - START;

export const SHOTS: Shot[] = rows.map(([at, clip, from, zoom = 1.1, gain = 1, turn = 0, pan = 0, speed = 1], i) => ({
  start: i ? at - START : 0,
  end: (rows[i + 1]?.[0] ?? END) - START,
  scene: clip ? 'arkiv' : 'svart',
  params: [zoom, gain, turn, pan] as const,
  clip: clip ? { dir: `frames/${clip}`, count: COUNT[clip], from, speed } : undefined,
}));

/**
 * Skyltar, också i låttid. stora: ett litet ord och ett som fyller bilden. sma: pyttelitet.
 * hoppa: HOPPA, som vid s får ett S och blir HOPPAS. runt: ordet snurrar. ord: ett ord i taget.
 */
export type Card =
  | { kind: 'titel'; at: number; to: number }
  | { kind: 'ord'; at: number; to: number; words: [number, string][] }
  | { kind: 'stora'; at: number; to: number; big: number }
  | { kind: 'sma'; at: number; to: number }
  | { kind: 'hoppa'; at: number; to: number; sub: number; s: number }
  | { kind: 'runt'; at: number; to: number }
  | { kind: 'hoppas'; at: number; to: number };

const dyra = (...t: number[]): [number, string][] => ['NU ÄR', 'GODA', 'RÅD', 'DYRA'].map((w, i) => [t[i], w] as [number, string]);

const kortlista: Card[] = [
  // Helversionen: framför pariserhjulet. Kortversionen: på första slaget.
  KORT ? { kind: 'titel', at: 13.41, to: 15.1 } : { kind: 'titel', at: 3.55, to: 5.2 },
  { kind: 'ord', at: 15.76, to: 17.84, words: dyra(15.76, 16.64, 17.06, 17.4) },
  { kind: 'stora', at: 17.84, to: 18.72, big: 18.3 },
  { kind: 'sma', at: 18.72, to: 19.28 },
  { kind: 'stora', at: 21.38, to: 22.14, big: 21.68 },
  { kind: 'sma', at: 22.14, to: 22.63 },
  { kind: 'hoppa', at: 23.06, to: 25.15, sub: 23.32, s: 24.34 },
  { kind: 'stora', at: 27.96, to: 28.84, big: 28.38 },
  { kind: 'sma', at: 28.84, to: 29.57 },
  { kind: 'stora', at: 34.68, to: 35.58, big: 35.1 },
  { kind: 'sma', at: 35.58, to: 36.06 },
  { kind: 'hoppa', at: 36.49, to: 38.58, sub: 36.74, s: 37.8 },
  { kind: 'stora', at: 43.32, to: 44.42, big: 43.9 },
  { kind: 'sma', at: 44.42, to: 46.4 },
  { kind: 'hoppa', at: 49.74, to: 52.1, sub: 50.18, s: 51.18 },
  { kind: 'ord', at: 56.42, to: 58.02, words: dyra(56.42, 57.05, 57.36, 57.6) },
  { kind: 'stora', at: 58.02, to: 59.08, big: 58.54 },
  { kind: 'sma', at: 59.08, to: 59.56 },
  { kind: 'hoppa', at: 63.18, to: 65.43, sub: 63.62, s: 64.56 },
  { kind: 'runt', at: 66.7, to: 67.94 },
  { kind: 'hoppas', at: KORT ? 82 : 88.4, to: END },
];
export const CARDS = kortlista.filter((c) => c.at >= START);

const sstep = (a: number, b: number, t: number) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** Nött svartvit kopia som blir mer pressad ju längre karusellen går. t är filmtid. */
export function lookAt(t: number): Partial<Look> {
  const st = t + START;
  const press = sstep(50, 68, st) * (1 - sstep(80, 81, st));
  const ut = sstep(END - 1.6, END - 0.2, st);
  const upp = KORT ? 0 : 1 - sstep(0, 1.4, st);
  return {
    exposure: 0.15 - 9 * ut * ut - 6 * upp * upp,
    warmth: 0.05,
    saturation: 0.35,
    lift: 0.008 * (1 - ut),
    vignette: 0.9,
    flicker: 1.6 + press,
    weave: 3 + 3 * press,
    grain: 1.5 + 0.3 * press,
    dust: (1.2 + 0.5 * press) * (1 - ut),
    halation: 0.55,
    bloom: 0.3,
    fringe: 0.8,
    textAfter: 0,
  };
}
