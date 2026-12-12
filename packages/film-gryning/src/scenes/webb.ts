// Webben: ett nät av ljuspunkter över ett mörkt landskap, sett snett uppifrån. Linjer knyts
// ihop och pulser vandrar mellan noderna.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const webb: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float hor = 0.22;
  vec3 col = dawnSky(max(0.0, (p.y - hor) / 0.5), 0.05) * 0.6;
  if (p.y > hor) return col;
  float z = 0.25 / (hor - p.y + 0.002);
  vec2 w = vec2(p.x * z, z + uT * 0.35);
  vec2 id = floor(w * 2.0);
  vec3 acc = vec3(0.0);
  float grow = uK * 1.6 + 0.2;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 cid = id + vec2(i, j);
    vec2 a = (cid + 0.2 + 0.6 * hash22(cid)) / 2.0;
    float reveal = step(hash12(cid * 1.7), grow);
    float da = length(w - a);
    acc += vec3(1.4, 0.9, 0.55) * smoothstep(0.03 * z * 0.1 + 0.02, 0.0, da) * reveal;
    // Linjer till två grannar.
    for (int k = 0; k < 2; k++) {
      vec2 nid = cid + (k == 0 ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
      vec2 b = (nid + 0.2 + 0.6 * hash22(nid)) / 2.0;
      float on = reveal * step(hash12(nid * 1.7), grow) * step(0.3, hash12(cid + float(k) * 9.1));
      float dl = sdSegment(w, a, b);
      float pulse = smoothstep(0.08, 0.0, abs(fract(uT * 0.8 + hash12(cid + float(k))) - dot(w - a, b - a) / dot(b - a, b - a)));
      acc += vec3(0.6, 0.75, 1.0) * smoothstep(0.012 * z * 0.25 + 0.004, 0.0, dl) * on * (0.25 + 1.5 * pulse);
    }
  }
  col = vec3(0.006, 0.006, 0.01) + acc * exp(-z * 0.12) * 1.4;
  return col;
}
`,
};
