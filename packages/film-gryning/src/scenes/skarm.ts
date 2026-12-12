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

export const skarm: SceneDef = {
  layer: {
    w: 1024,
    h: 1024,
    draw(ctx: CanvasRenderingContext2D, t: number, shot: Shot) {
      const lineH = 34;
      // Rullar uppåt och bromsar in så att satsen hamnar i skärpan mot slutet.
      const dur = shot.end - shot.start;
      const k = Math.min(1, t / dur);
      const ease = 1 - Math.pow(1 - k, 2.2);
      // Skärpan ligger runt canvas-y ≈ 330. Satsen (rad 22) glider in där mot slutet.
      const focusY = 330;
      const y0 = focusY - ease * 22 * lineH;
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
      // Markören.
      if (Math.floor(t * 2) % 2 === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.fillRect(60, y0 + LEAN_LINES.length * lineH - 14, 14, 28);
      }
    },
  },
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ang = uP.x + 0.05 * uK;
  vec3 ro = vec3(0.0, 0.0, -1.0);
  vec3 rd = normalize(vec3(p * 0.95, 1.0));
  vec3 n = vec3(sin(ang), 0.0, -cos(ang));
  vec3 c0 = vec3(0.0, -0.33, 0.15 - 0.05 * uK);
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
