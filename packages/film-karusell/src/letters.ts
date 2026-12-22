// KARUSELLENs egna bokstäver: klippta med kniv ur papper, som textskyltarna i 1920-talets stumfilm.
// Varje bokstav är några kilar i en ruta med höjden 1 (y nedåt). Ingen bokstav blir likadan två gånger:
// lutning, höjd och kanter varierar med platsen i ordet, och snittet darrar några gånger i sekunden.

/** En kil: från (x1, y1) med bredden w1 till (x2, y2) med bredden w2. */
type Wedge = readonly [number, number, number, number, number, number];
interface Glyph {
  w: number;
  cut: readonly Wedge[];
}

const A: Glyph = {
  w: 0.76,
  cut: [
    [0.1, 1, 0.1, 0.4, 0, 0.17],
    [0.36, 0, 0.16, 0.65, 1, 0.27],
    [0.17, 0.7, 0.07, 0.6, 0.64, 0.13],
  ],
};
const O: Glyph = {
  w: 0.76,
  cut: [
    [0.42, 0.03, 0.1, 0.12, 0.45, 0.24],
    [0.13, 0.4, 0.25, 0.34, 0.98, 0.12],
    [0.3, 0.96, 0.1, 0.65, 0.6, 0.2],
    [0.64, 0.66, 0.2, 0.4, 0.02, 0.12],
  ],
};
const ring: Wedge[] = [
  [0.3, -0.27, 0.05, 0.4, -0.12, 0.07],
  [0.38, -0.12, 0.06, 0.5, -0.24, 0.05],
  [0.5, -0.23, 0.05, 0.3, -0.27, 0.05],
];
const dots: Wedge[] = [
  [0.2, -0.24, 0.13, 0.24, -0.1, 0.07],
  [0.54, -0.27, 0.08, 0.52, -0.11, 0.13],
];

const GLYPHS: Record<string, Glyph> = {
  A,
  Å: { w: A.w, cut: [...A.cut, ...ring] },
  Ä: { w: A.w, cut: [...A.cut, ...dots] },
  O,
  Ö: { w: O.w, cut: [...O.cut, ...dots] },
  D: {
    w: 0.74,
    cut: [
      [0.17, 0, 0.17, 0.14, 1, 0.23],
      [0.08, 0.05, 0.1, 0.62, 0.36, 0.17],
      [0.6, 0.28, 0.17, 0.55, 0.7, 0.2],
      [0.6, 0.64, 0.17, 0.08, 0.96, 0.09],
    ],
  },
  E: {
    w: 0.64,
    cut: [
      [0.14, 0, 0.23, 0.17, 1, 0.16],
      [0.1, 0.07, 0.13, 0.6, 0.02, 0.07],
      [0.12, 0.5, 0.07, 0.48, 0.45, 0.15],
      [0.1, 0.94, 0.1, 0.63, 0.97, 0.19],
    ],
  },
  F: {
    w: 0.6,
    cut: [
      [0.16, 0, 0.24, 0.2, 1, 0.12],
      [0.1, 0.06, 0.12, 0.6, 0.03, 0.2],
      [0.14, 0.48, 0.07, 0.5, 0.42, 0.14],
    ],
  },
  G: {
    w: 0.76,
    cut: [
      [0.68, 0.12, 0.16, 0.34, 0.03, 0.09],
      [0.4, 0.02, 0.1, 0.12, 0.45, 0.24],
      [0.13, 0.4, 0.25, 0.36, 0.98, 0.12],
      [0.3, 0.96, 0.1, 0.66, 0.86, 0.13],
      [0.62, 0.95, 0.19, 0.64, 0.5, 0.13],
      [0.4, 0.55, 0.06, 0.74, 0.52, 0.13],
    ],
  },
  H: {
    w: 0.76,
    cut: [
      [0.17, 0, 0.14, 0.12, 1, 0.23],
      [0.6, 0, 0.24, 0.64, 1, 0.14],
      [0.12, 0.56, 0.08, 0.66, 0.44, 0.16],
    ],
  },
  I: { w: 0.32, cut: [[0.17, 0, 0.24, 0.14, 1, 0.13]] },
  K: {
    w: 0.76,
    cut: [
      [0.14, 0, 0.23, 0.17, 1, 0.16],
      [0.17, 0.6, 0.07, 0.65, 0, 0.17],
      [0.28, 0.42, 0.1, 0.66, 1, 0.25],
    ],
  },
  L: {
    w: 0.6,
    cut: [
      [0.17, 0, 0.14, 0.14, 1, 0.23],
      [0.08, 0.95, 0.1, 0.6, 0.9, 0.2],
    ],
  },
  M: {
    w: 0.96,
    cut: [
      [0.2, 0, 0.12, 0.1, 1, 0.19],
      [0.2, 0, 0.17, 0.47, 0.8, 0.09],
      [0.45, 0.8, 0.08, 0.76, 0, 0.14],
      [0.74, 0, 0.16, 0.84, 1, 0.23],
    ],
  },
  N: {
    w: 0.78,
    cut: [
      [0.15, 0, 0.16, 0.12, 1, 0.13],
      [0.14, 0, 0.2, 0.62, 1, 0.19],
      [0.62, 0, 0.21, 0.64, 1, 0.12],
    ],
  },
  P: {
    w: 0.68,
    cut: [
      [0.15, 0, 0.18, 0.18, 1, 0.24],
      [0.1, 0.05, 0.1, 0.58, 0.2, 0.17],
      [0.59, 0.12, 0.15, 0.52, 0.46, 0.17],
      [0.58, 0.42, 0.14, 0.14, 0.6, 0.08],
    ],
  },
  R: {
    w: 0.74,
    cut: [
      [0.15, 0, 0.23, 0.14, 1, 0.16],
      [0.1, 0.05, 0.1, 0.58, 0.18, 0.17],
      [0.6, 0.1, 0.15, 0.52, 0.42, 0.16],
      [0.58, 0.38, 0.13, 0.14, 0.56, 0.08],
      [0.28, 0.48, 0.1, 0.63, 1, 0.24],
    ],
  },
  S: {
    w: 0.66,
    cut: [
      [0.6, 0.14, 0.2, 0.26, 0.04, 0.08],
      [0.34, 0.02, 0.09, 0.12, 0.33, 0.2],
      [0.08, 0.26, 0.13, 0.58, 0.68, 0.2],
      [0.57, 0.6, 0.18, 0.36, 0.97, 0.12],
      [0.42, 0.96, 0.09, 0.03, 0.85, 0.18],
    ],
  },
  T: {
    w: 0.7,
    cut: [
      [0.36, 0, 0.16, 0.33, 1, 0.25],
      [0, 0.1, 0.19, 0.7, 0.03, 0.12],
    ],
  },
  U: {
    w: 0.76,
    cut: [
      [0.12, 0, 0.24, 0.2, 0.86, 0.15],
      [0.14, 0.74, 0.14, 0.44, 0.97, 0.13],
      [0.38, 0.97, 0.12, 0.62, 0.7, 0.16],
      [0.62, 0.8, 0.15, 0.64, 0, 0.13],
    ],
  },
  Y: {
    w: 0.74,
    cut: [
      [0.1, 0, 0.23, 0.38, 0.56, 0.12],
      [0.66, 0, 0.12, 0.36, 0.56, 0.15],
      [0.37, 0.48, 0.14, 0.33, 1, 0.24],
    ],
  },
};

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const jag = (n: number) => hash(n) * 2 - 1;

const GAP = 0.07;
const SPACE = 0.34;

/**
 * Lägger ordet som en bana centrerad kring (0, 0), w brett och h högt. seed ger snittet dess form,
 * boil (heltal) får kanterna att darra. grow gör sista bokstaven större, som om den slagits dit efteråt; fat gör
 * alla kilar tjockare.
 */
export function cutWord(s: string, w: number, h: number, seed: number, boil: number, grow = 1, fat = 1): Path2D {
  const chars = [...s];
  const size = (i: number) => (i === chars.length - 1 ? grow : 1) * (1 + 0.1 * jag(seed + i * 9));
  const adv = chars.map((c, i) => (c === ' ' ? SPACE : (GLYPHS[c].w + GAP) * size(i)));
  const k = w / (adv.reduce((a, b) => a + b, 0) - GAP);
  const path = new Path2D();
  let pen = -w / 2;
  chars.forEach((c, i) => {
    if (c !== ' ') {
      const g = GLYPHS[c];
      const n = seed + i * 31;
      const sc = size(i);
      const a = 0.075 * jag(n + 1);
      const dy = 0.055 * jag(n + 2);
      const lean = 0.06 * jag(n + 3);
      // Bokstavens ruta → ordets: skala, luta, vrid kring mitten.
      const put = (x: number, y: number): [number, number] => {
        const u = (x - g.w / 2 + lean * (0.5 - y)) * sc;
        const v = (y - 0.5) * sc;
        return [pen + ((g.w / 2) * sc + u * Math.cos(a) - v * Math.sin(a) * 0.6) * k, (u * Math.sin(a) * 0.6 + v * Math.cos(a) + dy) * h];
      };
      g.cut.forEach(([x1, y1, a1, x2, y2, a2], j) => {
        const w1 = a1 * fat;
        const w2 = a2 * fat;
        const m = n + j * 17 + 100;
        const len = Math.hypot(x2 - x1, y2 - y1);
        const nx = -(y2 - y1) / len;
        const ny = (x2 - x1) / len;
        const e = (q: number) => 0.022 * jag(m + q) + 0.006 * jag(m + q + boil * 7);
        // Sex hörn: ändarna snedskurna, och ett hack mitt på varje långsida.
        const mid = 0.35 + 0.3 * hash(m + 9);
        const xm = x1 + (x2 - x1) * mid;
        const ym = y1 + (y2 - y1) * mid;
        const wm = w1 + (w2 - w1) * mid;
        const pts: [number, number][] = [
          [x1 + (nx * w1) / 2 + e(1), y1 + (ny * w1) / 2 + e(2)],
          [xm + (nx * wm) / 2 + e(3), ym + (ny * wm) / 2 + e(4)],
          [x2 + (nx * w2) / 2 + e(5), y2 + (ny * w2) / 2 + e(6)],
          [x2 - (nx * w2) / 2 + e(7), y2 - (ny * w2) / 2 + e(8)],
          [xm - (nx * wm) / 2 + e(10), ym - (ny * wm) / 2 + e(11)],
          [x1 - (nx * w1) / 2 + e(12), y1 - (ny * w1) / 2 + e(13)],
        ];
        // Samma varv för alla kilar, annars blir överlappen hål.
        pts.forEach(([x, y], q) => {
          const [px, py] = put(x, y);
          if (q) path.lineTo(px, py);
          else path.moveTo(px, py);
        });
        path.closePath();
      });
    }
    pen += adv[i] * k;
  });
  return path;
}

/** Vilka tecken som finns (testet kontrollerar att alla skyltar går att skriva). */
export const ALPHABET = new Set([...Object.keys(GLYPHS), ' ']);
