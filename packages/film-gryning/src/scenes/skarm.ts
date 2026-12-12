// En skärm i ett mörkt rum, sedd snett från sidan och nära. Text rullar uppåt;
// skärpan ligger på mitten och resten flyter ut. Skärmens kalla ljus mot filmens värme.
// Texten ritas i ett 2D-lager (uTex1) av `layer.draw`. uP: x = vinkel, y = skärpeavstånd.
import type { SceneDef, Shot } from '@nastasteg/lumen/reel';

/** Illustrativ Lean-kod. Definitionen av RiemannHypothesis är den i Mathlib; resten är stämning. */
export const LEAN_LINES = [
  'import Mathlib.NumberTheory.LSeries.RiemannZeta',
  '',
  'open Complex',
  '',
  '/-- Varje icke-trivialt nollställe ligger på linjen Re s = 1/2. -/',
  'def RiemannHypothesis : Prop :=',
  '  ∀ (s : ℂ) (_ : riemannZeta s = 0)',
  '    (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1),',
  '    s.re = 1 / 2',
  '',
  'lemma zeta_ne_zero_of_one_lt_re {s : ℂ} (hs : 1 < s.re) :',
  '    riemannZeta s ≠ 0 := by',
  '  exact riemannZeta_ne_zero_of_one_lt_re hs',
  '',
  'lemma critical_strip {s : ℂ} (h : riemannZeta s = 0)',
  '    (ht : ¬∃ n : ℕ, s = -2 * (n + 1)) : 0 < s.re ∧ s.re < 1 := by',
  '  constructor',
  '  · by_contra hle; push_neg at hle',
  '    exact absurd h (zeta_ne_zero_left hle ht)',
  '  · by_contra hge; push_neg at hge',
  '    exact absurd h (zeta_ne_zero_right hge)',
  '',
  'theorem riemann_hypothesis : RiemannHypothesis := by',
  '  intro s hs htriv hne',
  '  obtain ⟨h0, h1⟩ := critical_strip hs htriv',
  '  have key := spectral_symmetry hs h0 h1',
  '  nlinarith [key.1, key.2, sq_nonneg (s.re - 1 / 2)]',
  '',
  '-- inga mål kvar',
];

function drawLean(ctx: CanvasRenderingContext2D, t: number, k: number) {
  const lineH = 34;
  // Rullar uppåt och bromsar in så att satsen (rad 22) hamnar i skärpan (canvas-y ≈ 330) mot slutet.
  const ease = 1 - Math.pow(1 - k, 2.2);
  const y0 = 330 - ease * 22 * lineH;
  ctx.font = '400 24px "IBM Plex Mono", monospace';
  ctx.textBaseline = 'middle';
  LEAN_LINES.forEach((line, i) => {
    const y = y0 + i * lineH;
    if (y < -40 || y > 1064) return;
    const isThm = line.startsWith('theorem');
    const isDone = line.startsWith('-- inga');
    let a = line.startsWith('--') || line.startsWith('/--') ? 0.45 : 0.85;
    if (isThm) a = 1;
    if (isDone) a = 0.9 * Math.min(1, Math.max(0, (k - 0.75) / 0.12));
    ctx.fillStyle = isDone ? `rgba(150,255,170,${a})` : `rgba(255,255,255,${a})`;
    ctx.fillText(line, 60, y);
  });
  if (Math.floor(t * 2) % 2 === 0) {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillRect(60, y0 + LEAN_LINES.length * lineH - 14, 14, 28);
  }
}

const CHAT = [
  'Hur fungerar en språkmodell?',
  '',
  'En språkmodell gissar nästa ord i en text.',
  'Den har läst väldigt mycket text och lärt sig',
  'vilka ord som brukar följa på vilka. När du',
  'ställer en fråga skriver den ett svar, ett ord',
  'i taget, där varje ord väljs utifrån allt som',
  'kommit före.',
];

function drawChat(ctx: CanvasRenderingContext2D, t: number) {
  ctx.textBaseline = 'middle';
  ctx.font = '400 30px "IBM Plex Mono", monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillText(CHAT[0], 300, 250);
  // Svaret skrivs fram tecken för tecken.
  let left = Math.floor(t * 55);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  let y = 330;
  const x = 300;
  for (const line of CHAT.slice(2)) {
    if (left <= 0) break;
    const part = line.slice(0, left);
    ctx.fillText(part, x, y);
    left -= line.length;
    if (left <= 0) ctx.fillRect(x + ctx.measureText(part).width + 4, y - 15, 15, 30);
    y += 44;
  }
}

function drawList(ctx: CanvasRenderingContext2D, t: number, k: number) {
  ctx.textBaseline = 'middle';
  ctx.font = '400 26px "IBM Plex Mono", monospace';
  const lineH = 40;
  const y0 = 330 - k * 12 * lineH;
  for (let i = 0; i < 30; i++) {
    const y = y0 + i * lineH;
    if (y < -40 || y > 1064) continue;
    const n = 1000 + ((i * 7919) % 97) * 11 + i;
    const solved = i < 4 + t * 6;
    ctx.fillStyle = `rgba(255,255,255,${solved ? 0.85 : 0.35})`;
    ctx.fillText(`Erdős #${n}`, 300, y);
    ctx.fillText(solved ? 'löst' : 'öppet', 650, y);
    if (solved) {
      ctx.fillStyle = 'rgba(150,255,170,0.9)';
      ctx.fillText('✓', 610, y);
    }
  }
}

function drawCode(ctx: CanvasRenderingContext2D, t: number) {
  ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono", monospace';
  const words = ['agent', 'plan', 'run', 'tool', 'call', 'await', 'result', 'step', 'think', 'map', 'reduce', 'eval'];
  const y0 = 600 - t * 900;
  for (let i = 0; i < 60; i++) {
    const y = y0 + i * 30;
    if (y < -30 || y > 1054) continue;
    let line = ' '.repeat((i * 3) % 12);
    for (let j = 0; j < 1 + ((i * 5) % 5); j++) line += words[(i * 7 + j * 3) % words.length] + (j % 2 ? '(' : '.');
    ctx.fillStyle = `rgba(255,255,255,${0.4 + ((i * 13) % 5) * 0.12})`;
    ctx.fillText(line, 60, y);
  }
}

/** Träningslogg: ett nätverk lär sig känna igen bilder, felet sjunker och träffsäkerheten stiger. */
function drawTrain(ctx: CanvasRenderingContext2D, t: number) {
  ctx.textBaseline = 'middle';
  ctx.font = '400 26px "IBM Plex Mono", monospace';
  const lineH = 38;
  const shown = Math.floor(4 + t * 9);
  const y0 = 330 - Math.max(0, shown - 6) * lineH;
  for (let i = 0; i < shown; i++) {
    const y = y0 + i * lineH;
    if (y < -40 || y > 1064) continue;
    const loss = 2.3 * Math.exp(-i * 0.16) + 0.08 + ((i * 37) % 7) * 0.004;
    const acc = 100 * (1 - Math.exp(-i * 0.13)) * 0.84 + 10;
    ctx.fillStyle = `rgba(255,255,255,${i === shown - 1 ? 0.95 : 0.6})`;
    ctx.fillText(`epok ${String(i + 1).padStart(2, ' ')}   fel ${loss.toFixed(3)}   rätt ${acc.toFixed(1)} %`, 300, y);
  }
}

export const skarm: SceneDef = {
  layer: {
    w: 1024,
    h: 1024,
    draw(ctx: CanvasRenderingContext2D, t: number, shot: Shot) {
      const mode = shot.params?.[2] ?? 0;
      const k = Math.min(1, t / (shot.end - shot.start));
      if (mode === 1) return drawChat(ctx, t);
      if (mode === 2) return drawList(ctx, t, k);
      if (mode === 3) return drawCode(ctx, t);
      if (mode === 4) return drawTrain(ctx, t);
      drawLean(ctx, t, k);
    },
  },
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ang = uP.x + 0.05 * uK;
  vec3 ro = vec3(0.0, 0.0, -1.0);
  vec3 rd = normalize(vec3(p * 0.95, 1.0));
  vec3 n = vec3(sin(ang), 0.0, -cos(ang));
  vec3 c0 = vec3(0.0, -0.08, 0.15 - 0.05 * uK);
  float tt = dot(c0 - ro, n) / dot(rd, n);
  vec3 hit = ro + rd * tt;
  vec3 ax = vec3(cos(ang), 0.0, sin(ang));
  vec2 sc = vec2(dot(hit - c0, ax), hit.y - c0.y);
  vec2 suv = sc / 0.9 + vec2(0.62, 0.5);

  // Skärpedjup: oskärpa växer med avståndet från fokus.
  float lod = clamp(abs(tt - uP.y) * 9.0, 0.0, 5.0);
  float txt = textureLod(uTex1, suv, lod).a;
  vec3 tc = textureLod(uTex1, suv, lod).rgb;
  float inside = step(0.0, suv.x) * step(suv.x, 1.0) * step(0.0, suv.y) * step(suv.y, 1.0);

  vec3 glass = vec3(0.010, 0.015, 0.026) * (0.8 + 0.4 * fbm3(suv * 3.0));
  // Fina pixelrader på nära håll.
  float rows = 0.85 + 0.15 * sin(suv.y * 1024.0 * PI / 2.0);
  vec3 col = (glass + vec3(0.55, 0.72, 1.0) * tc * txt * 2.2 * rows) * inside;
  // Kanten på skärmen och rummet runt: kallt spill.
  float edge = max(max(-suv.x, suv.x - 1.0), max(-suv.y, suv.y - 1.0));
  col += vec3(0.05, 0.07, 0.11) * exp(-max(edge, 0.0) * 6.0) * (1.0 - inside) * 0.6;
  // Spegling av ljus i glaset.
  col += vec3(0.04, 0.035, 0.03) * smoothstep(0.4, 0.0, abs(suv.x - 0.15 - suv.y * 0.3)) * inside;
  return col;
}
`,
};
