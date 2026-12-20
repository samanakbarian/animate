// UPPBROTT – klipplistan. ”This is what it's like when a species prepares to depart for the stars.
// You don't depart for the stars under calm and orderly conditions. It's a fire in a madhouse.”
// (Terence McKenna). 55 sekunder, stående 9:16, 24 bilder/s.
// Dårhuset brinner i allt kortare hårda klipp: skogsbrand, bron som vrider sig, börsen, vulkanen.
// Mitt i det står Artemis I stilla på startplattan i natten. När bron rasar tänds raketen,
// natten blir dag, och den stiger. Sist jorden, och mörker.
// Ingen text i bild. Ingen musik i filen (Carmina Burana läggs på i TikTok).

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const DURATION = 55;
/** Övertoning mellan tagningar (sekunder) när inget annat anges. Här är nästan allt hårda klipp. */
const X = 0;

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
const eldvagg = clip('eldvagg', 144);
const eldtorn = clip('eldtorn', 192);
const hus = clip('hus', 288);
const eldstorm = clip('eldstorm', 144);
const eldlinje = clip('eldlinje', 192);
const bro = clip('bro', 144);
const vrid = clip('vrid', 168);
const ras = clip('ras', 288);
const vulkan = clip('vulkan', 240);
const aska = clip('aska', 168);
const fontan = clip('fontan', 240);
const golv = clip('golv', 192);
const papper = clip('papper', 240);
const ramp = clip('ramp', 216);
const start = clip('start', 432);
const flamma = clip('flamma', 240);
const pelare = clip('pelare', 240);
const jorden = clip('jorden', 168);

/** p = [inzoomning, ljusstyrka (0 = standard), värme, färg (0 = svartvitt)]. */
const ELD = [0.04, 0.7, 0.1, 1.6] as const;
/** Elden som bränner ut bilden: mörkare. */
const HET = [0.04, 0.42, 0.1, 1.6] as const;
const SV = [0.05, 0.85, 0.1, 0.6] as const;
const JORD = [0.04, 0.75, 0.15, 1.2] as const;
const NASA = [0.04, 0.85, 0.1, 0.85] as const;
/** Tändningen: mörkare så att elden inte bara blir vitt. */
const SKEN = [0.04, 0.6, 0.15, 0.9] as const;

type Cut = Pick<Row, 'clip' | 'vad' | 'bild'> & Partial<Row>;
/** Ett hårt klipp i dårhuset. */
const cut = (d: number, params: Row['params'], c: Cut): Row => ({ d, x: 0, scene: 'arkiv', params, ...c });

// Hela filmen är O Fortunas fortissimo (55 s från där låten växlar upp, läggs på i TikTok).
// Dårhuset 0–32 s i tre varv, varje varv med kortare klipp; Artemis på plattan syns kort mellan
// varven. 32 s: plattan hålls, tändning, natten blir dag. 47 s: jorden på sista ackordet.
const rows: Row[] = [
  // Första varvet: elden.
  cut(2.4, ELD, { clip: eldvagg, fadeIn: 0.15, vad: 'elden', bild: 'Träd i siluett mot en vägg av eld (Malibu 1958)' }),
  cut(2.0, HET, { clip: { ...eldtorn, from: 24 }, vad: 'elden', bild: 'Lågor som tornar upp sig' }),
  cut(2.4, ELD, { clip: hus, vad: 'elden', bild: 'Ett hus brinner, fönstren glöder' }),
  cut(1.4, NASA, { clip: ramp, vad: 'arten gör sig redo', bild: 'Artemis I på startplattan i natten' }),
  // Andra varvet: det som skulle hålla ger vika.
  cut(2.2, SV, { clip: vrid, vad: 'dårhuset', bild: 'Tacomabron vrider sig, sedd från sidan (1940)' }),
  cut(1.8, SV, { clip: { ...bro, from: 60 }, vad: 'dårhuset', bild: 'Brobanan böljar framför bilen' }),
  cut(1.6, SV, { clip: { ...golv, speed: 1.5 }, vad: 'dårhuset', bild: 'Börsgolvet ovanifrån, trängsel' }),
  cut(1.6, HET, { clip: { ...eldstorm, from: 100 }, vad: 'elden', bild: 'Eldstormen dånar' }),
  cut(2.4, JORD, { clip: vulkan, vad: 'jorden själv', bild: 'Askmolnet väller ur Mount St. Helens (1980)' }),
  cut(1.0, NASA, { clip: { ...ramp, from: 60 }, vad: 'arten gör sig redo', bild: 'Raketen på plattan igen' }),
  // Tredje varvet: allt på en gång.
  cut(1.4, JORD, { clip: { ...fontan, from: 120 }, vad: 'jorden själv', bild: 'Lavafontänen (Kilauea 1960)' }),
  cut(1.2, SV, { clip: { ...papper, from: 30, speed: 1.5 }, vad: 'dårhuset', bild: 'Papper över börsgolvet' }),
  cut(1.4, ELD, { clip: { ...eldlinje, from: 40 }, vad: 'elden', bild: 'Eldlinjen under röken' }),
  cut(1.4, JORD, { clip: { ...aska, from: 72 }, vad: 'jorden själv', bild: 'Den svarta askpelaren' }),
  cut(1.0, ELD, { clip: { ...hus, from: 150 }, vad: 'elden', bild: 'Huset är bara eld' }),
  cut(1.2, JORD, { clip: fontan, vad: 'jorden själv', bild: 'Lavafontänen' }),
  cut(1.0, SV, { clip: { ...vrid, from: 20, speed: 1.5 }, vad: 'dårhuset', bild: 'Bron vrider sig' }),
  cut(1.0, HET, { clip: { ...eldtorn, from: 110 }, vad: 'elden', bild: 'Lågorna' }),
  cut(0.8, SV, { clip: { ...golv, from: 100, speed: 2 }, vad: 'dårhuset', bild: 'Börsen' }),
  cut(2.6, SV, { clip: { ...ras, from: 18 }, vad: 'allt rasar', bild: 'Bron brakar ner i vattnet' }),
  // Uppbrottet.
  cut(6.0, SKEN, { clip: start, vad: 'tändningen', bild: 'Plattan i natten; motorerna tänds och natten blir dag' }),
  cut(4.0, SKEN, { clip: pelare, vad: 'lyftet', bild: 'Raketen lämnar tornet på sin eldpelare' }),
  cut(3.0, NASA, { clip: flamma, vad: 'mot stjärnorna', bild: 'Den väldiga flamman på väg upp' }),
  cut(3.0, SKEN, { clip: { ...pelare, from: 140 }, vad: 'mot stjärnorna', bild: 'Eldpelaren stiger mot den rosa himlen' }),
  {
    d: 0,
    x: 0.8,
    scene: 'arkiv',
    params: [0.05, 0.9, 0.1, 0.8],
    clip: { ...jorden, speed: 0.8 },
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

/** Gammal film i dårhuset; kornet tunnas ut när Artemis tänds och kommer tillbaka med jorden. */
export function lookAt(t: number): Partial<Look> {
  const nu = sstep(31, 34, t) * (1 - sstep(46, 49, t));
  const ut = sstep(DURATION - 2.2, DURATION - 0.2, t);
  return {
    warmth: 0.35 - 0.25 * nu,
    saturation: 1.05 - 0.15 * nu,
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
