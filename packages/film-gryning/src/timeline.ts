// GRYNING – klipplistan. En minut, stående 9:16, 24 bilder/s.
// Tiden pressas ihop: tusentals år först, sedan decennier, sist månader.
// Varje rad är en tagning; `scene` pekar på en shader i scenes/. Ingen text i bild: filmen får tala.

import type { Shot } from '@nastasteg/lumen/reel';

export const DURATION = 60;
/** Övertoning mellan tagningar (sekunder). */
const X = 0.3;

interface Row extends Omit<Shot, 'start' | 'end' | 'caption'> {
  /** Tagningens längd inklusive övertoning. */
  d: number;
  /** Vilket steg i historien tagningen står för (syns inte i bild – filmen har ingen text). */
  vad: string;
  /** Vad bilden visar och var den kommer ifrån. */
  bild: string;
  /** Överlapp mot förra tagningen (sekunder); 0 = hårt klipp. */
  x?: number;
  /** Faktauppgift att ha koll på. */
  verifiera?: string;
}

const clip = (dir: string, count: number) => ({ dir: `frames/${dir}`, count });
const sol = clip('sol', 96);
const hjul = clip('hjul', 108);
const skrift = clip('skrift', 96);
const tryck = clip('tryck', 86);
const anga = clip('anga', 96);
const el = clip('el', 96);
const flyg = clip('flyg', 96);
const dator = clip('dator', 96);
const bildanalys = clip('bildanalys', 120);
const manen = clip('manen', 96);
const uppskjutning = clip('uppskjutning', 120);
const raket = clip('raket', 144);
const jorden = clip('jorden', 312);

/** Arkivtagning. p = [inzoomning, ljusstyrka, värme, färg]. */
type P = readonly [number, number, number, number];
const BW: P = [0.05, 0, 0.5, 0];

// Accelerationen: korta glimtar av allt vi sett, allt snabbare (hårda klipp).
const FLASH: [Row['clip'], P, number][] = [
  [sol, [0, 0, 2.6, 0], 30],
  [hjul, BW, 50],
  [skrift, BW, 40],
  [tryck, BW, 30],
  [anga, [0, 0.72, 0.3, 0], 40],
  [el, [0, 0, 0.3, 0.6], 40],
  [flyg, [0, 0.6, 0.4, 0], 40],
  [dator, [0, 0, 0.2, 0.6], 40],
  [bildanalys, [0, 0, 0.2, 0.6], 80],
  [manen, [0, 0.68, 0.25, 0], 40],
];
const flashes: Row[] = [];
{
  let d = 0.7;
  for (let round = 0; round < 4; round++) {
    FLASH.forEach(([c, p, from], i) => {
      flashes.push({ d, x: 0, scene: 'arkiv', params: p, clip: { ...c!, from: from + round * 13 }, vad: 'accelerationen', bild: 'glimt' });
      // Varannan glimt är en skärm: AI tar över allt mer av bilden.
      if (round > 0 && i % 3 === 2)
        flashes.push({ d, x: 0, scene: 'skarm', params: [0.5 + (i % 2) * 0.1, 1.15, 3 + (i % 2), 0], vad: 'accelerationen', bild: 'kod' });
      d = Math.max(0.083, d * 0.93);
    });
  }
}

const rows: Row[] = [
  // Den första elden: solen.
  {
    d: 4.6,
    scene: 'arkiv',
    params: [0.08, 0, 2.6, 0],
    clip: { ...sol, speed: 0.8 },
    fadeIn: 1.5,
    vad: 'elden',
    bild: 'Solens yta, NASA/SDO',
  },
  {
    d: 3.0,
    scene: 'arkiv',
    params: [0.06, 0, 0.55, 0],
    clip: { ...hjul, speed: 0.85 },
    vad: 'hjulet',
    bild: 'Händer formar lera på en drejskiva (1940)',
  },
  { d: 2.8, scene: 'arkiv', params: [0.06, 0, 0.55, 0], clip: skrift, vad: 'skriften', bild: 'En hand skriver med pensel (1940)' },
  {
    d: 2.6,
    scene: 'arkiv',
    params: [0.06, 0, 0.6, 0],
    clip: { ...tryck, from: 6, speed: 0.75 },
    vad: 'tryckpressen',
    bild: 'Händer med satta typer (1959)',
  },
  { d: 2.4, scene: 'arkiv', params: [0.05, 0.72, 0.3, 0], clip: anga, vad: 'ångmaskinen', bild: 'Ångloksdrivhjul (1950)' },
  { d: 2.4, scene: 'arkiv', params: [0.05, 0, 0.3, 0.6], clip: el, vad: 'elektriciteten', bild: 'Kraftledningar (1945)' },
  { d: 2.3, scene: 'arkiv', params: [0.04, 0.6, 0.4, 0], clip: flyg, vad: 'flyget', bild: 'Wrights flygplan i luften (1908–09)' },
  { d: 2.2, scene: 'arkiv', params: [0.05, 0, 0.2, 0.6], clip: dator, vad: 'datorn', bild: 'Lamppanel på en dator (1964)' },
  {
    d: 2.6,
    scene: 'arkiv',
    params: [0.04, 0, 0.2, 0.6],
    clip: bildanalys,
    vad: 'maskiner som ser',
    bild: 'En bild blir siffror: datorseende (1964)',
  },
  { d: 2.2, scene: 'arkiv', params: [0.05, 0.68, 0.25, 0], clip: manen, vad: 'månen', bild: 'Apollo 11 på månen (1969)' },
  // AI-eran: skärmarna.
  { d: 2.2, scene: 'skarm', params: [0.5, 1.15, 4, 0], vad: '2012 · neurala nätverk lär sig', bild: 'Träningslogg: felet sjunker' },
  { d: 2.3, scene: 'skarm', params: [0.5, 1.15, 1, 0], vad: '2022 · ChatGPT', bild: 'Ett svar skrivs fram' },
  {
    d: 1.8,
    scene: 'skarm',
    params: [0.42, 1.15, 2, 0],
    vad: '2026 · Erdősproblem faller',
    bild: 'En lista där problem bockas av',
    verifiera: 'Erdősproblem lösta med AI under 2026',
  },
  {
    d: 3.2,
    scene: 'skarm',
    params: [0.62, 1.2, 0, 0],
    vad: 'november 2026 · Riemannhypotesen bevisad',
    bild: 'Lean-beviset rullar på en skärm',
    verifiera: 'Alpoge med Claude, nov 2026: bevis verifierat i Lean',
  },
  // Allt går fortare.
  ...flashes,
  // Uppskjutningen och rymden.
  {
    d: 3.4,
    x: 0,
    scene: 'arkiv',
    params: [0.04, 0.7, 0.1, 1],
    clip: { ...uppskjutning, from: 24 },
    vad: 'uppskjutningen',
    bild: 'Saturn V lyfter (1969)',
  },
  { d: 3.4, scene: 'arkiv', params: [0.06, 0, 0.1, 1], clip: raket, vad: 'uppåt', bild: 'Raketen stiger med lågan bakom sig' },
  // Gryningen över jorden, ljuset tar över.
  {
    d: 0,
    scene: 'arkiv',
    params: [0.1, 0, 0.1, 1],
    clip: { ...jorden, speed: 1.3 },
    fadeOut: 0.01,
    vad: 'singulariteten',
    bild: 'Soluppgång över jorden från rymdstationen, bilden blir vit (2018)',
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

const ACC_START = SHOTS.find((s, i) => i > 0 && s.fadeIn === 0)!.start;
const LAUNCH = SHOTS[SHOTS.length - 3].start;

/**
 * Accelerationen: flimmer, darr och exponering ökar mot uppskjutningen.
 * Sist: bilden överexponeras till vitt, korn och damm mattas av.
 */
export function lookAt(t: number) {
  const acc = Math.min(1, Math.max(0, (t - ACC_START) / (LAUNCH - ACC_START))) * (t < LAUNCH ? 1 : 0);
  const k = Math.min(1, Math.max(0, (t - 57.6) / 2.2));
  const w = k * k * (3 - 2 * k);
  return {
    white: w,
    exposure: 0.35 * acc * acc + 0.6 * w,
    flicker: 0.5 + 1.5 * acc,
    weave: 1 + 2.5 * acc,
    grain: 0.55 * (1 + 0.4 * acc) * (1 - 0.5 * w),
    dust: 0.5 * (1 + acc) * (1 - w),
  };
}
