// Proteinet: en kedja av pärlor som veckar sig från en rak tråd till en tät form.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const protein: SceneDef = {
  frag: /* glsl */ `
vec3 chainPos(float s, float k, float t) {
  vec3 straight = vec3((s - 0.5) * 0.9, 0.0, 0.0);
  // Veckad form: en spiral (helix) som i sin tur slingrar sig.
  float a = s * 28.0;
  vec3 helix = vec3(cos(a) * 0.025, sin(a) * 0.025, 0.0);
  float b = s * 9.0;
  vec3 coil = vec3(cos(b) * 0.09 * (1.0 - s * 0.3), sin(b * 0.8) * 0.12, sin(b) * 0.08);
  vec3 folded = coil + helix;
  vec3 pos = mix(straight, folded, k);
  pos.xz = rot(t * 0.25) * pos.xz;
  return pos;
}

vec3 scene(vec2 uv, vec2 p) {
  float k = smoothstep(0.0, 0.85, uK);
  vec3 col = vec3(0.006, 0.005, 0.006);
  float best = 1e9;
  vec3 hitc = vec3(0.0);
  for (int i = 0; i < 70; i++) {
    float s = float(i) / 69.0;
    vec3 c = chainPos(s, k, uT);
    float persp = 1.0 / (1.0 + c.z * 1.5);
    vec2 sp = c.xy * persp;
    float r = 0.011 * persp;
    float d = length(p - sp) - r;
    if (d < 0.0 && c.z < best) {
      best = c.z;
      vec2 n2 = (p - sp) / r;
      vec3 n = vec3(n2, sqrt(max(0.0, 1.0 - dot(n2, n2))));
      float dif = max(0.0, dot(n, normalize(vec3(-0.5, 0.6, 0.6))));
      vec3 hue = mix(vec3(1.2, 0.55, 0.25), vec3(0.6, 0.7, 1.0), s);
      hitc = hue * (0.05 + 0.9 * dif) + vec3(1.0) * pow(dif, 24.0) * 0.6;
    }
    col += mix(vec3(1.0, 0.5, 0.2), vec3(0.5, 0.6, 1.0), s) * exp(-max(d, 0.0) * 200.0) * 0.02;
  }
  if (best < 1e8) col = hitc;
  return col;
}
`,
};
