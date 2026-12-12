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
  /** Faktauppgift att ha koll på. */
  verifiera?: string;
}

const tryck = { dir: 'frames/tryck', count: 86 };
const anga = { dir: 'frames/anga', count: 96 };
const flyg = { dir: 'frames/flyg', count: 96 };
const manen = { dir: 'frames/manen', count: 96 };

const rows: Row[] = [
  {
    d: 5.0,
    scene: 'eld',
    params: [0.06, 0.06, 0, 0],
    fadeIn: 1.2,
    vad: 'för en miljon år sedan · elden',
    bild: 'Gestalt vid eld, stjärnor, första ljuset',
  },
  { d: 2.4, scene: 'hjul', params: [-0.14, 0.04, 0, 0], vad: '3500 f.Kr. · hjulet', bild: 'Massivt trähjul rullar i motljus' },
  { d: 2.4, scene: 'skrift', vad: '3200 f.Kr. · skriften', bild: 'Kilskrift trycks i lera, släpljus' },
  {
    d: 2.6,
    scene: 'arkiv',
    params: [0.06, 0, 0.6, 0],
    clip: { ...tryck, from: 6, speed: 0.75 },
    vad: '1440 · tryckpressen',
    bild: 'Arkiv: händer med satta typer (Learning to Set Type, 1959)',
  },
  {
    d: 2.4,
    scene: 'arkiv',
    params: [0.05, 0.72, 0.3, 0],
    clip: { ...anga, from: 1 },
    vad: '1769 · ångmaskinen',
    bild: 'Arkiv: ångloksdrivhjul (The Big Train, 1950)',
  },
  { d: 2.4, scene: 'glodlampa', vad: '1879 · glödlampan', bild: 'En glödtråd värms upp i mörkret' },
  {
    d: 2.3,
    scene: 'arkiv',
    params: [0.04, 0.6, 0.4, 0],
    clip: { ...flyg, from: 1 },
    vad: '1903 · flyget',
    bild: 'Arkiv: Wrights flygplan i luften (Wright Brothers, Part I, US DoD)',
  },
  { d: 2.3, scene: 'dator', vad: '1946 · datorn', bild: 'En vägg av blinkande lampor, som ENIAC' },
  {
    d: 2.5,
    scene: 'arkiv',
    params: [0.05, 1.0, 0.25, 0],
    clip: { ...manen, from: 1 },
    vad: '1969 · månen',
    bild: 'Arkiv: Apollo 11, NASA',
  },
  { d: 2.2, scene: 'webb', vad: '1991 · webben', bild: 'Ljuspunkter knyts ihop över ett mörkt landskap' },
  { d: 2.1, scene: 'telefon', vad: '2007 · telefonen', bild: 'En telefon på ett bord tänds' },
  { d: 2.0, scene: 'nat', vad: '2012 · maskiner som ser', bild: 'Lager av ljuspunkter, en våg av aktivering' },
  { d: 2.0, scene: 'go', vad: '2016 · AlphaGo', bild: 'Gobräde i lampljus, en sten läggs' },
  { d: 2.0, scene: 'uppmarksamhet', vad: '2017 · transformern', bild: 'Bågar av ljus mellan ord' },
  { d: 2.3, scene: 'skarm', params: [0.5, 1.15, 1, 0], vad: '2022 · ChatGPT', bild: 'Ett svar skrivs fram på en skärm' },
  {
    d: 1.9,
    scene: 'protein',
    vad: '2024 · AlphaFold, Nobelpris',
    bild: 'Ett protein veckar sig',
    verifiera: 'Nobelpriset i kemi 2024 (Hassabis, Jumper, Baker)',
  },
  {
    d: 1.8,
    scene: 'papper',
    vad: '2025 · guld i matte-OS',
    bild: 'Ett bevis skrivs på papper under en lampa',
    verifiera: 'IMO 2025: AI-modeller på guldnivå',
  },
  // 2026: allt går fortare.
  {
    d: 1.7,
    scene: 'skarm',
    params: [0.42, 1.15, 2, 0],
    vad: '2026 · Erdősproblem faller',
    bild: 'En lista där problem bockas av',
    verifiera: 'Erdősproblem lösta med AI under 2026 (Quanta, aug 2026)',
  },
  { d: 1.7, scene: 'skarmar', vad: '2026 · agenter som arbetar själva', bild: 'Rader av skärmar som arbetar i ett mörkt rum' },
  { d: 1.7, scene: 'server', vad: '2026 · datorhallarna växer', bild: 'Korridor av rack med tusentals lampor' },
  {
    d: 1.7,
    scene: 'punkter',
    vad: '2026 · Erdős hade fel',
    bild: 'Punkter på avstånd ett, ett mönster som inte borde finnas',
    verifiera: 'Motexempel till enhetsavståndsproblemet, maj 2026',
  },
  {
    d: 3.8,
    scene: 'skarm',
    params: [0.62, 1.2, 0, 0],
    vad: 'november 2026 · Riemannhypotesen bevisad',
    bild: 'Lean-beviset rullar på en skärm i mörker',
    verifiera: 'Alpoge med Claude, nov 2026: bevis verifierat i Lean',
  },
  // Flimmer av allt som händer på en gång.
  { d: 0.9, scene: 'skarm', params: [0.55, 1.15, 3, 0], vad: 'flimmer', bild: 'kod' },
  { d: 0.85, scene: 'nat', params: [7, 0, 0, 0], vad: 'flimmer', bild: 'ljuspunkter' },
  { d: 0.8, scene: 'server', vad: 'flimmer', bild: 'serverhall' },
  { d: 0.75, scene: 'arkiv', params: [0.0, 0, 0.6, 0], clip: { ...tryck, from: 40 }, vad: 'flimmer', bild: 'tryckpressen igen' },
  { d: 0.7, scene: 'glodlampa', params: [0.8, 0, 0, 0], vad: 'flimmer', bild: 'glödlampan igen' },
  { d: 0.65, scene: 'arkiv', params: [0.0, 0.6, 0.4, 0], clip: { ...flyg, from: 50 }, vad: 'flimmer', bild: 'flyget igen' },
  { d: 0.6, scene: 'eld', params: [0.0, 0.1, 0, 0], vad: 'flimmer', bild: 'elden igen, en glimt' },
  // Tystnad. Solen går upp.
  {
    d: 0,
    scene: 'gryning',
    params: [0.05, -0.1, 0.03, 0],
    fadeOut: 0.01,
    vad: 'nu',
    bild: 'Soluppgång bakom kullar, bilden bleks till vitt',
  },
];

/** Bygger tagningar ur raderna; sista tagningen fyller ut till DURATION. */
function build(list: Row[]): Shot[] {
  const out: Shot[] = [];
  let t = 0;
  list.forEach((r, i) => {
    const last = i === list.length - 1;
    const start = i === 0 ? 0 : t - X;
    const end = last ? DURATION : start + r.d;
    out.push({
      start,
      end,
      scene: r.scene,
      params: r.params,
      clip: r.clip,
      look: r.look,
      fadeIn: r.fadeIn ?? (i === 0 ? 0 : X),
      fadeOut: r.fadeOut ?? (last ? 0 : X),
    });
    t = end;
  });
  return out;
}

export const SHOTS = build(rows);
export const ROWS = rows;

/** Vit övertoning sist; korn och damm mattas av när ljuset tar över. */
export function lookAt(t: number) {
  const k = Math.min(1, Math.max(0, (t - 55.5) / 4));
  const w = k * k * (3 - 2 * k);
  return { white: w, grain: 0.55 * (1 - 0.5 * w), dust: 0.5 * (1 - w) };
}
