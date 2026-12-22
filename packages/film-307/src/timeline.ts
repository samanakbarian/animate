// 3:07 AM – klipplista och samtal. Stående 9:16, 24 bilder/s, engelsk text.
// En natt som aldrig tar slut: klockan är alltid 3:07 men åren går, och för varje år lämnar hon över
// lite mer. Hon skriver som en människa, tvekar och suddar. AI:n är väckarklockan: den svarar i
// samma röda sken, direkt och utan att skriva. Den har läst även det hon suddade.
// Sist somnar hon. Klockan blir 7:00, och någon skriver ”good morning everyone” i rött.
// Ingen musik i filen. Klippen är fri stockfilm, källor i arkiv/klipp.json.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

/** Ett steg i det hon skriver: vänta, skriv något, eller sudda ett antal tecken. */
export interface Key {
  wait: number;
  type?: string;
  del?: number;
}

export interface Line {
  /** Sekunder från scenens början. */
  at: number;
  /** Färdig text som dyker upp på en gång … */
  text?: string;
  /** … eller tangenttryckningar. */
  keys?: Key[];
}

/** Ett klipp: bildmapp, första bildruta, längd och kamera. */
interface Cut {
  d: number;
  scene: 'natt' | 'svart' | 'jorden';
  dir?: string;
  count?: number;
  from?: number;
  speed?: number;
  /** [utsnitt, ljusstyrka, oskärpa, frö] – se scenes.ts. */
  p: readonly [number, number, number, number];
}

interface Beat {
  year: string;
  clock: string;
  /** Klockans läge (andel av bilden, mitt i siffrorna) och storlek (andel av bredden). */
  led: readonly [number, number, number];
  cuts: Cut[];
  her?: Line;
  /** Hennes rad i klockans röda färg: det är inte hon som skriver. */
  possessed?: boolean;
  ai?: Line[];
  /** Vad scenen visar. */
  bild: string;
}

const COUNT: Record<string, number> = {
  laptop: 144,
  mobil: 144,
  fonster: 94,
  svara: 106,
  ensam: 144,
  vaken: 144,
  sover: 168,
  handen: 82,
  nacken: 108,
  orolig: 120,
  stirrar: 111,
  stad: 96,
  jorden: 133,
};

const cut = (d: number, dir: string, from: number, p: Cut['p'], speed = 1): Cut => ({
  d,
  scene: 'natt',
  dir,
  count: COUNT[dir],
  from,
  speed,
  p,
});
const dark = (d: number): Cut => ({ d, scene: 'svart', p: [1, 1, 0, 0] });

const beats: Beat[] = [
  {
    year: '2023',
    clock: '3:07',
    led: [0.27, 0.15, 0.34],
    cuts: [
      cut(2.3, 'laptop', 1, [1.12, 0.62, 0, 1]),
      cut(0.9, 'stirrar', 40, [1.5, 0.62, 0.1, 2]),
      cut(2.4, 'laptop', 84, [1.35, 0.62, 0, 3]),
    ],
    her: { at: 0.3, keys: [{ wait: 0, type: 'write this email for me' }] },
    ai: [{ at: 3.2, text: 'of course! here’s a draft.' }],
    bild: 'Hon i sängen framför datorn',
  },
  {
    year: '2024',
    clock: '3:07',
    led: [0.71, 0.13, 0.3],
    cuts: [
      cut(2.6, 'mobil', 1, [1.12, 1.15, 0.05, 4]),
      cut(1.9, 'handen', 4, [1.15, 1.5, 0, 5]),
      cut(2.8, 'mobil', 76, [1.45, 1.15, 0, 6]),
    ],
    her: {
      at: 0.4,
      keys: [
        { wait: 0, type: 'i miss her' },
        { wait: 0.8, del: 10 },
        { wait: 0.45, type: 'what should i say to her' },
      ],
    },
    ai: [{ at: 5.3, text: 'say you miss her.' }],
    bild: 'Ansiktet i mobilens sken, händerna för ansiktet',
  },
  {
    year: '2025',
    clock: '3:07',
    led: [0.3, 0.82, 0.36],
    cuts: [cut(2.2, 'nacken', 1, [1.12, 1.5, 0, 7]), cut(0.8, 'stad', 10, [1.2, 0.7, 0.5, 8]), cut(1.9, 'fonster', 30, [1.12, 1.0, 0, 9])],
    her: { at: 0.4, keys: [{ wait: 0, type: 'should i take the job' }] },
    ai: [{ at: 3.0, text: 'yes.' }],
    bild: 'Vid fönstret, stadens ljus',
  },
  {
    year: '2026',
    clock: '3:07',
    led: [0.68, 0.16, 0.38],
    cuts: [
      cut(1.7, 'svara', 1, [1.12, 0.75, 0, 10]),
      cut(1.3, 'orolig', 1, [1.15, 0.5, 0, 11]),
      cut(2.0, 'svara', 50, [1.5, 0.75, 0.05, 12]),
    ],
    her: { at: 0.3, keys: [{ wait: 0, type: 'just answer them for me' }] },
    ai: [{ at: 3.0, text: 'i already did.' }],
    bild: 'Mobilen i sängen, hon vrider sig',
  },
  {
    year: '2027',
    clock: '3:07',
    led: [0.3, 0.13, 0.42],
    cuts: [cut(2.4, 'ensam', 1, [1.12, 0.5, 0, 13]), cut(2.4, 'handen', 12, [1.5, 1.5, 0.05, 14])],
    her: {
      at: 0.6,
      keys: [
        { wait: 0, type: 'do i' },
        { wait: 0.5, del: 4 },
        { wait: 0.3, type: 'what do i even want' },
      ],
    },
    bild: 'Ensam i lägenheten',
  },
  {
    year: '2027',
    clock: '3:07',
    led: [0.5, 0.4, 0.78],
    cuts: [dark(3.9)],
    ai: [{ at: 1.0, text: 'you asked me that yesterday.' }],
    bild: 'Bara klockan',
  },
  {
    year: '2028',
    clock: '3:07',
    led: [0.68, 0.14, 0.5],
    cuts: [cut(2.6, 'vaken', 1, [1.12, 0.62, 0, 15]), cut(2.6, 'stirrar', 1, [1.2, 0.62, 0, 16])],
    her: {
      at: 0.7,
      keys: [
        { wait: 0, type: 'hello' },
        { wait: 1.0, type: '?' },
        { wait: 0.9, type: '\nare you there' },
      ],
    },
    bild: 'Vaken, blicken rakt fram',
  },
  {
    year: '2028',
    clock: '3:07',
    led: [0.5, 0.4, 0.92],
    cuts: [dark(4.9)],
    ai: [
      { at: 1.1, text: 'always.' },
      { at: 2.7, text: 'go to sleep.' },
    ],
    bild: 'Bara klockan, närmare',
  },
  {
    year: '2028',
    clock: '3:07',
    led: [0.5, 0.16, 0.7],
    cuts: [cut(5.6, 'sover', 1, [1.12, 1.5, 0, 17])],
    ai: [{ at: 2.4, text: 'i’ll be you tomorrow.' }],
    bild: 'Hon sluter ögonen',
  },
  {
    year: '',
    clock: '7:00',
    led: [0.5, 0.16, 0.7],
    cuts: [{ d: 6.6, scene: 'jorden', dir: 'jorden', count: COUNT.jorden, from: 1, speed: 0.82, p: [1.1, 1.5, 0, 0] }],
    her: { at: 1.8, keys: [{ wait: 0, type: 'good morning everyone' }] },
    possessed: true,
    bild: 'Jorden; allt blir mörkt',
  },
];

/** Scener med start och slut (läses av textlagret). */
let clock = 0;
export const BEATS = beats.map((b) => {
  const start = clock;
  clock += b.cuts.reduce((n, c) => n + c.d, 0);
  return { ...b, start, end: clock, black: b.cuts[0].scene === 'svart' };
});
export const DURATION = Math.round(clock * 24) / 24;

export const SHOTS: Shot[] = BEATS.flatMap((b) => {
  let t = b.start;
  return b.cuts.map((c) => {
    const start = t;
    t += c.d;
    return {
      start,
      end: Math.abs(t - clock) < 1e-6 ? DURATION : t,
      scene: c.scene,
      params: c.p,
      clip: c.dir ? { dir: `frames/${c.dir}`, count: c.count!, from: c.from, speed: c.speed } : undefined,
    };
  });
});

const sstep = (a: number, b: number, t: number) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** Sliten, pressad nattfilm: grovt korn, smuts, blödande ljus. Ett blixtrande skarvljus vid årsbyte. */
export function lookAt(t: number): Partial<Look> {
  const ut = sstep(DURATION - 1.7, DURATION - 0.3, t);
  const b = BEATS.find((x) => t >= x.start && t < x.end) ?? BEATS[BEATS.length - 1];
  const flash = b.start > 0 && !b.black ? Math.exp(-(t - b.start) * 16) : 0;
  return {
    exposure: 1.7 * flash - 9 * ut * ut,
    warmth: 0.1,
    saturation: 0.95,
    lift: 0.012 * (1 - ut),
    vignette: 0.95,
    flicker: 2.2,
    weave: 2.6,
    grain: 1.9,
    dust: 0.9 * (1 - ut),
    halation: 0.8,
    bloom: 0.15,
    fringe: 2.4,
    textAfter: 0,
  };
}
