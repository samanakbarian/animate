// Textlagret: affischtryck som slås in på sångens ord. Bränns in före korn och glöd.
// En ren funktion av t. Kort och tider ligger i timeline.ts.

import { CARDS, START, type Card } from './timeline';

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const FONT = '"Anton", sans-serif';
const REF = 200;

function width(ctx: CanvasRenderingContext2D, s: string) {
  ctx.font = `400 ${REF}px ${FONT}`;
  return ctx.measureText(s).width / REF;
}

/** Ett ord centrerat i (x, y) så att det blir w brett; age = sekunder sedan det slogs in. */
function stamp(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, w: number, age: number, tall = 1, turn = 0) {
  if (age < 0) return;
  const size = w / width(ctx, s);
  const hit = 1 + 0.22 * Math.exp(-age * 16);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(hit, hit * tall);
  ctx.font = `400 ${size}px ${FONT}`;
  // Mörkt i botten så att ordet bär även på ljusa bilder, och ett snedtryck bredvid.
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = size * 0.16;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillText(s, size * 0.02, size * 0.02);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(232,228,214,0.95)';
  ctx.fillText(s, 0, 0);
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
  switch (c.kind) {
    case 'ord': {
      const cur = c.words.filter(([at]) => st >= at).at(-1);
      if (!cur) return;
      const last = cur === c.words.at(-1);
      stamp(ctx, cur[1], cx, h * 0.6, w * (last ? 0.9 : 0.5), st - cur[0], last ? 1.25 : 1);
      break;
    }
    case 'titel':
      stamp(ctx, 'KAPITALETS', cx, h * 0.575, w * 0.42, age);
      stamp(ctx, 'KARUSELL', cx, h * 0.71, w * 0.88, age - 0.42);
      break;
    case 'stora':
      stamp(ctx, 'TIO FÖR DE', cx, h * 0.54, w * 0.36, age);
      stamp(ctx, 'STORA', cx, h * 0.725, w * 0.94, st - c.big, 1.15);
      break;
    case 'sma':
      stamp(ctx, 'fem för de små', cx, h * 0.62, w * 0.34, age);
      break;
    case 'hoppa': {
      const s = st >= c.s;
      stamp(ctx, s ? 'HOPPAS' : 'HOPPA', cx, h * 0.6, w * 0.92, s ? st - c.s : age, s ? 1.5 : 1.25);
      stamp(ctx, 'PÅ KARUSELLEN', cx, h * 0.755, w * 0.5, st - c.sub);
      break;
    }
    case 'runt':
      for (let i = 0; i < 3; i++) {
        const a = age * (2.5 + 3.5 * age) + (i * Math.PI * 2) / 3;
        const r = w * 0.27;
        stamp(ctx, 'RUNT', cx + Math.sin(a) * r, h / 2 - Math.cos(a) * r, w * 0.4, age, 1, a);
      }
      break;
    case 'hoppas':
      ctx.globalAlpha = Math.min(1, age / 0.8);
      stamp(ctx, 'hoppas', cx, h * 0.72, w * 0.16, 9);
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
    g.addColorStop(1, 'rgba(0,0,0,0.62)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Trycket hoppar i filmluckan.
  const j = Math.floor(t * 12);
  ctx.translate((hash(j) - 0.5) * w * 0.007, (hash(j + 99) - 0.5) * w * 0.009);
  draw(ctx, w, h, c, st);
  ctx.restore();
  wear(ctx, w, h, t);
}
