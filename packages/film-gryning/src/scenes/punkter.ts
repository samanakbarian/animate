// Erdős hade fel: punkter i planet och alla par på exakt avståndet ett binds ihop. Mönstret
// växer tills det blir tätare än någon trodde var möjligt.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const punkter: SceneDef = {
  frag: /* glsl */ `
vec2 lat(vec2 ij, float ang) {
  vec2 v = ij.x * vec2(1.0, 0.0) + ij.y * vec2(0.5, 0.8660254);
  return rot(ang) * v;
}

vec3 scene(vec2 uv, vec2 p) {
  vec3 col = vec3(0.004, 0.004, 0.005);
  float S = 0.045;
  vec2 q = rot(uT * 0.05) * p / S;
  float grow = 1.0 + uK * 5.5;
  // Två triangelgitter, det andra vridet så att nya enhetsavstånd uppstår mellan dem.
  for (int g = 0; g < 2; g++) {
    float ang = g == 0 ? 0.0 : 0.5857;
    vec2 off = g == 0 ? vec2(0.0) : vec2(0.5, 0.2887);
    for (int i = -6; i <= 6; i++) for (int j = -6; j <= 6; j++) {
      vec2 ij = vec2(i, j);
      vec2 a = lat(ij, ang) + off;
      if (length(a) > grow) continue;
      float d = length(q - a);
      col += vec3(1.4, 1.0, 0.7) * smoothstep(0.09, 0.0, d) * 1.2;
      vec2 b1 = lat(ij + vec2(1, 0), ang) + off;
      vec2 b2 = lat(ij + vec2(0, 1), ang) + off;
      vec2 b3 = lat(ij + vec2(-1, 1), ang) + off;
      float e = min(min(sdSegment(q, a, b1), sdSegment(q, a, b2)), sdSegment(q, a, b3));
      float fade = smoothstep(grow, grow - 1.0, length(a));
      col += (g == 0 ? vec3(1.0, 0.55, 0.25) : vec3(0.5, 0.65, 1.0)) * smoothstep(0.035, 0.0, e) * 0.45 * fade;
    }
  }
  return col;
}
`,
};
