// PEOPLE: 4 – klipplista, rutor, räknare och text. Stående 9:16, 24 bilder/s, engelsk text.
// Ett videoband från 1987. En AI-kamera räknar människor. Tre vänner går in i ett hus, alla tre syns i bild,
// och kameran räknar till fyra. Ingen håller i den. Den tar dem en i taget. Den sista somnar en minut,
// och när hon vaknar är hon inte längre en människa. Då räknar kameran fortfarande till ett: sig själv. Sedan vänds kameran mot jorden.
// Inget blod och inga figurer från andra filmer: bara siffran som sjunker. Ingen musik i filen.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  hus: 120,
  grupp: 216,
  kille: 96,
  lockar: 75,
  kort: 63,
  rygg: 144,
  tom: 60,
  grupp2: 216,
  spring: 192,
  kille2: 120,
  kort2: 144,
  trott: 168,
  ler: 168,
  titt: 120,
  jorden: 133,
};

/** Bredd genom höjd, för de klipp som inte är 16:9. */
export const RATIO: Record<string, number> = { grupp: 1.5, grupp2: 1.5, spring: 1120 / 720, jorden: 9 / 16 };

/** En ruta i källbildens koordinater vid en viss bildruta: [bildruta, mitt x, mitt y, bredd, höjd]. */
export type Key = readonly [number, number, number, number, number];
export interface Box {
  keys: readonly Key[];
  /** Sekunder in i tagningen. */
  at: number;
  /** Etiketten ändras med tiden: [sekund, ord, procent]. Procenten glider mellan stegen. */
  label: readonly (readonly [number, string, number])[];
  red?: boolean;
}

interface Take {
  id: string;
  d: number;
  dir?: string;
  from?: number;
  speed?: number;
  /** [mitt x, mitt y, zoom, inzoomning under tagningen] */
  cam?: readonly [number, number, number, number];
  boxes?: Box[];
  /** Räknaren: [sekund, antal]. */
  people?: readonly (readonly [number, number])[];
  /** Text: [från, till, rader]. */
  lines?: readonly (readonly [number, number, readonly string[]])[];
}

const person = (n: number, at = 0): Box['label'] => [[at, 'PERSON', n]];

const TAKES: Take[] = [
  {
    id: 'hus',
    d: 3.6,
    dir: 'hus',
    cam: [0.52, 0.5, 1, 0.14],
    lines: [
      [0.1, 1.9, ['AI CAMERA', 'TEST TAPE 3']],
      [1.9, 3.6, ['IT COUNTS', 'PEOPLE.']],
    ],
  },
  {
    id: 'grupp',
    d: 2.5,
    dir: 'grupp',
    speed: 0.2,
    cam: [0.5, 0.5, 1, 0],
    people: [
      [0.25, 1],
      [0.7, 2],
      [1.15, 3],
    ],
    boxes: [
      {
        at: 0.25,
        label: [[0, '1', -1]],
        keys: [
          [1, 0.345, 0.25, 0.11, 0.24],
          [9, 0.33, 0.25, 0.11, 0.24],
          [17, 0.315, 0.24, 0.11, 0.24],
        ],
      },
      {
        at: 0.7,
        label: [[0, '2', -1]],
        keys: [
          [1, 0.6, 0.32, 0.09, 0.22],
          [9, 0.61, 0.33, 0.09, 0.22],
          [17, 0.65, 0.31, 0.09, 0.22],
        ],
      },
      {
        at: 1.15,
        label: [[0, '3', -1]],
        keys: [
          [1, 0.68, 0.39, 0.07, 0.18],
          [9, 0.68, 0.38, 0.07, 0.18],
          [17, 0.69, 0.38, 0.07, 0.18],
        ],
      },
    ],
  },
  {
    id: 'kille',
    d: 2.9,
    dir: 'kille',
    from: 14,
    cam: [0.45, 0.5, 1, 0.05],
    people: [[0, 3]],
    boxes: [
      {
        at: 0.2,
        label: person(99),
        keys: [
          [1, 0.5, 0.22, 0.24, 0.5],
          [20, 0.47, 0.25, 0.22, 0.46],
          [39, 0.49, 0.29, 0.2, 0.42],
          [58, 0.42, 0.3, 0.19, 0.4],
          [77, 0.42, 0.33, 0.18, 0.38],
        ],
      },
    ],
  },
  {
    id: 'lockar',
    d: 2.1,
    dir: 'lockar',
    from: 40,
    speed: 0.65,
    cam: [0.45, 0.5, 1, 0.05],
    people: [[0, 3]],
    boxes: [
      {
        at: 0.2,
        label: person(99),
        keys: [
          [40, 0.4, 0.19, 0.14, 0.3],
          [60, 0.42, 0.19, 0.14, 0.3],
          [75, 0.46, 0.19, 0.14, 0.3],
        ],
      },
    ],
  },
  {
    id: 'kort',
    d: 2.1,
    dir: 'kort',
    speed: 0.7,
    cam: [0.56, 0.5, 1, 0.05],
    people: [[0, 3]],
    boxes: [
      {
        at: 0.2,
        label: person(98),
        keys: [
          [1, 0.59, 0.25, 0.13, 0.32],
          [25, 0.56, 0.25, 0.13, 0.32],
          [38, 0.54, 0.29, 0.13, 0.32],
        ],
      },
    ],
  },
  {
    // Tomt rum. Kameran hittar någon ändå.
    id: 'tom',
    d: 4.2,
    dir: 'tom',
    speed: 0.58,
    cam: [0.36, 0.5, 1, 0.1],
    people: [
      [0, 3],
      [3, 4],
    ],
    boxes: [
      {
        at: 0.7,
        red: true,
        label: [
          [0.7, 'PERSON', 11],
          [1.8, 'PERSON', 38],
          [2.9, 'PERSON', 99],
        ],
        keys: [
          [1, 0.5, 0.75, 0.1, 0.2],
          [16, 0.27, 0.35, 0.12, 0.25],
          [27, 0.46, 0.62, 0.14, 0.3],
          [38, 0.36, 0.44, 0.22, 0.56],
          [60, 0.36, 0.44, 0.24, 0.6],
        ],
      },
    ],
  },
  {
    // Alla tre i bild. Räknaren säger fyra.
    id: 'grupp2',
    d: 4.2,
    dir: 'grupp2',
    from: 118,
    speed: 0.32,
    cam: [0.553, 0.5, 1, 0],
    people: [[0, 4]],
    boxes: [
      {
        at: 0.3,
        label: [[0, '1', -1]],
        keys: [
          [118, 0.365, 0.26, 0.07, 0.18],
          [135, 0.37, 0.25, 0.07, 0.18],
          [150, 0.365, 0.27, 0.07, 0.18],
        ],
      },
      {
        at: 0.7,
        label: [[0, '2', -1]],
        keys: [
          [118, 0.59, 0.34, 0.07, 0.2],
          [135, 0.56, 0.31, 0.08, 0.22],
          [150, 0.52, 0.28, 0.09, 0.24],
        ],
      },
      {
        at: 1.1,
        label: [[0, '3', -1]],
        keys: [
          [118, 0.7, 0.2, 0.09, 0.22],
          [135, 0.74, 0.2, 0.08, 0.22],
          [150, 0.745, 0.25, 0.08, 0.22],
        ],
      },
    ],
    lines: [[1.7, 4.2, ['WHO IS', 'FILMING?']]],
  },
  { id: 'brus', d: 0.5 },
  {
    id: 'spring',
    d: 4.4,
    dir: 'spring',
    cam: [0.5, 0.5, 1, 0.04],
    people: [[0, 4]],
    boxes: [
      {
        at: 0.2,
        red: true,
        label: person(96),
        keys: [
          [1, 0.32, 0.42, 0.18, 0.36],
          [39, 0.35, 0.4, 0.18, 0.36],
          [77, 0.42, 0.37, 0.16, 0.34],
          [115, 0.45, 0.3, 0.15, 0.32],
        ],
      },
      {
        at: 0.5,
        red: true,
        label: person(95),
        keys: [
          [1, 0.67, 0.65, 0.15, 0.36],
          [39, 0.67, 0.64, 0.16, 0.36],
          [77, 0.71, 0.6, 0.15, 0.34],
          [115, 0.69, 0.55, 0.14, 0.32],
        ],
      },
    ],
  },
  {
    id: 'kille2',
    d: 4,
    dir: 'kille2',
    from: 10,
    cam: [0.51, 0.42, 1, 0.55],
    people: [[0, 4]],
    boxes: [
      {
        at: 0.5,
        red: true,
        label: person(99),
        keys: [
          [1, 0.5, 0.32, 0.19, 0.44],
          [120, 0.51, 0.31, 0.19, 0.44],
        ],
      },
    ],
  },
  { id: 'brus', d: 0.9, people: [[0.35, 3]] },
  {
    id: 'kort2',
    d: 4,
    dir: 'kort2',
    from: 20,
    cam: [0.5, 0.36, 1, 0.4],
    people: [[0, 3]],
    boxes: [
      {
        at: 0.4,
        red: true,
        label: person(99),
        keys: [
          [1, 0.48, 0.3, 0.18, 0.44],
          [58, 0.5, 0.28, 0.18, 0.44],
          [86, 0.51, 0.26, 0.18, 0.44],
          [115, 0.53, 0.3, 0.18, 0.44],
          [144, 0.49, 0.3, 0.18, 0.44],
        ],
      },
    ],
  },
  { id: 'brus', d: 0.9, people: [[0.35, 2]] },
  {
    id: 'trott',
    d: 5.2,
    dir: 'trott',
    cam: [0.58, 0.45, 1, 0.15],
    people: [[0, 2]],
    boxes: [
      {
        at: 0.4,
        label: [
          [0.4, 'AWAKE', 96],
          [1.8, 'AWAKE', 74],
          [4.9, 'AWAKE', 3],
        ],
        keys: [
          [1, 0.62, 0.38, 0.2, 0.5],
          [67, 0.62, 0.38, 0.2, 0.5],
          [101, 0.61, 0.36, 0.2, 0.5],
          [134, 0.63, 0.38, 0.2, 0.5],
          [168, 0.66, 0.38, 0.2, 0.5],
        ],
      },
    ],
    lines: [[1.4, 5.2, ["DON'T FALL", 'ASLEEP.']]],
  },
  { id: 'svart', d: 2.6, people: [[0, 2]], lines: [[0.3, 2.6, ['SHE SLEPT', 'FOR ONE', 'MINUTE.']]] },
  {
    // Hon vaknar. Leendet kommer, och procenten rinner undan.
    id: 'ler',
    d: 6.6,
    dir: 'ler',
    from: 8,
    cam: [0.6, 0.5, 1, 0.12],
    people: [
      [0, 2],
      [5, 1],
    ],
    boxes: [
      {
        at: 0.4,
        label: [
          [0.4, 'PERSON', 99],
          [2.4, 'PERSON', 97],
          [5, 'PERSON', 0],
        ],
        keys: [
          [1, 0.67, 0.42, 0.27, 0.72],
          [67, 0.62, 0.42, 0.27, 0.72],
          [101, 0.59, 0.42, 0.27, 0.72],
          [134, 0.6, 0.45, 0.27, 0.72],
          [168, 0.57, 0.45, 0.27, 0.72],
        ],
      },
    ],
  },
  {
    id: 'titt',
    d: 3.8,
    dir: 'titt',
    from: 10,
    cam: [0.76, 0.5, 1, 0.25],
    people: [[0, 1]],
    boxes: [
      {
        at: 0,
        red: true,
        label: person(0),
        keys: [
          [1, 0.74, 0.55, 0.25, 0.7],
          [48, 0.74, 0.55, 0.25, 0.7],
          [72, 0.69, 0.55, 0.25, 0.7],
          [120, 0.68, 0.55, 0.25, 0.7],
        ],
      },
    ],
  },
  { id: 'brus', d: 0.6 },
  {
    id: 'jorden',
    d: 8.6,
    dir: 'jorden',
    speed: 0.6,
    cam: [0.4, 0.45, 1.45, 0],
    boxes: [
      {
        at: 1.6,
        red: true,
        label: [],
        keys: [
          [1, 0.33, 0.43, 0.42, 0.27],
          [133, 0.36, 0.43, 0.42, 0.27],
        ],
      },
    ],
  },
];

export interface Cue extends Take {
  start: number;
}
export const CUES: Cue[] = [];
for (const x of TAKES) CUES.push({ ...x, start: (CUES.at(-1)?.start ?? 0) + (CUES.at(-1)?.d ?? 0) });

export const SHOTS: Shot[] = CUES.map((c) => ({
  start: c.start,
  end: c.start + c.d,
  scene: c.dir ? 'band' : c.id,
  params: c.cam ?? [0.5, 0.5, 1, 0],
  clip: c.dir ? { dir: `frames/${c.dir}`, count: COUNT[c.dir], from: c.from ?? 1, speed: c.speed ?? 1 } : undefined,
}));
export const DURATION = SHOTS.at(-1)!.end;

/** Jordens räknare: hur många som finns, när den börjar sjunka och hur långt den hinner. */
export const EARTH = { from: CUES.at(-1)!.start, lock: 2.2, fall: 4, people: 8_300_000_000 };

export function earthPeople(t: number): number {
  const u = t - EARTH.from - EARTH.fall;
  if (u <= 0) return EARTH.people;
  const total = DURATION - EARTH.from - EARTH.fall;
  return Math.round(EARTH.people * (1 - 0.86 * (u / total) ** 3) - u * 1371);
}

/** Bildens höjd (andel av rutan) och mitt i höjdled, uppifrån. Resten är svart, som en skärm i mörker. */
export const PIC = { h: 0.84, y: 0.485 };

/** Kamerans läge: samma räkning finns i scenes.ts, så att rutorna följer bilden. */
export function camera(c: Cue, t: number) {
  const [cx, cy, z0, push] = c.cam ?? [0.5, 0.5, 1, 0];
  const u = t - c.start;
  const z = z0 * (1 + (push * u) / c.d);
  const m = 0.5 / z;
  const x = cx + 0.008 * Math.sin(u * 1.1 + c.d * 5) + 0.004 * Math.sin(u * 2.7);
  const y = Math.min(1 - m, Math.max(m, cy + 0.006 * Math.sin(u * 1.7 + c.d * 3)));
  return { x, y, z };
}

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Videoband, inte film: knappt korn och inget damm. */
export function lookAt(t: number): Partial<Look> {
  return {
    exposure: 0.1 - 9 * sstep(DURATION - 0.12, DURATION - 0.04, t),
    warmth: 0,
    saturation: 1,
    lift: 0.004,
    vignette: 0.45,
    flicker: 0.5,
    weave: 0,
    grain: 0.55,
    dust: 0,
    halation: 0.25,
    bloom: 0.45,
    fringe: 0.6,
    textAfter: 0,
  };
}
