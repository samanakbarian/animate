// Textlagret: väckarklockans röda siffror, AI:ns rader i samma sken, och det hon skriver.
// Bränns in i filmen före korn och glöd, så att texten sitter i bilden. En ren funktion av t.

import { BEATS, type Line } from './timeline';

const HER = '"Courier Prime", monospace';
const LED = '"Doto", monospace';
/** Hennes tangenttryckningar per sekund, i snitt, och takten när hon suddar. */
const CPS = 13;
const DEL = 24;

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Mjukt brus i [-1, 1]. */
const noise = (t: number, seed: number) => {
  const i = Math.floor(t);
  const f = t - i;
  const u = f * f * (3 - 2 * f);
  return (hash(i + seed * 57) * (1 - u) + hash(i + 1 + seed * 57) * u) * 2 - 1;
};

/** Alla tangenttryckningar med tid och texten efteråt. Ojämn takt, som en hand. */
export function strokes(line: Line): { at: number; text: string }[] {
  if (line.text !== undefined) return [{ at: line.at, text: line.text }];
  const out: { at: number; text: string }[] = [];
  let t = line.at;
  let s = '';
  let n = 0;
  for (const k of line.keys ?? []) {
    t += k.wait;
    for (const ch of k.type ?? '') {
      s += ch;
      out.push({ at: t, text: s });
      t += (0.45 + 1.1 * hash(++n)) / CPS;
    }
    for (let i = 0; i < (k.del ?? 0); i++) {
      s = s.slice(0, -1);
      out.push({ at: t, text: s });
      t += 1 / DEL;
    }
  }
  return out;
}

/** Texten som syns vid lokal tid lt, eller null innan raden börjat. */
export function shown(line: Line, lt: number): string | null {
  let s: string | null = null;
  for (const k of strokes(line)) if (lt >= k.at) s = k.text;
  return s;
}

/** Vilka segment (a–g) som lyser för varje siffra. */
const SEG: Record<string, string> = { '0': 'abcdef', '3': 'abgcd', '7': 'abc' };

/** Sjusegmentssiffror med spöksegment, som på en billig väckarklocka. (x, y) är mitten. */
function led(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, s: string, a: number, colon: boolean) {
  const dw = width / 3.55;
  const dh = dw * 1.75;
  const th = dw * 0.17;
  ctx.save();
  ctx.translate(x, y);
  ctx.transform(1, 0, -0.09, 1, 0, 0);
  const on = `rgba(255,24,8,${a})`;
  const off = `rgba(120,16,8,${0.16 * a})`;
  const bar = (cx: number, cy: number, len: number, vert: boolean, lit: boolean) => {
    const g = len / 2 - th * 0.16;
    ctx.fillStyle = lit ? on : off;
    ctx.shadowColor = `rgba(255,30,10,${lit ? 0.9 * a : 0})`;
    ctx.shadowBlur = lit ? dw * 0.22 : 0;
    ctx.beginPath();
    const pts: [number, number][] = [
      [-g, 0],
      [-g + th / 2, -th / 2],
      [g - th / 2, -th / 2],
      [g, 0],
      [g - th / 2, th / 2],
      [-g + th / 2, th / 2],
    ];
    pts.forEach(([u, v], i) => {
      const [px, py] = vert ? [cx + v, cy + u] : [cx + u, cy + v];
      if (i) ctx.lineTo(px, py);
      else ctx.moveTo(px, py);
    });
    ctx.fill();
  };
  const [h, m] = s.split(':');
  const digits = [h, m[0], m[1]];
  const xs = [-width / 2 + dw / 2, -width / 2 + dw * 1.95, -width / 2 + dw * 3.05];
  digits.forEach((d, i) => {
    const lit = SEG[d];
    const w = dw * 0.82;
    const half = dh / 2;
    const q = xs[i];
    bar(q, -half, w, false, lit.includes('a'));
    bar(q + w / 2, -half / 2, half, true, lit.includes('b'));
    bar(q + w / 2, half / 2, half, true, lit.includes('c'));
    bar(q, half, w, false, lit.includes('d'));
    bar(q - w / 2, half / 2, half, true, lit.includes('e'));
    bar(q - w / 2, -half / 2, half, true, lit.includes('f'));
    bar(q, 0, w, false, lit.includes('g'));
  });
  ctx.fillStyle = colon ? on : off;
  for (const k of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(-width / 2 + dw * 1.23, (k * dh) / 4.6, th * 0.52, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.shadowBlur = 0;
}

/** Radbryter; '\n' i texten är tvingad radbrytning. */
function wrap(ctx: CanvasRenderingContext2D, s: string, maxW: number): string[] {
  return s.split('\n').flatMap((part) => {
    const out: string[] = [];
    let cur = '';
    for (const word of part.split(' ')) {
      const next = cur ? `${cur} ${word}` : word;
      if (cur && ctx.measureText(next).width > maxW) {
        out.push(cur);
        cur = word;
      } else cur = next;
    }
    out.push(cur);
    return out;
  });
}

function glowLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  lh: number,
  red: boolean,
  a: number,
  size: number,
) {
  // Mörk fläck bakom, sedan själva ljuset.
  ctx.shadowColor = `rgba(0,0,0,${0.95 * a})`;
  ctx.shadowBlur = size * 0.55;
  ctx.fillStyle = `rgba(0,0,0,${0.55 * a})`;
  for (let k = 0; k < 3; k++) lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
  ctx.shadowColor = red ? `rgba(255,30,10,${0.9 * a})` : `rgba(210,225,200,${0.35 * a})`;
  ctx.shadowBlur = size * (red ? 0.14 : 0.16);
  ctx.fillStyle = red ? `rgba(255,40,16,${a})` : `rgba(238,240,222,${a})`;
  if (red) {
    // Punkterna i typsnittet är små: en tunn kant gör dem till riktiga dioder.
    ctx.lineWidth = size * 0.035;
    ctx.strokeStyle = ctx.fillStyle;
    lines.forEach((l, i) => ctx.strokeText(l, x, y + i * lh));
  }
  for (let k = 0; k < (red ? 2 : 1); k++) lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
  ctx.shadowBlur = 0;
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const i = BEATS.findIndex((x) => t >= x.start && t < x.end);
  if (i < 0) return;
  const b = BEATS[i];
  const lt = t - b.start;
  // Rummet mörknar när AI:n svarar: nedifrån och upp, så att bara det röda ljuset blir kvar.
  if (b.ai && !b.black) {
    const k = Math.min(1, Math.max(0, (lt - b.ai[0].at + 0.12) / 0.3));
    if (k > 0) {
      const g = ctx.createLinearGradient(0, h * 0.35, 0, h * 0.68);
      g.addColorStop(0, `rgba(0,0,0,${0.3 * k})`);
      g.addColorStop(1, `rgba(0,0,0,${0.92 * k})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  }
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  // Samma ostadiga hand som bilden, men mindre.
  ctx.translate(w / 2 + noise(t * 1.1, 1) * w * 0.007, h / 2 + noise(t * 1.3, 2) * w * 0.008);
  ctx.rotate(noise(t * 0.6, 3) * 0.008);
  ctx.translate(-w / 2, -h / 2);

  // Klockan: lysdioder som sviktar.
  const dip = hash(Math.floor(t * 12)) > 0.93 ? 0.55 : 1;
  const a = (0.9 + 0.1 * noise(t * 9, 5)) * dip;
  const [lx, ly, lw] = b.led;
  led(ctx, lx * w, ly * h, lw * w, b.clock, a, Math.floor(t * 1.5) % 2 === 0);
  const ys = w * 0.05;
  ctx.font = `900 ${Math.round(ys)}px ${LED}`;
  ctx.textAlign = 'center';
  if (b.year) glowLines(ctx, [b.year], lx * w, ly * h + lw * w * 0.25 + ys * 1.35, 0, true, 0.8 * a, ys);
  ctx.textAlign = 'left';

  // Det hon skriver.
  if (b.her) {
    const s = shown(b.her, lt);
    const size = w * 0.075;
    ctx.font = `700 ${Math.round(size)}px ${HER}`;
    const red = !!b.possessed;
    const text = s ?? '';
    const caret = Math.floor(lt * 2.2) % 2 === 0 || (s !== null && strokes(b.her).some((k) => Math.abs(lt - k.at) < 0.12));
    const lines = wrap(ctx, text, w * 0.76);
    const x = w * 0.09;
    const y = h * (red ? 0.66 : 0.565);
    glowLines(ctx, lines, x, y, size * 1.12, red, 1, size);
    if (caret) {
      const last = lines[lines.length - 1];
      ctx.fillRect(x + ctx.measureText(last).width + size * 0.08, y + (lines.length - 1) * size * 1.12 - size * 0.5, size * 0.09, size);
    }
  }

  // AI:n: står där på en gång.
  const size = w * 0.086;
  ctx.font = `900 ${Math.round(size)}px ${LED}`;
  let y = h * (b.black ? 0.65 : 0.69);
  for (const l of b.ai ?? []) {
    const s = shown(l, lt);
    if (s === null) break;
    // Två svaga försök innan dioderna tänds helt.
    const u = lt - l.at;
    const on = u < 0.04 ? 0.5 : u < 0.1 ? 0.12 : 1;
    const lines = wrap(ctx, s, w * 0.84);
    glowLines(ctx, lines, w * 0.09, y, size * 1.15, true, on * a, size);
    y += (lines.length + 0.35) * size * 1.15;
  }
  ctx.restore();
}
