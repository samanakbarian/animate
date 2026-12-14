// SKYMNING – klipplistan. GRYNINGs spegelbild: en minut, stående 9:16, 24 bilder/s.
// Samma uppfinningar från baksidan: elden blir brand, människor i led, flyget blir bombplan,
// atomen blir bomben, datorns öga blir ett sikte. Sist jorden, liten och ensam, och mörker.
// Görs för Mad World (läggs på i TikTok). Ingen text i bild. Inga döda eller skadade i bild:
// förstörelsen syns genom maskiner, eld och tomma platser.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const DURATION = 60;
/** Övertoning mellan tagningar (sekunder) när inget annat anges: långsamt, som musiken. */
const X = 0.6;

interface Row extends Omit<Shot, 'start' | 'end' | 'caption'> {
  /** Tagningens längd inklusive övertoning. */
  d: number;
  /** Vad tagningen står för, och vilket steg i GRYNING den speglar (syns inte i bild). */
  vad: string;
  /** Vad bilden visar. Källor i arkiv/klipp.json. */
  bild: string;
  /** Överlapp mot förra tagningen (sekunder); 0 = hårt klipp. */
  x?: number;
}

const clip = (dir: string, count: number) => ({ dir: `frames/${dir}`, count });
const vakt = clip('vakt', 216);
const eld = clip('eld', 312);
const marsch = clip('marsch', 529);
const skyttegrav = clip('skyttegrav', 192);
const massor = clip('massor', 144);
const formation = clip('formation', 360);
const bomber = clip('bomber', 192);
const nedslag = clip('nedslag', 240);
const fall = clip('fall', 288);
const able = clip('able', 384);
const baker = clip('baker', 480);
const nagasaki = clip('nagasaki', 336);
const stal = clip('stal', 240);
const natt = clip('natt', 264);
const sikte = clip('sikte', 336);
const dronare = clip('dronare', 192);
const jorden = clip('jorden', 168);

/** Arkivtagning: p = [inzoomning, ljusstyrka (0 = standard), värme, färg (0 = svartvitt)]. */
const SV = [0.05, 0, 0.2, 0] as const;

const rows: Row[] = [
  {
    d: 5.5,
    scene: 'arkiv',
    params: [0.06, 0.8, 0.3, 0.8],
    clip: { ...vakt, from: 96, speed: 0.6 },
    fadeIn: 2,
    vad: 'skymningen',
    bild: 'En vaktpost i siluett mot solnedgången över havet (Midway, 1942)',
  },
  {
    d: 4.6,
    x: 0.8,
    scene: 'arkiv',
    params: [0.05, 0.85, 0.2, 0.9],
    clip: { ...eld, from: 100 },
    vad: 'elden → branden',
    bild: 'Oljecisterner brinner, eld och svart rök',
  },
  {
    d: 4.4,
    scene: 'arkiv',
    params: SV,
    clip: { ...marsch, from: 120, speed: 0.8 },
    vad: 'hjulet → leden',
    bild: 'Soldater marscherar i led över ett fält (1918)',
  },
  { d: 3.2, x: 0, scene: 'arkiv', params: SV, clip: skyttegrav, vad: 'maskinen', bild: 'Kulspruta i en skyttegrav' },
  { d: 3.0, x: 0.5, scene: 'arkiv', params: [0.05, 0.6, 0.2, 0], clip: { ...massor, from: 80 }, vad: 'massorna', bild: 'Arméer i rader' },
  {
    d: 3.8,
    scene: 'arkiv',
    params: [0.05, 0.7, 0.15, 0.6],
    clip: { ...formation, from: 72 },
    vad: 'flyget → bombplanen',
    bild: 'Bombplan i formation över molnen (1943)',
  },
  { d: 3.0, x: 0, scene: 'arkiv', params: [0.04, 0.85, 0.15, 0.6], clip: bomber, vad: 'bomberna', bild: 'Bomberna släpps' },
  {
    d: 3.4,
    x: 0.4,
    scene: 'arkiv',
    params: [0.06, 0.85, 0.15, 0.5],
    clip: nedslag,
    vad: 'staden',
    bild: 'Nedslag och rök över en stad, sett ovanifrån',
  },
  { d: 3.4, x: 0.4, scene: 'arkiv', params: [0.03, 0.85, 0.15, 0.6], clip: fall, vad: 'fallet', bild: 'Ett bombplan faller' },
  {
    d: 4.4,
    x: 0,
    scene: 'arkiv',
    params: [0.05, 0.55, 0.1, 0],
    clip: { ...able, from: 120 },
    vad: 'atomen → bomben',
    bild: 'Atombomben Able över Bikiniatollen (1946), sett från luften',
  },
  {
    d: 4.0,
    scene: 'arkiv',
    params: [0.06, 0.75, 0.1, 0],
    clip: { ...baker, from: 200 },
    vad: 'bomben',
    bild: 'Atombomben Baker: vattenpelaren reser sig',
  },
  {
    d: 4.2,
    x: 1.0,
    scene: 'arkiv',
    params: [0.05, 0.8, 0.3, 0.7],
    clip: nagasaki,
    vad: 'efteråt',
    bild: 'Nagasaki efteråt: ett platt landskap, döda träd (1946)',
  },
  { d: 3.0, scene: 'arkiv', params: [0.06, 0.8, 0.3, 0.6], clip: stal, vad: 'efteråt', bild: 'Vridna stålbalkar' },
  {
    d: 2.4,
    x: 0.4,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.8],
    clip: { ...natt, from: 96 },
    vad: 'datorn → maskinens öga',
    bild: 'Natten över Bagdad 1991 i mörkerkikare',
  },
  { d: 2.6, x: 0, scene: 'arkiv', params: [0.04, 0.85, 0.1, 0.3], clip: sikte, vad: 'siktet', bild: 'Siktbild från en styrd bomb (1991)' },
  {
    d: 2.4,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.85, 0.1, 0.3],
    clip: { ...dronare, from: 48 },
    vad: 'AI → drönaren',
    bild: 'En drönares bild av hus, med sikte',
  },
  {
    d: 0,
    x: 1.2,
    scene: 'arkiv',
    params: [0.05, 0.9, 0.1, 0.8],
    clip: { ...jorden, speed: 0.72 },
    fadeOut: 0.01,
    vad: 'jorden',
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

/** Kallt, urblekt och kornigt. Sist slocknar bilden till svart. */
export function lookAt(t: number): Partial<Look> {
  const ut = sstep(DURATION - 2.2, DURATION - 0.2, t);
  return {
    warmth: 0.3,
    saturation: 0.62,
    lift: 0.025 * (1 - ut),
    vignette: 0.75,
    exposure: -9 * ut * ut,
    flicker: 0.8,
    weave: 1.4,
    grain: 0.7,
    dust: 0.6 * (1 - ut),
    halation: 0.75,
  };
}
