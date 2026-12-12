// Agenter som arbetar själva: ett mörkt rum med rader av skärmar där arbete pågår utan någon framför.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const skarmar: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec3 col = vec3(0.004, 0.004, 0.006);
  // Rader av skärmar på olika avstånd, längst bort först.
  for (int r = 5; r >= 0; r--) {
    float fr = float(r);
    float z = 1.0 + fr * 0.8;
    float y = -0.32 + 0.2 / z + fr * 0.07;
    vec2 q = vec2(p.x * z + uT * 0.03 * (fr + 1.0) * 0.3, (p.y - y) * z);
    float cw = 0.3;
    float id = floor(q.x / cw + 0.5);
    vec2 lq = vec2(q.x - id * cw, q.y);
    float box = sdBox(lq, vec2(0.12, 0.08));
    if (box < 0.0) {
      vec2 s = (lq + vec2(0.12, 0.08)) / vec2(0.24, 0.16);
      // Textrader som skrivs och rullar.
      float row = floor(s.y * 10.0 - uT * (2.0 + hash11(id + fr * 7.0) * 3.0));
      float len = hash12(vec2(row, id + fr * 13.0));
      float txt = step(fract(s.y * 10.0), 0.55) * step(s.x, 0.1 + len * 0.8) * step(0.08, s.x);
      vec3 tint = mix(vec3(0.5, 0.7, 1.0), vec3(1.0, 0.75, 0.5), hash11(id * 3.0 + fr));
      col = (vec3(0.02, 0.025, 0.04) + tint * txt * 0.9) * 2.0 / z;
    } else {
      col += vec3(0.3, 0.4, 0.6) * exp(-max(box, 0.0) * 40.0) * 0.04 / z;
    }
  }
  return col;
}
`,
};
