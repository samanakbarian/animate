// Bildtexterna: vit penna på svart kartong, samma handstil hela vägen. En ren funktion av t.

import { CUES, FADE, PHOTO } from './timeline';

export const HAND = '"La Belle Aurore"';
const SIZE = 0.088;

const sstep = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Delar en för lång rad vid det mellanslag som ger jämnast rader. */
function rows(ctx: CanvasRenderingContext2D, s: string, max: number): string[] {
  if (ctx.measureText(s).width <= max) return [s];
  const words = s.split(' ');
  const cuts = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')]);
  const worst = (r: string[]) => Math.max(...r.map((x) => ctx.measureText(x).width));
  return cuts.sort((a, b) => worst(a) - worst(b))[0];
}

/** Hur länge pennan är i gång, beroende på textens längd. */
export const writing = (s: string) => 0.5 + s.length * 0.055;

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.textBaseline = 'alphabetic';
  for (const c of CUES) {
    if (!c.text || t < c.start + c.at! || t > c.start + c.d) continue;
    const size = w * SIZE * (c.id === 'sida' ? 1.35 : 1);
    ctx.font = `${size}px ${HAND}`;
    const last = c === CUES.at(-1);
    const alpha = last ? 1 : 1 - sstep(c.start + c.d - FADE - 0.3, c.start + c.d - FADE + 0.6, t);
    if (alpha <= 0) continue;
    const lines = rows(ctx, c.text, w * 0.86);
    const total = lines.reduce((s, r) => s + ctx.measureText(r).width, 0);
    // Pennans läge längs raderna, med mjuk kant.
    let pen = (total + w * 0.1) * Math.min(1, (t - c.start - c.at!) / writing(c.text));
    lines.forEach((row, i) => {
      const len = ctx.measureText(row).width;
      const x = (w - len) / 2;
      const y = h * (c.id === 'sida' ? PHOTO.y + 0.01 : PHOTO.y + PHOTO.h / 2 + 0.056) + i * size * 1.02;
      const g = ctx.createLinearGradient(x + pen - w * 0.1, 0, x + pen, 0);
      g.addColorStop(0, `rgba(226,222,212,${0.95 * alpha})`);
      g.addColorStop(1, 'rgba(226,222,212,0)');
      ctx.fillStyle = g;
      ctx.strokeStyle = g;
      ctx.lineWidth = w * 0.0016;
      if (pen > 0) {
        ctx.fillText(row, x, y);
        ctx.strokeText(row, x, y);
      }
      pen -= len;
    });
  }
}
