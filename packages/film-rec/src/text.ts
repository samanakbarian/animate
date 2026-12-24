// Kamerans egen text: datum, klocka, räknare, rutor och de få raderna. Bränns in på bandet.
// En ren funktion av t. Allt innehåll ligger i timeline.ts.

import { GLYPHS } from './glyphs';
import { CUES, EARTH, PIC, RATIO, camera, earthPeople, type Box, type Cue } from './timeline';

const WHITE = 'rgba(240,242,236,1)';
const RED = 'rgba(236,18,14,1)';

/** Skriver s med vänster överkant i (x, y); u = en punkts bredd. Diagonaler rundas av med halva punkter. */
function put(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, u: number, color = WHITE) {
  const v = u * 1.3;
  const path = new Path2D();
  [...s].forEach((c, i) => {
    const g = GLYPHS[c];
    const on = (r: number, b: number) => r >= 0 && r < 7 && b >= 0 && b < 5 && ((g[r] >> (4 - b)) & 1) === 1;
    for (let r = 0; r < 7; r++)
      for (let b = 0; b < 5; b++) {
        const px = x + (i * 6 + b) * u;
        const py = y + r * v;
        if (on(r, b)) path.rect(px, py, u * 1.04, v * 1.04);
        else
          for (const [dx, dy] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ])
            if (on(r, b + dx) && on(r + dy, b) && !on(r + dy, b + dx))
              path.rect(px + (dx > 0 ? u / 2 : 0), py + (dy > 0 ? v / 2 : 0), u * 0.52, v * 0.52);
      }
  });
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.translate(u * 0.9, u * 0.9);
  ctx.fill(path);
  ctx.translate(-u * 0.9, -u * 0.9);
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = u * 2;
  ctx.fillStyle = color;
  ctx.fill(path);
  ctx.restore();
}
const width = (s: string, u: number) => (s.length * 6 - 1) * u;

const at = (t: number, keys: Box['keys'], f: number) => {
  const i = keys.findIndex((k) => k[0] >= f);
  if (i <= 0) return keys.at(i === 0 ? 0 : -1)!.slice(1);
  const [a, b] = [keys[i - 1], keys[i]];
  const u = (f - a[0]) / (b[0] - a[0]);
  return a.slice(1).map((n, j) => n + (b[j + 1] - n) * u);
};

function label(b: Box, u: number): string {
  const i = b.label.filter((l) => u >= l[0]).length - 1;
  if (i < 0) return '';
  const [t0, word, a] = b.label[i];
  if (a < 0) return word;
  const next = b.label[i + 1];
  const n = next ? a + ((next[2] - a) * (u - t0)) / (next[0] - t0) : a;
  return `${word} ${Math.round(n)}%`;
}

/** Rutan snäpper in från att ha varit för stor, och hörnen är det enda som ritas. */
function box(ctx: CanvasRenderingContext2D, w: number, h: number, c: Cue, b: Box, t: number) {
  const age = t - c.start - b.at;
  if (age < 0) return;
  // Uppdateras tolv gånger i sekunden: kameran tänker lite långsammare än den ser.
  const seen = c.start + Math.floor((t - c.start) * 12) / 12;
  const [bx, by, bw, bh] = at(t, b.keys, (c.from ?? 1) + (seen - c.start) * 24 * (c.speed ?? 1));
  const k = camera(c, seen);
  const ta = RATIO[c.dir ?? ''] ?? 16 / 9;
  const s = PIC.h * k.z;
  const grow = 1 + 0.7 * Math.exp(-age * 9);
  const pw = bw * s * h * ta * grow;
  const ph = bh * s * h * grow;
  const px = w / 2 + (bx - k.x) * s * h * ta;
  const py = PIC.y * h + (by - k.y) * s * h;
  const [x0, y0, x1, y1] = [px - pw / 2, py - ph / 2, px + pw / 2, py + ph / 2];
  const color = b.red ? RED : WHITE;
  const arm = Math.min(pw, ph) * 0.24;
  ctx.save();
  // Rutan ritas aldrig genom räknaren, REC eller datumet.
  const clear = new Path2D();
  const deep = c.dir === 'jorden' ? 0.225 : 0.185;
  clear.rect(0, h * deep, w, h * (0.85 - deep));
  if (c.people) clear.rect(w * 0.7, h * 0.12, w * 0.3, h * 0.07);
  ctx.clip(clear);
  const path = new Path2D();
  for (const [x, y, dx, dy] of [
    [x0, y0, 1, 1],
    [x1, y0, -1, 1],
    [x0, y1, 1, -1],
    [x1, y1, -1, -1],
  ]) {
    path.moveTo(x + dx * arm, y);
    path.lineTo(x, y);
    path.lineTo(x, y + dy * arm);
  }
  ctx.lineWidth = w * 0.011;
  ctx.strokeStyle = 'rgba(0,0,0,0.6)';
  ctx.stroke(path);
  ctx.lineWidth = w * 0.0065;
  ctx.strokeStyle = color;
  ctx.stroke(path);
  ctx.restore();
  const text = label(b, t - c.start);
  if (!text) return;
  const u = w * 0.0052;
  const lx = Math.min(w * 0.95 - width(text, u), Math.max(w * 0.05, x0));
  // Etiketten över rutan, men aldrig ovanpå räknaren.
  const above = y0 - u * 13;
  const below = y1 + u * 4;
  const inside = Math.max(y0, h * 0.2) + u * 4;
  put(
    ctx,
    text,
    inside > 0 && above <= h * 0.215 && below > h * 0.83 ? lx + u * 4 : lx,
    above > h * 0.215 ? above : below > h * 0.83 ? inside : below,
    u,
    color,
  );
}

const two = (n: number) => String(n).padStart(2, '0');

function status(ctx: CanvasRenderingContext2D, w: number, h: number, c: Cue, t: number) {
  const u = w * 0.0058;
  const earth = c.dir === 'jorden';
  const top = h * 0.095;
  if (Math.floor(t * 1.5) % 2 === 0) {
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(w * 0.93 - width('REC', u) - u * 6, top + u * 4.6, u * 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  put(ctx, 'REC', w * 0.93 - width('REC', u), top, u);
  // Klockan går under hela bandet, hoppar när hon sover, och åren rusar fram när bilden når jorden.
  const after = CUES.find((x) => x.id === 'ler')!.start;
  const nap = CUES.find((x) => x.id === 'svart')!;
  const jump = t < nap.start ? 0 : t < after ? Math.floor(((t - nap.start) / nap.d) * 60) : 60;
  const s = 3 * 3600 + 5 * 60 + 41 + Math.floor(t) + jump;
  const year = earth ? Math.min(2026, 1987 + Math.floor((t - c.start) * 26)) : 1987;
  put(ctx, earth ? `${year}` : `AUG 14 ${year}`, w * 0.07, h * 0.862, u);
  const clock = `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  if (!earth) put(ctx, clock, w * 0.93 - width(clock, u), h * 0.862, u);
}

function counter(ctx: CanvasRenderingContext2D, w: number, h: number, c: Cue, t: number) {
  const x = w * 0.07;
  const y = h * 0.128;
  if (c.dir === 'jorden') {
    if (t < EARTH.from + EARTH.lock) return;
    put(ctx, 'PEOPLE:', x, y, w * 0.0085);
    const n = String(earthPeople(t)).replace(/\B(?=(\d{3})+$)/g, ' ');
    put(ctx, n, x, y + w * 0.105, w * 0.0112, t > EARTH.from + EARTH.fall ? RED : WHITE);
    return;
  }
  const i = (c.people ?? []).filter((p) => t - c.start >= p[0]).length - 1;
  if (i < 0) return;
  const [when, n] = c.people![i];
  const age = t - c.start - when;
  // Ett nytt tal slås in stort och rött och lugnar sig.
  const fresh = when > 0 ? Math.exp(-age * 5) : 0;
  put(ctx, `PEOPLE: ${n}`, x, y, w * (0.0112 + 0.0035 * fresh), when > 0 && age < 0.7 && c.id !== 'grupp' ? RED : WHITE);
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const c = CUES.filter((x) => t >= x.start).at(-1)!;
  for (const b of c.boxes ?? []) box(ctx, w, h, c, b, t);
  status(ctx, w, h, c, t);
  counter(ctx, w, h, c, t);
  const l = c.lines?.find(([a, b]) => t - c.start >= a && t - c.start < b);
  if (!l) return;
  const u = w * 0.0118;
  l[2].forEach((row, i) => put(ctx, row, w * 0.07, h * (c.id === 'svart' ? 0.44 : 0.705) + i * u * 12.5, u));
}
