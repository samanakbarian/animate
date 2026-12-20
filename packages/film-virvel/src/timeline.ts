// VIRVEL – klipplistan. Accelerationen: en minut, stående 9:16, 24 bilder/s.
// Varje steg lyfter nästa och släpps sedan: raketen, steget som faller bort genom ringen, samma sak
// igen 2026, maskinerna som bygger maskinerna – och allt går fortare tills allt brakar loss.
// Filmkornet tunnas ut mot nutid. Sist jorden, och mörker.
// Ingen text i bild. Ingen musik i filen (Carmina Burana läggs på i TikTok).

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const DURATION = 60;
/** Övertoning mellan tagningar (sekunder) när inget annat anges. */
const X = 0.8;

interface Row extends Omit<Shot, 'start' | 'end' | 'caption'> {
  /** Tagningens längd inklusive övertoning. */
  d: number;
  /** Vad tagningen står för (syns inte i bild). */
  vad: string;
  /** Vad bilden visar. Källor i arkiv/klipp.json. */
  bild: string;
  /** Överlapp mot förra tagningen (sekunder); 0 = hårt klipp. */
  x?: number;
}

const clip = (dir: string, count: number) => ({ dir: `frames/${dir}`, count });
const tandning = clip('tandning', 108);
const motorer = clip('motorer', 96);
const lyft = clip('lyft', 132);
const tunnel = clip('tunnel', 432);
const artemis = clip('artemis', 288);
const kort = clip('kort', 144);
const kablar = clip('kablar', 144);
const ljus = clip('ljus', 144);
const oga = clip('oga', 144);
const guld = clip('guld', 144);
const sol = clip('sol', 240);
const norrsken = clip('norrsken', 288);
const bana = clip('bana', 192);
const jorden = clip('jorden', 168);

/** Arkivtagning: p = [inzoomning, ljusstyrka (0 = standard), värme, färg (0 = svartvitt)]. */
const F = [0.04, 0.85, 0.15, 0.8] as const;

// Byggd på O Fortunas form (Carmina Burana, en minut, läggs på i TikTok): de stora
// öppningsackorden (tändning, motorer, lyft), den viskande pulserande mitten (steget som släpps,
// Webbs öga; datorerna bara som korta pulsslag), utbrottet med hårda klipp på en sekund, och
// jorden på sista ackordet. Allt från NASA (allmän egendom).
const rows: Row[] = [
  {
    d: 3.8,
    scene: 'arkiv',
    params: [0.04, 0.75, 0.2, 0.9],
    clip: { ...tandning, from: 10, speed: 0.7 },
    fadeIn: 0.2,
    vad: 'första ackordet',
    bild: 'Eldklotet under raketen när motorerna tänds',
  },
  {
    d: 4.2,
    x: 0,
    scene: 'arkiv',
    params: F,
    clip: { ...motorer, speed: 0.8 },
    vad: 'andra ackordet',
    bild: 'De fem motorerna brinner, sedda underifrån',
  },
  {
    d: 4.0,
    x: 0,
    scene: 'arkiv',
    params: F,
    clip: { ...lyft, speed: 0.9 },
    vad: 'lyftet',
    bild: 'Raketen stiger mot himlen',
  },
  {
    d: 7.0,
    x: 1.0,
    scene: 'arkiv',
    params: [0.03, 0.9, 0.1, 0.85],
    clip: { ...tunnel, from: 6 },
    vad: 'steget släpps',
    bild: 'Steget lossnar och faller bort genom ringen tills det är en prick',
  },
  {
    d: 0.9,
    x: 0,
    scene: 'arkiv',
    params: [0.08, 0.85, 0.1, 0.7],
    clip: { ...kablar, speed: 2 },
    vad: 'puls',
    bild: 'Svarta kablar i ett datorskåp',
  },
  {
    d: 4.2,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.7],
    clip: { ...artemis, from: 24 },
    vad: 'samma sak igen, femtio år senare',
    bild: 'Artemis II: det övre steget släpper och glider bort (2026)',
  },
  {
    d: 0.8,
    x: 0,
    scene: 'arkiv',
    params: [0.08, 0.85, 0.1, 0.8],
    clip: { ...ljus, speed: 3 },
    vad: 'puls',
    bild: 'Blått ljus över kabelstegarna',
  },
  {
    d: 4.0,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.9, 0.2, 0.9],
    clip: oga,
    vad: 'ögat öppnas',
    bild: 'Webbteleskopets spegel i mörkret, sexkanter i guld',
  },
  {
    d: 0.8,
    x: 0,
    scene: 'arkiv',
    params: [0.08, 0.85, 0.1, 0.8],
    clip: { ...kort, speed: 3 },
    vad: 'puls',
    bild: 'Moderkort med rader av minnen i en superdator',
  },
  {
    d: 3.4,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.8],
    clip: { ...bana, speed: 1.5 },
    vad: 'farten byggs',
    bild: 'Jorden glider förbi under rymdskeppet',
  },
  {
    d: 3.0,
    x: 0.6,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.9],
    clip: { ...norrsken, from: 48, speed: 1.5 },
    vad: 'spänningen',
    bild: 'Norrsken över jordens rand',
  },
  {
    d: 1.4,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.9, 0.2, 0.9],
    clip: { ...sol, from: 24, speed: 1.5 },
    vad: 'utbrottet',
    bild: 'Ett utbrott vid solens rand',
  },
  {
    d: 1.2,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.75, 0.2, 0.9],
    clip: { ...tandning, from: 40 },
    vad: 'utbrottet',
    bild: 'Eldklotet igen',
  },
  {
    d: 1.4,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.9, 0.2, 0.9],
    clip: guld,
    vad: 'utbrottet',
    bild: 'Webbs spegel i full belysning',
  },
  {
    d: 1.0,
    x: 0,
    scene: 'arkiv',
    params: F,
    clip: { ...motorer, from: 50 },
    vad: 'utbrottet',
    bild: 'Motorerna',
  },
  {
    d: 0.7,
    x: 0,
    scene: 'arkiv',
    params: [0.08, 0.85, 0.1, 0.7],
    clip: { ...kablar, from: 80, speed: 3 },
    vad: 'utbrottet',
    bild: 'Kablarna',
  },
  {
    d: 1.2,
    x: 0,
    scene: 'arkiv',
    params: F,
    clip: { ...lyft, from: 70 },
    vad: 'utbrottet',
    bild: 'Raketen stiger',
  },
  {
    d: 0.7,
    x: 0,
    scene: 'arkiv',
    params: [0.08, 0.85, 0.1, 0.8],
    clip: { ...ljus, from: 60, speed: 3 },
    vad: 'utbrottet',
    bild: 'Ljuset över kabelstegarna',
  },
  {
    d: 1.2,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.7],
    clip: { ...artemis, from: 150, speed: 2 },
    vad: 'utbrottet',
    bild: 'Steget glider bort',
  },
  {
    d: 0.7,
    x: 0,
    scene: 'arkiv',
    params: [0.08, 0.85, 0.1, 0.8],
    clip: { ...kort, from: 70, speed: 3 },
    vad: 'utbrottet',
    bild: 'Moderkortet',
  },
  {
    d: 1.0,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.8],
    clip: { ...bana, from: 60, speed: 4 },
    vad: 'utbrottet',
    bild: 'Jorden rusar förbi',
  },
  {
    d: 1.0,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.9],
    clip: { ...norrsken, from: 150, speed: 4 },
    vad: 'utbrottet',
    bild: 'Norrskenet',
  },
  {
    d: 1.0,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.9, 0.2, 0.9],
    clip: { ...guld, from: 80 },
    vad: 'utbrottet',
    bild: 'Spegeln',
  },
  {
    d: 1.8,
    x: 0,
    scene: 'arkiv',
    params: [0.03, 0.9, 0.1, 0.85],
    clip: { ...tunnel, from: 220, speed: 2 },
    vad: 'virveln',
    bild: 'Ringen igen: steget som krymper till en prick',
  },
  {
    d: 1.4,
    x: 0,
    scene: 'arkiv',
    params: [0.03, 0.9, 0.1, 0.85],
    clip: { ...tunnel, from: 330, speed: 1.5 },
    vad: 'virveln',
    bild: 'Pricken försvinner i mörkret',
  },
  {
    d: 0,
    x: 0.4,
    scene: 'arkiv',
    params: [0.05, 0.9, 0.1, 0.8],
    clip: { ...jorden, speed: 0.72 },
    fadeOut: 0.01,
    vad: 'sista ackordet',
    bild: 'Jorden, liten och ensam bakom rymdskeppet; allt blir mörkt',
  },
];

/** Bygger tagningar ur raderna; sista tagningen fyller ut till DURATION. */
function build(list: Row[]): Shot[] {
  const out: Shot[] = [];
  let t = 0;
  list.forEach((r, i) => {
    const last = i === list.length - 1;
    const x = r.x ?? X;
    const start = i === 0 ? 0 : t - x;
    const end = last ? DURATION : start + r.d;
    out.push({
      start,
      end,
      scene: r.scene,
      params: r.params,
      clip: r.clip,
      look: r.look,
      fadeIn: r.fadeIn ?? (i === 0 ? 0 : x),
      fadeOut: r.fadeOut ?? (last ? 0 : (list[i + 1]?.x ?? X)),
    });
    t = end;
  });
  return out;
}

export const SHOTS = build(rows);
export const ROWS = rows;

const sstep = (a: number, b: number, t: number) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** Gammal film i början; kornet och flimret tunnas ut mot nutid och kommer tillbaka med jorden. */
export function lookAt(t: number): Partial<Look> {
  const nu = sstep(12, 36, t) * (1 - sstep(49, 52, t));
  const ut = sstep(DURATION - 2.2, DURATION - 0.2, t);
  return {
    warmth: 0.3 - 0.2 * nu,
    saturation: 0.7 + 0.15 * nu,
    lift: 0.025 * (1 - ut),
    vignette: 0.75 - 0.25 * nu,
    exposure: -9 * ut * ut,
    flicker: 0.8 * (1 - 0.7 * nu),
    weave: 1.4 * (1 - 0.8 * nu),
    grain: 0.7 * (1 - 0.5 * nu),
    dust: 0.6 * (1 - nu) * (1 - ut),
    halation: 0.75,
  };
}
