// Textlagret: klippta bokstäver (letters.ts) som slås in på sångens ord. Bränns in före korn och glöd.
// En ren funktion av t. Kort och tider ligger i timeline.ts.

import { cutWord } from './letters';
import { CARDS, KORT, START, type Card } from './timeline';

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Ett ord centrerat i (x, y), w brett och h högt; age = sekunder sedan det slogs in. */
function stamp(
  ctx: CanvasRenderingContext2D,
  s: string,
  x: number,
  y: number,
  w: number,
  h: number,
  age: number,
  seed: number,
  { turn = 0, grow = 1, fat = 1 } = {},
) {
  if (age < 0) return;
  const hit = 1 + 0.22 * Math.exp(-age * 16);
  const word = cutWord(s, w, h, seed, Math.floor(Math.min(age, 50) * 7), grow, fat);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(hit, hit);
  // Mörkt i botten så att ordet bär även på ljusa bilder.
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = h * 0.14;
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.fill(word);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(232,228,214,0.96)';
  ctx.fill(word);
  ctx.restore();
}

/** Nöter hål i trycket: fläckar och repor, nya åtta gånger i sekunden. */
function wear(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const seed = Math.floor(t * 8) * 13;
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 420; i++) {
    // Två tredjedelar av fläckarna sitter kvar i trycket, resten byts.
    const k = i * 7 + (i % 3 ? 0 : seed);
    ctx.globalAlpha = 0.35 + 0.6 * hash(k + 3);
    ctx.beginPath();
    const r = w * (0.0008 + 0.0052 * hash(k + 2) ** 4);
    ctx.ellipse(hash(k) * w, hash(k + 1) * h, r * (1 + 2 * hash(k + 4)), r, hash(k + 5) * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.8;
  for (let i = 0; i < 5; i++) ctx.fillRect(hash(seed + i * 5) * w, 0, w * 0.0014, h);
  ctx.restore();
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, c: Card, st: number) {
  const age = st - c.at;
  const cx = w / 2;
  // Varje skylt får sitt eget snitt.
  const n = Math.round(c.at * 10);
  switch (c.kind) {
    case 'titel':
      stamp(ctx, 'KARUSELLEN', cx, h * 0.69, w * 0.9, h * 0.13, age, n, { fat: 1.2 });
      break;
    case 'ord': {
      const cur = c.words.filter(([at]) => st >= at).at(-1);
      if (!cur) return;
      const last = cur === c.words.at(-1);
      stamp(ctx, cur[1], cx, h * 0.62, w * (last ? 0.86 : 0.5), h * (last ? 0.24 : 0.12), st - cur[0], n, { fat: last ? 1.3 : 1.1 });
      break;
    }
    case 'stora':
      stamp(ctx, 'TIO FÖR DE', cx, h * 0.53, w * 0.42, h * 0.04, age, n);
      stamp(ctx, 'STORA', cx, h * 0.705, w * 0.93, h * 0.25, st - c.big, n + 5, { fat: 1.5 });
      break;
    case 'sma':
      stamp(ctx, 'FEM FÖR DE SMÅ', cx, h * 0.62, w * 0.34, h * 0.021, age, n);
      break;
    case 'hoppa': {
      const s = st >= c.s;
      // S:et slås dit för stort, så att de andra får maka på sig.
      stamp(ctx, s ? 'HOPPAS' : 'HOPPA', cx, h * 0.6, w * 0.9, h * 0.2, s ? st - c.s : age, n, {
        grow: s ? 1.35 : 1,
        fat: 1.25,
      });
      stamp(ctx, 'PÅ KARUSELLEN', cx, h * 0.765, w * 0.54, h * 0.036, st - c.sub, n + 5);
      break;
    }
    case 'runt':
      for (let i = 0; i < 3; i++) {
        const a = age * (2.5 + 3.5 * age) + (i * Math.PI * 2) / 3;
        const r = w * 0.27;
        const at = [cx + Math.sin(a) * r, h / 2 - Math.cos(a) * r];
        stamp(ctx, 'RUNT', at[0], at[1], w * 0.42, h * 0.1, age, n + i, { turn: a, fat: 1.2 });
      }
      break;
    case 'hoppas':
      ctx.globalAlpha = Math.min(1, age / 0.8);
      stamp(ctx, 'HOPPAS', cx, h * 0.72, w * 0.2, h * 0.028, age + 1, n);
      ctx.globalAlpha = 1;
      break;
  }
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const st = t + START;
  const c = CARDS.find((x) => st >= x.at && st < x.to);
  if (!c) return;
  // Bilden sjunker undan bakom orden.
  if (c.kind !== 'hoppas') {
    const g = ctx.createLinearGradient(0, h * 0.25, 0, h * 0.55);
    g.addColorStop(0, 'rgba(0,0,0,0.12)');
    // Titeln i kortversionen ligger på en nästan vit bild och behöver mer mörker.
    g.addColorStop(1, `rgba(0,0,0,${KORT && c.kind === 'titel' ? 0.88 : 0.62})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.save();
  // Trycket hoppar i filmluckan.
  const j = Math.floor(t * 12);
  ctx.translate((hash(j) - 0.5) * w * 0.007, (hash(j + 99) - 0.5) * w * 0.009);
  draw(ctx, w, h, c, st);
  ctx.restore();
  wear(ctx, w, h, t);
}
