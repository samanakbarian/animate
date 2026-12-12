// Skriften: kilskrift trycks in i våt lera, en kil i taget, i lågt släpljus från en lampa.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const skrift: SceneDef = {
  frag: /* glsl */ `
// Höjd i leran: mjuk ojämnhet minus kilformade intryck som dyker upp över tid.
float clay(vec2 p, float n) {
  float h = fbm3(p * 9.0) * 0.012 + vnoise(p * 60.0) * 0.002;
  for (int i = 0; i < 36; i++) {
    float fi = float(i);
    float row = floor(fi / 6.0), colm = mod(fi, 6.0);
    vec2 base = vec2(-0.17 + colm * 0.066 + (hash11(fi) - 0.5) * 0.02, 0.24 - row * 0.085);
    float on = smoothstep(fi, fi + 0.6, n);
    if (on <= 0.0) continue;
    float a = (hash11(fi * 7.1) < 0.6 ? -1.5708 : 0.0) + (hash11(fi * 3.7) - 0.5) * 0.4;
    vec2 q = rot(a) * (p - base);
    // Kilen: ett djupt huvud som smalnar av till en svans.
    float len = 0.04 + hash11(fi * 5.3) * 0.02;
    float w = 0.011 * (1.0 - sat(q.x / len));
    float inW = smoothstep(w, w * 0.2, abs(q.y)) * step(0.0, q.x) * step(q.x, len);
    // Huvudet: en triangel där pinnen tryckts ner djupast.
    vec2 hq = q + vec2(0.004, 0.0);
    float tri = max(-hq.x - 0.006, abs(hq.y) - (hq.x + 0.012) * 0.8);
    float head = smoothstep(0.003, -0.004, max(tri, hq.x - 0.006));
    h -= max(inW * (1.0 - q.x / len) * 0.008, head * 0.02) * on;
  }
  return h;
}

vec3 scene(vec2 uv, vec2 p) {
  p *= 1.0 - 0.06 * uK;
  float n = uT * 9.0 + 4.0;
  float e = 0.0015;
  float h = clay(p, n);
  vec3 nn = normalize(vec3(clay(p - vec2(e, 0.0), n) - clay(p + vec2(e, 0.0), n), clay(p - vec2(0.0, e), n) - clay(p + vec2(0.0, e), n), 2.0 * e));
  vec3 L = normalize(vec3(-0.9, 0.35, 0.28));
  float dif = max(0.0, dot(nn, L));
  vec3 alb = vec3(0.30, 0.19, 0.11) * (0.85 + 0.3 * fbm3(p * 20.0));
  float lamp = exp(-length(p - vec2(-0.25, 0.1)) * 2.2);
  vec3 col = alb * (pow(dif, 1.5) * 2.2 * lamp + 0.01);
  // Fukt som glänser lite.
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  col += vec3(1.0, 0.7, 0.4) * pow(max(0.0, dot(nn, H)), 60.0) * 0.4 * lamp;
  return col;
}
`,
};
