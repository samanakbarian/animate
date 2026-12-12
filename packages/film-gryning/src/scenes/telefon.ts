// Telefonen: en telefon ligger på ett mörkt bord och tänds. Ljuset sprids över bordsskivan.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const telefon: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  // Bordet sett snett uppifrån.
  float z = 1.0 / (0.75 - p.y * 0.9);
  vec2 w = vec2(p.x * z, (p.y + 0.1) * z * 1.6);
  w = rot(0.25) * w;
  float on = smoothstep(0.25, 0.4, uK) * (1.0 - 0.15 * smoothstep(0.4, 1.0, uK));
  float box = sdBox(w, vec2(0.075, 0.15)) - 0.018;
  float scr = sdBox(w, vec2(0.068, 0.14)) - 0.012;
  vec3 table = vec3(0.020, 0.014, 0.010) * (0.7 + 0.5 * fbm3(vec2(w.x * 8.0, w.y * 60.0)));
  vec3 glow = vec3(0.55, 0.65, 0.9) * on * 0.5 * exp(-max(box, 0.0) * 9.0);
  vec3 col = table + glow * table * 40.0;
  if (box < 0.0) col = vec3(0.008, 0.008, 0.01);
  if (scr < 0.0) {
    vec2 s = w / vec2(0.068, 0.14);
    vec3 c = mix(vec3(0.20, 0.25, 0.45), vec3(0.6, 0.45, 0.5), s.y * 0.5 + 0.5);
    float clock = smoothstep(0.02, 0.0, sdBox(s - vec2(0.0, 0.55), vec2(0.35, 0.08)));
    float tiles = 0.0;
    for (int i = 0; i < 8; i++) {
      vec2 tp = vec2(-0.5 + mod(float(i), 4.0) * 0.33, -0.1 - floor(float(i) / 4.0) * 0.3);
      tiles += smoothstep(0.02, 0.0, sdBox(s - tp, vec2(0.1, 0.06)) - 0.03);
    }
    col = (c * 0.5 + vec3(1.0) * clock * 0.6 + vec3(0.9) * tiles * 0.25) * on * 1.4 + vec3(0.004);
  }
  return col;
}
`,
};
