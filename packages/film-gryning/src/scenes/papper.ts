// Matte-OS: ett papper under en lampa, ett bevis skrivs rad för rad. Ingen hand, bara bläcket.
import type { SceneDef, Shot } from '@nastasteg/lumen/reel';

const PROOF = [
  'Låt  n ≥ 1  och anta motsatsen.',
  'Då finns  a, b  med  a² + b² ≡ 3 (mod 4).',
  'Men kvadrater är  0  eller  1 (mod 4),',
  'så  a² + b² ∈ {0, 1, 2} (mod 4).',
  'Motsägelse.                          ∎',
];

export const papper: SceneDef = {
  layer: {
    w: 1024,
    h: 1024,
    draw(ctx: CanvasRenderingContext2D, t: number, _shot: Shot) {
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 400 46px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#fff';
      let left = Math.floor(t * 40 + 40);
      PROOF.forEach((line, i) => {
        if (left <= 0) return;
        ctx.fillText(line.slice(0, left), 120, 330 + i * 80);
        left -= line.length;
      });
    },
  },
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float z = 1.0 / (0.85 - p.y * 0.7);
  vec2 w = rot(-0.12) * vec2(p.x * z, (p.y + 0.02) * z * 1.35);
  vec2 suv = w / 0.75 + vec2(0.62, 0.5);
  float inside = step(0.0, suv.x) * step(suv.x, 1.0) * step(0.0, suv.y) * step(suv.y, 1.0);
  float lamp = exp(-length(w - vec2(0.02, 0.0)) * 4.5);
  vec3 desk = vec3(0.05, 0.03, 0.018) * (0.7 + 0.4 * fbm3(vec2(w.x * 3.0, w.y * 30.0)));
  vec3 paper = vec3(0.55, 0.50, 0.42) * (0.92 + 0.08 * fbm3(suv * 40.0));
  float lod = clamp(abs(z - 1.25) * 1.5, 0.0, 4.0);
  float ink = textureLod(uTex1, suv, lod).a;
  vec3 surf = mix(desk, mix(paper, vec3(0.05, 0.05, 0.09), ink * 0.85), inside);
  return surf * (0.02 + 1.2 * lamp);
}
`,
};
