// Serverhallen: en korridor av rack med tusentals små lampor som försvinner mot en flyktpunkt.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const server: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec2 vp = vec2(0.0, 0.03);
  vec2 d = p - vp;
  vec3 col = vec3(0.003, 0.004, 0.006);
  float side = abs(d.x);
  float wall = 0.09; // halva korridorens bredd i bildens enheter på avstånd 1
  // Väggarna: x = wall / z → z = wall / |d.x|.
  float z = wall / max(side, 1e-4);
  float yWorld = d.y * z;
  if (abs(yWorld) < 0.16 && z < 40.0) {
    float zz = z + uT * 0.8;
    vec2 g = vec2(zz * 3.0, yWorld * 60.0);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float rack = step(0.08, fract(zz * 0.5));
    float led = smoothstep(0.25, 0.0, length(f * vec2(1.0 / max(0.2, 3.0 / z), 1.0)));
    float blink = step(0.6, hash12(id + floor(uT * (4.0 + hash12(id) * 8.0)) * 0.13));
    float kind = hash12(id * 1.7);
    vec3 c = kind < 0.6 ? vec3(0.3, 0.9, 1.4) : kind < 0.9 ? vec3(0.5, 1.0, 0.6) : vec3(1.5, 0.8, 0.3);
    col = vec3(0.008, 0.009, 0.012) * rack + c * led * blink * rack * 0.8 / (1.0 + z * 0.15);
  }
  // Golvet speglar lite.
  if (d.y < 0.0) {
    float zf = 0.16 / max(-d.y, 1e-4);
    float xw = d.x * zf;
    if (abs(xw) < 0.09 && zf < 40.0) col += vec3(0.02, 0.03, 0.04) * exp(-zf * 0.08) * (0.5 + 0.5 * vnoise(vec2(xw * 40.0, zf * 2.0)));
  }
  col += vec3(0.2, 0.3, 0.45) * exp(-length(d) * 12.0) * 0.3;
  return col;
}
`,
};
