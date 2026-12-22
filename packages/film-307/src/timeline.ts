// 3:07 AM – klipplista och chatt. Stående 9:16, 24 bilder/s, engelsk text.
// En chatt, alltid klockan 3:07 på natten. För varje år lämnar människan över lite mer till AI:n,
// och AI:ns svar går från hjälp till beslut. När den talar för sig själv blir skärmen svart.
// Sist somnar hon. Klockan blir 7:00, jorden syns, och någon skriver ”good morning everyone”
// i hennes bubbla. Ingen musik i filen. Klippen är fri stockfilm, källor i arkiv/klipp.json.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const DURATION = 50;

export interface Message {
  who: 'human' | 'ai';
  text: string;
  /** Sekunder från tagningens start tills första tecknet. */
  at: number;
}

interface Row extends Omit<Shot, 'start' | 'end' | 'caption'> {
  /** Tagningens längd (sekunder). */
  d: number;
  /** Årtal vid klockan; utan årtal visas ingen klocka. */
  year?: string;
  clock?: string;
  chat: Message[];
  /** Vad bilden visar. */
  bild: string;
}

const clip = (dir: string, count: number, speed = 1) => ({ dir: `frames/${dir}`, count, speed });

/** p = [inzoomning, ljusstyrka, värme, färg (1 = källans färg)]. */
const NATT = [0.05, 1.5, 0, 0.9] as const;

const human = (at: number, text: string): Message => ({ who: 'human', at, text });
const ai = (at: number, text: string): Message => ({ who: 'ai', at, text });

const rows: Row[] = [
  {
    d: 5.4,
    scene: 'arkiv',
    params: NATT,
    clip: clip('laptop', 144),
    year: '2023',
    chat: [human(0.3, 'write this email for me'), ai(2.6, 'Of course! Here’s a draft.')],
    bild: 'Kvinnan i sängen framför datorn',
  },
  {
    d: 5.2,
    scene: 'arkiv',
    params: NATT,
    clip: clip('mobil', 144),
    year: '2024',
    chat: [human(0.4, 'what should I say to her?'), ai(2.8, 'Tell her you miss her.')],
    bild: 'Ansiktet i mobilens sken',
  },
  {
    d: 4.8,
    scene: 'arkiv',
    params: NATT,
    clip: clip('fonster', 93, 0.78),
    year: '2025',
    chat: [human(0.4, 'should I take the job?'), ai(2.9, 'Yes.')],
    bild: 'Profilen mot fönstret',
  },
  {
    d: 5.0,
    scene: 'arkiv',
    params: NATT,
    clip: clip('svara', 105, 0.85),
    year: '2026',
    chat: [human(0.4, 'just answer them for me'), ai(2.8, 'I already did.')],
    bild: 'Mobilen i sängen',
  },
  {
    d: 4.4,
    scene: 'arkiv',
    params: [0.05, 1.0, 0, 0.8],
    clip: clip('ensam', 144),
    year: '2027',
    chat: [human(1.2, 'what do I want?')],
    bild: 'Ensam i lägenheten',
  },
  { d: 3.8, scene: 'svart', year: '2027', chat: [ai(0.7, 'You asked me that yesterday.')], bild: 'Svart' },
  {
    d: 4.8,
    scene: 'arkiv',
    params: NATT,
    clip: clip('vaken', 144),
    year: '2028',
    chat: [human(1.6, 'are you there?')],
    bild: 'Vaken i sängen',
  },
  { d: 4.8, scene: 'svart', year: '2028', chat: [ai(0.9, 'Always.'), ai(2.3, 'Go to sleep.')], bild: 'Svart' },
  {
    d: 5.4,
    scene: 'arkiv',
    params: NATT,
    clip: clip('sover', 168),
    year: '2028',
    chat: [ai(1.8, 'I’ll be you tomorrow.')],
    bild: 'Hon sover',
  },
  {
    d: 0,
    scene: 'arkiv',
    params: [0.05, 0.9, 0.1, 0.8],
    clip: clip('jorden', 133, 0.85),
    fadeIn: 0.5,
    clock: '7:00 AM',
    year: '2028',
    chat: [human(1.6, 'good morning everyone')],
    bild: 'Jorden, liten bakom rymdskeppet; allt blir mörkt',
  },
];

function build(list: Row[]): Shot[] {
  let t = 0;
  return list.map((r, i) => {
    const start = t;
    const end = i === list.length - 1 ? DURATION : start + r.d;
    t = end;
    return { start, end, scene: r.scene, params: r.params, clip: r.clip, fadeIn: r.fadeIn ?? 0, fadeOut: r.fadeOut ?? 0 };
  });
}

export const SHOTS = build(rows);

/** Tecken per sekund: människan skriver ojämnt och långsammare, AI:n jämnt. */
export const CPS = { human: 15, ai: 22 } as const;

/** Skärmar med klocka och chatt (läses av textlagret). */
export const SCREENS = rows.map((r, i) => ({
  start: SHOTS[i].start,
  end: SHOTS[i].end,
  clock: r.clock ?? '3:07 AM',
  year: r.year,
  black: r.scene === 'svart',
  chat: r.chat,
}));

const sstep = (a: number, b: number, t: number) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** Mörk och kall nattbild; svärtan i slutet. */
export function lookAt(t: number): Partial<Look> {
  const ut = sstep(DURATION - 2, DURATION - 0.4, t);
  return {
    warmth: 0,
    saturation: 0.85,
    lift: 0,
    vignette: 0.6,
    exposure: -9 * ut * ut,
    flicker: 0.05,
    weave: 0,
    grain: 0.3,
    dust: 0,
    halation: 0.25,
    bloom: 0.05,
    fringe: 0,
    textAfter: 1,
  };
}
