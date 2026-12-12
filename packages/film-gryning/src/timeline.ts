// GRYNING – klipplistan. En minut, stående 9:16, 24 bilder/s.
// Tiden pressas ihop: tusentals år först, sedan decennier, sist månader.
// Varje rad är en tagning; `scene` pekar på en shader i scenes/. ”utkast” = inte byggd än.
// Texterna är medvetet korta: ett årtal och några ord.

import type { Shot } from '@nastasteg/lumen/reel';

export const DURATION = 60;
/** Övertoning mellan tagningar (sekunder). */
const X = 0.3;

interface Row extends Omit<Shot, 'start' | 'end'> {
  /** Tagningens längd inklusive övertoning. */
  d: number;
  /** Kommentar för klipplistan: vad bilden ska visa och var den kommer ifrån. */
  bild: string;
  /** Faktauppgift som måste kontrolleras innan filmen publiceras. */
  verifiera?: string;
}

const rows: Row[] = [
  {
    d: 5.0,
    scene: 'eld',
    params: [0.06, 0.06, 0, 0],
    fadeIn: 1.2,
    caption: { year: 'för en miljon år sedan', text: 'Eld', at: 1.4 },
    bild: '3D: gestalt vid eld, stjärnor, första ljuset',
  },
  {
    d: 2.4,
    scene: 'utkast',
    params: [1, 0, 0, 0],
    caption: { year: '3500 f.Kr.', text: 'Hjulet' },
    bild: '3D: hjul som rullar förbi i motljus',
  },
  {
    d: 2.4,
    scene: 'utkast',
    params: [2, 0, 0, 0],
    caption: { year: '3200 f.Kr.', text: 'Skriften' },
    bild: '3D: kilskrift trycks i lera, släpljus',
  },
  {
    d: 2.6,
    scene: 'arkiv',
    params: [0.06, 0, 0.6, 0],
    clip: { dir: 'frames/tryck', count: 86, from: 6, speed: 0.75 },
    caption: { year: '1440', text: 'Tryckpressen' },
    bild: 'Arkiv: händer med satta typer (Learning to Set Type, 1959)',
  },
  {
    d: 2.4,
    scene: 'utkast',
    params: [3, 0, 0, 0],
    caption: { year: '1769', text: 'Ångmaskinen' },
    bild: 'Arkiv: ånglok (The Big Train, 1950, Prelinger)',
  },
  {
    d: 2.4,
    scene: 'utkast',
    params: [4, 0, 0, 0],
    caption: { year: '1879', text: 'Glödlampan' },
    bild: '3D: en glödtråd värms upp i mörkret',
  },
  {
    d: 2.3,
    scene: 'utkast',
    params: [5, 0, 0, 0],
    caption: { year: '1903', text: 'Flyget' },
    bild: 'Arkiv: bröderna Wright (Library of Congress, fri)',
  },
  {
    d: 2.3,
    scene: 'utkast',
    params: [6, 0, 0, 0],
    caption: { year: '1946', text: 'Datorn' },
    bild: 'Arkiv: ENIAC eller hålkort (Prelinger / US Army, fri)',
  },
  { d: 2.5, scene: 'utkast', params: [7, 0, 0, 0], caption: { year: '1969', text: 'Månen' }, bild: 'Arkiv: Apollo 11 (NASA, fri)' },
  {
    d: 2.2,
    scene: 'utkast',
    params: [8, 0, 0, 0],
    caption: { year: '1991', text: 'Webben' },
    bild: '3D: ljuslinjer som knyts ihop över mörker',
  },
  {
    d: 2.1,
    scene: 'utkast',
    params: [9, 0, 0, 0],
    caption: { year: '2007', text: 'Telefonen' },
    bild: '3D: en glödande rektangel i en mörk hand',
  },
  {
    d: 2.0,
    scene: 'utkast',
    params: [10, 0, 0, 0],
    caption: { year: '2012', text: 'Maskiner som ser' },
    bild: '3D: lager av ljuspunkter som tänds',
  },
  {
    d: 2.0,
    scene: 'utkast',
    params: [11, 0, 0, 0],
    caption: { year: '2016', text: 'AlphaGo' },
    bild: '3D: gobräde i lågt ljus, en sten läggs',
  },
  {
    d: 2.0,
    scene: 'utkast',
    params: [12, 0, 0, 0],
    caption: { year: '2017', text: 'Uppmärksamhet' },
    bild: '3D: bågar av ljus mellan ord',
  },
  {
    d: 2.3,
    scene: 'utkast',
    params: [13, 0, 0, 0],
    caption: { year: '2022', text: 'ChatGPT' },
    bild: '3D: markör som blinkar, text strömmar',
  },
  {
    d: 1.9,
    scene: 'utkast',
    params: [14, 0, 0, 0],
    caption: { year: '2024', text: 'Proteinerna, Nobelpris' },
    bild: '3D: ett protein veckar sig',
    verifiera: 'Nobelpriset i kemi 2024 (Hassabis, Jumper, Baker)',
  },
  {
    d: 1.8,
    scene: 'utkast',
    params: [15, 0, 0, 0],
    caption: { year: '2025', text: 'Guld i matte-OS' },
    bild: '3D: papper med bevis, lampljus',
    verifiera: 'IMO 2025: AI-modeller på guldnivå',
  },
  // 2026: allt går fortare.
  {
    d: 1.7,
    scene: 'utkast',
    params: [16, 0, 0, 0],
    caption: { year: '2026', text: 'Erdősproblem faller', at: 0.1 },
    bild: '3D: listor som bockas av',
    verifiera: 'Erdősproblem lösta med AI under 2026 (Quanta, aug 2026)',
  },
  {
    d: 1.7,
    scene: 'utkast',
    params: [17, 0, 0, 0],
    caption: { text: 'Agenter som arbetar själva', at: 0.1 },
    bild: '3D: många skärmar som arbetar i ett mörkt kontor',
  },
  {
    d: 1.7,
    scene: 'utkast',
    params: [19, 0, 0, 0],
    caption: { text: 'Robotar med fingertoppskänsla', at: 0.1 },
    bild: '3D: en robothand håller ett ägg',
    verifiera: 'Välj en verklig robotnyhet från 2026',
  },
  {
    d: 1.7,
    scene: 'utkast',
    params: [18, 0, 0, 0],
    caption: { text: 'Erdős hade fel', at: 0.1 },
    bild: '3D: punkter och linjer, ett mönster som inte borde finnas',
    verifiera: 'Motexempel till enhetsavståndsproblemet, maj 2026',
  },
  {
    d: 3.8,
    scene: 'skarm',
    params: [0.62, 1.2, 0, 0],
    caption: { year: 'november 2026', text: 'Riemannhypotesen. Bevisad?', at: 0.5 },
    bild: '3D: Lean-kod rullar på en skärm i mörker',
    verifiera: 'Alpoge + Claude, nov 2026: formellt bevis i Lean, ej granskat',
  },
  // Flimmer av allt som händer på en gång – inga texter, allt kortare.
  { d: 0.9, scene: 'utkast', params: [20, 0, 0, 0], bild: 'snabbt: skärmljus i ett ansikte' },
  { d: 0.85, scene: 'utkast', params: [21, 0, 0, 0], bild: 'snabbt: ljuspunkter' },
  { d: 0.8, scene: 'utkast', params: [22, 0, 0, 0], bild: 'snabbt: kod' },
  { d: 0.75, scene: 'utkast', params: [23, 0, 0, 0], bild: 'snabbt: serverhall, rader av lampor' },
  { d: 0.7, scene: 'utkast', params: [24, 0, 0, 0], bild: 'snabbt: tryckpressen igen' },
  { d: 0.65, scene: 'utkast', params: [25, 0, 0, 0], bild: 'snabbt: glödlampan igen' },
  { d: 0.6, scene: 'utkast', params: [26, 0, 0, 0], bild: 'snabbt: elden igen, en glimt' },
  // Tystnad. Solen går upp.
  {
    d: 0,
    scene: 'gryning',
    params: [0.05, -0.1, 0.03, 0],
    fadeOut: 0.01,
    bild: '3D: soluppgång bakom kullar, gestalt på krönet, bilden bleks till vitt',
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
      caption: r.caption,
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
