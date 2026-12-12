// Datorn: en vägg av små glödlampor och kablar, som ENIAC. Lamporna blinkar i takt med uträkningen.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const dator: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  // Panelen sedd snett: avståndet växer åt höger.
  float z = 1.0 + (p.x + 0.3) * 2.2;
  vec2 q = vec2(p.x * 1.6, p.y) * z + vec2(uT * 0.02, 0.0);
  vec3 col = vec3(0.012, 0.011, 0.010) * (0.6 + 0.6 * fbm3(q * 6.0));
  // Paneler med fogar.
  vec2 cell = fract(q * vec2(2.2, 1.4));
  col *= 0.6 + 0.4 * smoothstep(0.0, 0.02, min(cell.x, cell.y));
  // Lamporna: ett rutnät som tänds och släcks i steg.
  vec2 g = q * vec2(26.0, 26.0);
  vec2 id = floor(g), f = fract(g) - 0.5;
  float step_ = floor(uT * 7.0);
  float on = step(0.55, hash12(id + vec2(step_ * 0.37, step_ * 1.3)));
  float row = mod(id.y, 6.0);
  on *= step(row, 3.5);
  float d = length(f);
  vec3 lamp = vec3(1.6, 0.75, 0.3) * smoothstep(0.22, 0.05, d) * on * 2.5 / (z * z);
  lamp += vec3(1.0, 0.45, 0.15) * exp(-d * 6.0) * on * 0.15 / z;
  col += lamp + vec3(0.04, 0.03, 0.025) * smoothstep(0.24, 0.18, d) * (1.0 - on) / z;
  // Kablar som hänger framför panelen.
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float x = -0.2 + fi * 0.1 + sin(p.y * 4.0 + fi) * 0.02;
    float k = smoothstep(0.006, 0.0035, abs(p.x - x - (p.y + 0.5) * (p.y + 0.5) * 0.05 * (hash11(fi) - 0.5)));
    col = mix(col, vec3(0.006), k * 0.9);
  }
  return col * smoothstep(1.0, 0.6, z / 2.4);
}
`,
};
