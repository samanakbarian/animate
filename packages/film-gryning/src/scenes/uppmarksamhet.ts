// Uppmärksamhet: en rad ord som små ljusstreck. Bågar av ljus binder ihop dem – starkast där
// orden betyder mest för varandra.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const uppmarksamhet: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec3 col = vec3(0.004, 0.004, 0.005);
  float y0 = -0.12;
  const int N = 9;
  float sp = 0.055;
  for (int i = 0; i < N; i++) {
    float xi = (float(i) - 4.0) * sp;
    float w = 0.012 + hash11(float(i) * 3.3) * 0.012;
    float tok = sdBox(p - vec2(xi, y0), vec2(w, 0.003));
    col += vec3(1.3, 1.0, 0.75) * smoothstep(0.002, 0.0, tok) * 1.2;
  }
  // Bågar från ordet som just ”tittar” (byts över tid) till tidigare ord.
  float q = floor(uT * 2.2);
  for (int s = 0; s < 3; s++) {
    float fs = float(s);
    float qi = mod(q + fs * 3.0, 8.0) + 1.0;
    float age = fract(uT * 2.2) + fs;
    float fade = exp(-age * 0.9);
    for (int j = 0; j < N; j++) {
      float fj = float(j);
      if (fj >= qi) break;
      float wgt = pow(hash11(qi * 17.0 + fj * 3.0), 3.0);
      vec2 a = vec2((qi - 4.0) * sp, y0 + 0.006), b = vec2((fj - 4.0) * sp, y0 + 0.006);
      vec2 m = (a + b) * 0.5;
      float r = abs(a.x - b.x) * 0.5;
      // Halvcirkel ovanför raden.
      vec2 d = p - m;
      float arc = abs(length(d * vec2(1.0, 1.0 / (0.9 + r * 4.0))) - r) + step(d.y, 0.0);
      col += vec3(1.2, 0.7, 0.35) * smoothstep(0.0025, 0.0, arc) * wgt * fade * 2.0;
    }
  }
  return col;
}
`,
};
