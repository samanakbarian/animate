// Textlagret: klockan som står still, människans bubbla till höger och AI:ns rader till vänster.
// Allt är en ren funktion av t.

import { CPS, DURATION, SCREENS, type Message } from './timeline';

const SANS = '"Inter", system-ui, sans-serif';
const MONO = '"JetBrains Mono", monospace';

const clamp = (x: number) => Math.min(1, Math.max(0, x));

/** Så mycket av meddelandet som är skrivet vid lokal tid lt. */
export function typed(m: Message, lt: number): string {
  const n = Math.floor((lt - m.at) * CPS[m.who]) + 1;
  return lt < m.at ? '' : [...m.text].slice(0, n).join('');
}

function bubble(ctx: CanvasRenderingContext2D, w: number, y: number, s: string, a: number) {
  const size = w * 0.054;
  ctx.font = `500 ${Math.round(size)}px ${SANS}`;
  const padX = size * 0.7;
  const bw = ctx.measureText(s).width + padX * 2;
  const bh = size * 2.1;
  const right = w * 0.9;
  ctx.fillStyle = `rgba(58,60,68,${0.94 * a})`;
  ctx.beginPath();
  ctx.roundRect(right - bw, y - bh / 2, bw, bh, bh * 0.42);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  ctx.fillText(s, right - bw + padX, y + size * 0.04);
}

function aiLine(ctx: CanvasRenderingContext2D, w: number, y: number, s: string, cursor: boolean, a: number, size: number, plate: boolean) {
  ctx.font = `400 ${Math.round(size)}px ${MONO}`;
  ctx.textAlign = 'left';
  const x = w * 0.08;
  if (plate) {
    // Mörk platta bakom raden så att den går att läsa över ljusa ytor.
    ctx.fillStyle = `rgba(0,0,0,${0.62 * a})`;
    ctx.beginPath();
    ctx.roundRect(x - size * 0.5, y - size * 0.95, ctx.measureText(s).width + size * 1.6, size * 1.9, size * 0.35);
    ctx.fill();
  }
  ctx.shadowColor = `rgba(0,0,0,${0.9 * a})`;
  ctx.shadowBlur = size * 0.6;
  ctx.fillStyle = `rgba(222,240,232,${a})`;
  // Två lager ger en tätare skugga bakom texten.
  ctx.fillText(s, x, y);
  ctx.fillText(s, x, y);
  if (cursor) ctx.fillRect(x + ctx.measureText(s).width + size * 0.12, y - size * 0.55, size * 0.5, size * 1.1);
  ctx.shadowBlur = 0;
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const s = SCREENS.find((x) => t >= x.start && t < x.end);
  if (!s) return;
  const lt = t - s.start;
  const a = clamp((DURATION - 0.5 - t) / 0.8);
  if (a <= 0) return;
  ctx.textBaseline = 'middle';

  // Klockan.
  ctx.textAlign = 'center';
  ctx.shadowColor = `rgba(0,0,0,${0.7 * a})`;
  ctx.shadowBlur = w * 0.03;
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  ctx.font = `700 ${Math.round(w * 0.118)}px ${SANS}`;
  ctx.fillText(s.clock, w / 2, h * 0.165);
  if (s.year) {
    ctx.fillStyle = `rgba(255,255,255,${0.72 * a})`;
    ctx.font = `500 ${Math.round(w * 0.05)}px ${SANS}`;
    ctx.fillText(s.year, w / 2, h * 0.215);
  }
  ctx.shadowBlur = 0;

  // Chatten. På svart skärm står AI:n ensam, mitt i bilden.
  const size = w * (s.black ? 0.049 : 0.052);
  const y0 = h * (s.black ? 0.47 : 0.67);
  const step = h * (s.black ? 0.045 : 0.07);
  const blink = Math.floor(lt * 2) % 2 === 0;
  const lastAi = s.chat.reduce((n, m, i) => (m.who === 'ai' && lt >= m.at ? i : n), -1);
  s.chat.forEach((m, i) => {
    const text = typed(m, lt);
    const y = y0 + i * step;
    if (text && m.who === 'human') bubble(ctx, w, y, text, a);
    if (text && m.who === 'ai') aiLine(ctx, w, y, text, i === lastAi && (text.length < m.text.length || blink), a, size, !s.black);
  });
  // Innan den svarar står bara markören och väntar.
  if (s.black && lastAi < 0) aiLine(ctx, w, y0, '', blink, a, size, false);
}
