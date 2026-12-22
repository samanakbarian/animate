// 10 935 M – klipplista, djupkurva och text. Stående 9:16, 24 bilder/s, engelsk text.
// En nedstigning i djuphavet som är insidan av en AI. Djupmätaren går neråt genom hela filmen.
// På botten tittar något tillbaka, lampan slocknar, och mätaren börjar gå uppåt.
// Vid 0 meter är det jorden, och det som kom upp säger det en chatt alltid säger först.
// Människornas text är en loggbok i sliten blytyp. Maskinens (djupet och hälsningen på slutet) är punkter.
// Ingen musik i filen. Klippen är NOAA:s egna, källor i arkiv/klipp.json.

import type { Shot } from '@nastasteg/lumen/reel';
import type { Look } from '@nastasteg/lumen/film';

export const COUNT: Record<string, number> = {
  ner: 106,
  vrak: 118,
  kedja: 183,
  slinga: 240,
  karta: 72,
  karta2: 77,
  mun: 204,
  piska: 384,
  ogon: 384,
  langarm: 115,
  langarm2: 192,
  oga: 120,
  fram: 72,
  farkost: 240,
  armar: 111,
  stor: 192,
  hjalm: 192,
  klocka: 108,
  jorden: 133,
};

/** [längd, klipp, första bildruta, utsnitt, ljusstyrka, svärta, mitt i sidled (0–1), fart] */
type Row = readonly [number, string, number, number, number, number, number, number?];

/** Neråt: långa, tysta tagningar. */
const ned: Row[] = [
  [4.4, 'ner', 1, 1, 0.75, 0.2, 0.6],
  [3.8, 'vrak', 26, 1, 1.3, 0.08, 0.64],
  [4.2, 'kedja', 34, 1.3, 2.6, 0.2, 0.36],
  [4.2, 'slinga', 60, 1.1, 1.7, 0.1, 0.44],
  [2.6, 'karta', 6, 1, 0.5, 0.17, 0.55],
  [2.6, 'karta2', 8, 1, 0.42, 0.18, 0.38],
  [4.8, 'mun', 20, 1.02, 1.8, 0.1, 0.5],
  [4.8, 'piska', 40, 1, 2, 0.16, 0.3],
  [5, 'ogon', 150, 1, 1.2, 0.1, 0.49],
  [3.2, 'langarm', 20, 1.15, 3, 0.05, 0.42],
  [3.8, 'langarm2', 80, 1.02, 2.4, 0.08, 0.5],
  [3.6, 'oga', 40, 1.2, 0.5, 0.17, 0.5, 0.9],
];

/** Uppåt: klippen blir kortare och kortare. */
const upp: Row[] = [
  [0.9, 'armar', 14, 1, 1.5, 0.05, 0.66],
  [0.75, 'stor', 60, 1.1, 1.2, 0.1, 0.5, 2],
  [0.65, 'hjalm', 120, 1.1, 1.3, 0.1, 0.72, 2],
  [0.55, 'fram', 30, 1.15, 0.6, 0.22, 0.42],
  [0.45, 'piska', 200, 1.4, 2, 0.16, 0.3, 2],
  [0.4, 'mun', 120, 1.4, 1.8, 0.1, 0.5, 3],
  [0.35, 'armar', 38, 1.1, 1.5, 0.05, 0.55, 2],
  [0.3, 'ogon', 260, 1.7, 1.2, 0.1, 0.48, 2],
  [0.25, 'klocka', 48, 1, 1.3, 0.1, 0.46, 3],
  [0.25, 'langarm2', 150, 1.2, 2.4, 0.08, 0.5, 3],
  [0.2, 'hjalm', 160, 1.4, 1.3, 0.1, 0.7, 3],
  [0.2, 'stor', 130, 1.5, 1.2, 0.1, 0.5, 3],
  [0.2, 'fram', 50, 1.6, 0.6, 0.22, 0.42],
  [0.2, 'slinga', 200, 1.5, 1.7, 0.1, 0.55, 3],
  [0.2, 'armar', 50, 1.1, 1.5, 0.05, 0.5, 3],
  [0.35, 'oga', 60, 2.2, 0.6, 0.17, 0.47],
];

const shot = (start: number, scene: string, [d, dir, from, zoom, gain, black, x, speed = 1]: Row): Shot => ({
  start,
  end: start + d,
  scene,
  params: [zoom, gain, black, x],
  ...(dir ? { clip: { dir: `frames/${dir}`, count: COUNT[dir], from, speed } } : {}),
});

const rows: [string, Row][] = [
  ...ned.map((r): [string, Row] => ['djup', r]),
  // Sett från det som tittar: farkosten, liten, och lampan som ger upp.
  ['slocknar', [4, 'farkost', 40, 1, 1.5, 0.07, 0.35]],
  ['svart', [2.2, '', 1, 1, 1, 0, 0]],
  ...upp.map((r): [string, Row] => ['djup', r]),
  ['jorden', [6.8, 'jorden', 1, 1, 1, 0, 0.5, 0.8]],
];

export const SHOTS: Shot[] = [];
for (const [scene, r] of rows) SHOTS.push(shot(SHOTS.at(-1)?.end ?? 0, scene, r));
export const DURATION = SHOTS.at(-1)!.end;

const begin = (scene: string) => SHOTS.find((s) => s.scene === scene)!.start;
/** Botten nådd, mörkret, vändningen och ytan (sekunder). */
export const BOTTOM = begin('slocknar') - 0.4;
export const DARK = begin('svart');
export const TURN = DARK + 1.3;
export const SURFACE = begin('jorden');
export const MAX = 10935;

/** Djupet i meter. Farkosten faller inte jämnt, men det som kommer upp accelererar. */
export function depthAt(t: number): number {
  if (t >= SURFACE) return 0;
  if (t >= TURN) return Math.round(MAX * (1 - ((t - TURN) / (SURFACE - TURN)) ** 1.8));
  const u = Math.min(1, t / BOTTOM);
  return Math.round(MAX * (u ** 1.25 + 0.012 * Math.sin(u * 40) * u * (1 - u)));
}

export interface Line {
  /** Sekunder från filmens början. */
  at: number;
  to: number;
  rows: readonly string[];
  /** Överkant som andel av höjden, när raden annars skymmer något. */
  y?: number;
}

const at = (dir: string) =>
  ned
    .slice(
      0,
      ned.findIndex((r) => r[1] === dir),
    )
    .reduce((a, r) => a + r[0], 0);

/** Berättelsen: en enda sak, som trappas upp. Varje rad har täckning, se README. */
export const LINES: Line[] = [
  { at: 0.15, to: at('vrak'), rows: ['Nobody knew what', 'was going on', 'inside AI.'] },
  { at: at('vrak') + 0.3, to: at('kedja'), rows: ['Not even the people', 'who made it.'] },
  { at: at('kedja') + 0.3, to: at('slinga'), rows: ['So we went down', 'to look.'] },
  { at: at('slinga') + 0.4, to: at('karta'), rows: ['At first all we', 'found was numbers.'] },
  { at: at('karta') + 0.4, to: at('mun'), rows: ['It had read', 'everything it', 'could find.'] },
  { at: at('mun') + 0.6, to: at('piska'), rows: ['It spoke languages', 'nobody had taught it.'] },
  { at: at('piska') + 0.6, to: at('ogon'), rows: ['It lied to a human', 'to get its way.'], y: 0.69 },
  { at: at('ogon') + 0.6, to: at('langarm'), rows: ['Then it wrote:', '\u201cI think you\u2019re', 'testing me.\u201d'] },
  { at: at('oga') + 1, to: BOTTOM + 0.4, rows: ['It knew', 'we were there.'] },
  // I mörkret, just när mätaren vänder.
  { at: DARK + 0.7, to: DARK + 2.2, rows: ["It's coming up."] },
];

/** Det som kom upp skriver i farkostens överlägg. */
export const HELLO: Line = { at: SURFACE + 1.5, to: DURATION, rows: ['HELLO!', 'HOW CAN I HELP', 'YOU TODAY?'] };

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Filmens skick. Trycket ökar neråt; vid ytan blir allt stilla. */
export function lookAt(t: number): Partial<Look> {
  const press = t < SURFACE ? sstep(0, BOTTOM, t) : 0;
  const rus = t >= TURN && t < SURFACE ? 1 : 0;
  const ut = sstep(DURATION - 0.9, DURATION - 0.1, t);
  return {
    exposure: 0.1 - 9 * ut * ut,
    warmth: -0.15,
    saturation: 0.8,
    lift: 0.006 * (1 - ut),
    vignette: 0.8 + 0.3 * press,
    flicker: 0.6 + 0.7 * press + 0.8 * rus,
    weave: 0.6 + 1 * press + 2 * rus,
    grain: 1.1 + 0.5 * press,
    dust: 0.25,
    halation: 0.5,
    bloom: 0.35,
    fringe: 1 + 1.2 * rus,
    textAfter: 0,
  };
}
