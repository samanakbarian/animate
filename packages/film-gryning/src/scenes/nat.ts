// Maskiner som ser: lager av ljuspunkter i djupet. En våg av aktivering vandrar uppåt genom lagren.
// uP.x = frö (olika mönster i flimret).
import type { SceneDef } from '@nastasteg/lumen/reel';

export const nat: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec3 col = vec3(0.004, 0.004, 0.006);
  float wave = uT * 0.5 - 0.6;
  for (int L = 0; L < 5; L++) {
    float fl = float(L);
    float y = -0.34 + fl * 0.17;
    float depth = 1.0 + 0.15 * sin(fl * 2.0);
    for (int i = 0; i < 9; i++) {
      float fi = float(i);
      vec2 n = vec2((fi - 4.0) * 0.06 * depth + (hash11(fi + fl * 13.0 + uP.x) - 0.5) * 0.02, y);
      float act = smoothstep(0.12, 0.0, abs(wave - fl * 0.17 - hash11(fi * 3.0 + fl) * 0.06)) * step(0.35, hash11(fi * 7.0 + fl * 3.0 + uP.x));
      float d = length(p - n);
      col += vec3(1.5, 0.9, 0.5) * (smoothstep(0.006, 0.0, d) * (0.15 + 2.5 * act) + exp(-d * 60.0) * act * 0.4);
      // Kopplingar till nästa lager (bara några, svaga).
      if (L < 4 && act > 0.05) {
        for (int k = 0; k < 3; k++) {
          float fk = float(k);
          float j = floor(hash11(fi * 11.0 + fk * 5.0 + fl) * 9.0);
          vec2 m = vec2((j - 4.0) * 0.06 * (1.0 + 0.15 * sin((fl + 1.0) * 2.0)), y + 0.17);
          col += vec3(0.7, 0.6, 0.5) * smoothstep(0.0025, 0.0, sdSegment(p, n, m)) * act * 0.25;
        }
      }
    }
  }
  return col;
}
`,
};
