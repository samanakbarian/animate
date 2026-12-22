// Två röster: loggboken i blytyp, och farkostens överlägg (djupet och hälsningen på slutet). Bränns in före korn och glöd.
// En ren funktion av t. Tider och text ligger i timeline.ts, tecknen i glyphs.ts.

import { GLYPHS } from './glyphs';
import { BOTTOM, DARK, HELLO, LINES, SURFACE, TURN, depthAt, type Line } from './timeline';

export const LOG_FONT = '"IM Fell DW Pica", serif';

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const RATIO = 1.45; // punkterna är högre än de är breda
const CPS = 26;

/** Skriver en rad med vänster överkant i (x, y); u = en punkts bredd. */
function put(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, u: number) {
  const v = u * RATIO;
  const path = new Path2D();
  [...s].forEach((c, i) => {
    GLYPHS[c].forEach((bits, r) => {
      for (let b = 0; b < 5; b++) {
        if (!((bits >> (4 - b)) & 1)) continue;
        // Punkterna flyter ihop i sidled men lämnar en springa mellan bildraderna.
        path.rect(x + (i * 6 + b) * u, y + r * v, u * 1.2, v * 0.88);
      }
    });
  });
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.85)';
  ctx.lineWidth = u * 2;
  ctx.stroke(path);
  // Eftersläpning åt höger, som i en sliten kabel.
  ctx.fillStyle = 'rgba(170,215,200,0.12)';
  ctx.translate(u * 1.1, 0);
  ctx.fill(path);
  ctx.translate(-u * 1.1, 0);
  ctx.fillStyle = 'rgba(240,248,236,1)';
  ctx.fill(path);
  ctx.restore();
}

const width = (s: string, u: number) => (s.length * 6 - 1) * u;

function meter(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const d = String(depthAt(t));
  const s = `${d.length > 3 ? `${d.slice(0, -3)} ${d.slice(-3)}` : d} M`;
  // På väg upp växer siffran tills den fyller bilden. Vid ytan är den liten igen.
  const up = t >= TURN && t < SURFACE ? (t - TURN) / (SURFACE - TURN) : 0;
  const u = w * (0.0115 + 0.0075 * up);
  const y = h * (0.15 + 0.25 * up ** 1.5);
  // Mätaren hackar när något tittar tillbaka, och är borta en stund i mörkret.
  if (t > BOTTOM && t < DARK && hash(Math.floor(t * 10)) > 0.8) return;
  if (t >= DARK && t < DARK + 0.6) return;
  put(ctx, s, w * 0.085 + (w * 0.83 - width(s, u)) * 0.5 * up, y, u);
}

/** En mening ur loggboken: gammal blytyp, hela på en gång, så att den hinner läsas. */
function log(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, l: Line) {
  const k = Math.min(1, (t - l.at) / 0.3);
  const top = l.y ?? 0.6;
  ctx.save();
  ctx.globalAlpha = k;
  // Bilden sjunker undan bakom raderna, så att de går att läsa även mot det lampan träffar.
  const g = ctx.createLinearGradient(0, h * (top - 0.1), 0, h * (top + 0.24));
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(0.3, 'rgba(0,0,0,0.6)');
  g.addColorStop(0.75, 'rgba(0,0,0,0.6)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, h * (top - 0.1), w, h * 0.34);
  const size = w * 0.089;
  ctx.font = `${size}px ${LOG_FONT}`;
  ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = size * 0.3;
  ctx.fillStyle = 'rgba(244,240,224,1)';
  l.rows.forEach((row, i) => ctx.fillText(row, w * 0.085, h * top + size * (0.8 + i * 1.1)));
  ctx.restore();
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  meter(ctx, w, h, t);
  const l = LINES.find((x) => t >= x.at && t < x.to);
  if (l) log(ctx, w, h, t, l);
  if (t < HELLO.at) return;
  const u = w * 0.0088;
  let left = Math.floor((t - HELLO.at) * CPS) + 1;
  HELLO.rows.forEach((row, i) => {
    if (left > 0) put(ctx, row.slice(0, left), w * 0.085, h * 0.6 + i * u * RATIO * 10.5, u);
    left -= row.length;
  });
}
