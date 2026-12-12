// Textskyltar: ett litet årtal och några ord, centrerat. Ritas i en 2D-canvas
// som filmpasset bränner in före tonkurvan (så att texten får glöd och korn).

import type { Shot } from './reel';
import { captionAlpha } from './timing';

export interface CaptionStyle {
  font: string;
  /** Lodrät mitt för skylten, andel av höjden uppifrån. */
  y: number;
  /** Textstorlek som andel av bildens bredd. */
  size: number;
  /** Bokstavsavstånd i em. */
  tracking: number;
}

function spaced(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, track: number) {
  // Canvas saknar pålitligt bokstavsavstånd i alla motorer: rita tecken för tecken.
  const widths = [...s].map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + track * Math.max(0, widths.length - 1);
  let cx = x - total / 2;
  [...s].forEach((ch, i) => {
    ctx.fillText(ch, cx, y);
    cx += widths[i] + track;
  });
}

export function drawCaptions(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, shots: readonly Shot[], st: CaptionStyle) {
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  for (const s of shots) {
    const c = s.caption;
    if (!c || t < s.start || t >= s.end) continue;
    const lt = t - s.start;
    const at = c.at ?? 0.25;
    const dur = c.dur ?? s.end - s.start - at;
    const a = captionAlpha(lt, at, dur);
    if (a <= 0.001) continue;
    const big = st.size * w;
    const y = st.y * h;
    // En mjuk mörk skugga gör texten läsbar även över ljusa bilder.
    ctx.shadowColor = `rgba(0,0,0,${0.55 * a})`;
    ctx.shadowBlur = big * 0.9;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    if (c.year) {
      ctx.font = `400 ${Math.round(big * 0.62)}px ${st.font}`;
      ctx.globalAlpha = 0.7;
      spaced(ctx, c.year, w / 2, y - big * 0.95, big * 0.62 * st.tracking * 1.6);
      ctx.globalAlpha = 1;
    }
    ctx.font = `400 ${Math.round(big)}px ${st.font}`;
    spaced(ctx, c.text, w / 2, y, big * st.tracking);
    ctx.shadowBlur = 0;
  }
}
