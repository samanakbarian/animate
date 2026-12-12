// AlphaGo: ett gobräde i lågt lampljus. Mitt i tagningen läggs en sten – drag 37.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const go: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float z = 1.0 / (0.8 - p.y * 0.8);
  vec2 w = vec2(p.x * z, (p.y + 0.05) * z * 1.5) * 1.1 + vec2(0.02 * uK, 0.0);
  vec3 wood = vec3(0.30, 0.19, 0.09) * (0.75 + 0.35 * fbm3(vec2(w.x * 4.0, w.y * 40.0)));
  float lamp = exp(-length(w - vec2(0.05, 0.05)) * 3.0);
  vec3 col = wood * (0.03 + 0.9 * lamp);
  // Utanför brädet: mörkt bord.
  float board = sdBox(w, vec2(0.43));
  col = mix(col, vec3(0.01, 0.007, 0.005) * (0.2 + lamp), smoothstep(0.0, 0.004, board));
  // Linjer.
  vec2 g = w / 0.045;
  vec2 gf = abs(fract(g) - 0.5);
  float line = smoothstep(0.47, 0.5, max(gf.x, gf.y)) * step(abs(g.x), 9.0) * step(abs(g.y), 9.0);
  col *= 1.0 - line * 0.7;
  // Stenar på kryssen.
  vec2 id = floor(g) + 0.5 - 0.5 * 0.0;
  vec2 cid = floor(g + 0.5);
  vec2 sq = g - cid;
  float r = length(sq);
  float h = hash12(cid + 7.0);
  float placed = (cid == vec2(2.0, 1.0)) ? smoothstep(0.42, 0.5, uK) : 0.0;
  float onBoard = step(abs(cid.x), 9.0) * step(abs(cid.y), 9.0);
  float stone = (step(h, 0.12) + placed) * onBoard;
  if (stone > 0.0 && r < 0.46) {
    bool black = hash12(cid * 3.1) < 0.5 || placed > 0.0;
    vec3 n = normalize(vec3(sq, 0.6));
    float dif = max(0.0, dot(n, normalize(vec3(-0.4, 0.5, 0.7))));
    float spec = pow(max(0.0, dot(n, normalize(vec3(-0.2, 0.3, 1.0)))), 30.0);
    vec3 s = black ? vec3(0.01) + vec3(0.25, 0.2, 0.15) * spec : vec3(0.75, 0.70, 0.62) * (0.3 + 0.8 * dif);
    // Den nya stenen sänks ner (skala) och skuggan växer.
    float a = smoothstep(0.46, 0.43, r) * min(1.0, stone);
    col = mix(col, s * (0.05 + 1.1 * lamp), a);
  } else if (stone > 0.0) {
    col *= 1.0 - smoothstep(0.6, 0.46, r) * 0.6;
  }
  return col;
}
`,
};
