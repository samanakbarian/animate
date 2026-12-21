// Textlagret: kroken överst, en rad per klipp, och AI:ns skrivande markör.
// Allt är en ren funktion av t.

import { HOOK, LINES, TYPE } from './timeline';

const SANS = '"Inter", system-ui, sans-serif';
const MONO = '"JetBrains Mono", monospace';

const ramp = (t: number, a: number, b: number) => {
  const fin = Math.min(1, Math.max(0, (t - a) / 0.25));
  const fout = Math.min(1, Math.max(0, (b - t) / 0.2));
  return Math.min(fin, fout);
};

/** Radbryter text så att den ryms i maxW. */
function wrap(ctx: CanvasRenderingContext2D, s: string, maxW: number): string[] {
  const out: string[] = [];
  let cur = '';
  for (const word of s.split(' ')) {
    const next = cur ? `${cur} ${word}` : word;
    if (ctx.measureText(next).width > maxW && cur) {
      out.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

function block(ctx: CanvasRenderingContext2D, s: string, w: number, y: number, size: number, weight: number, a: number) {
  ctx.font = `${weight} ${Math.round(size)}px ${SANS}`;
  const lines = wrap(ctx, s, w * 0.86);
  const lh = size * 1.18;
  const y0 = y - ((lines.length - 1) * lh) / 2;
  // Som TikToks text: vit med svart kant och mjuk skugga, läsbar över allt.
  ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.16;
  ctx.strokeStyle = `rgba(0,0,0,${0.85 * a})`;
  ctx.shadowColor = `rgba(0,0,0,${0.5 * a})`;
  ctx.shadowBlur = size * 0.4;
  lines.forEach((l, i) => ctx.strokeText(l, w / 2, y0 + i * lh));
  ctx.shadowBlur = 0;
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  lines.forEach((l, i) => ctx.fillText(l, w / 2, y0 + i * lh));
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const s of HOOK.spans) {
    const a = ramp(t, s.start, s.end);
    if (a > 0) block(ctx, HOOK.text, w, h * 0.19, w * 0.074, 800, a);
  }
  for (const l of LINES) {
    const a = ramp(t, l.start, l.end);
    if (a > 0) block(ctx, l.text, w, h * 0.7, w * 0.084, 800, a);
  }

  if (t >= TYPE.start && t < TYPE.end) {
    const lt = t - TYPE.start;
    let shown = '';
    for (const p of TYPE.parts) {
      const n = Math.floor(Math.max(0, lt - p.at) * TYPE.cps);
      shown += p.text.slice(0, n);
    }
    const size = w * 0.062;
    ctx.font = `400 ${Math.round(size)}px ${MONO}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(235,240,235,1)';
    const x0 = w * 0.08;
    const rows = shown.split('\n');
    const y0 = h * 0.46;
    rows.forEach((r, i) => ctx.fillText(r, x0, y0 + i * size * 1.5));
    // Markören blinkar två gånger i sekunden.
    if (Math.floor(lt * 2) % 2 === 0 || shown.length < TYPE.parts.reduce((n, p) => n + p.text.length, 0)) {
      const last = rows[rows.length - 1];
      const cx = x0 + ctx.measureText(last).width + size * 0.08;
      const cy = y0 + (rows.length - 1) * size * 1.5;
      ctx.fillRect(cx, cy - size * 0.55, size * 0.55, size * 1.1);
    }
    ctx.textAlign = 'center';
  }
}
