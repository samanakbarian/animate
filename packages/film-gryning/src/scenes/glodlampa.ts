// Glödlampan: en glödtråd som långsamt värms upp i mörker. Glaset syns bara i reflexer.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const glodlampa: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  p *= 1.0 - 0.07 * uK;
  float heat = max(uP.x, smoothstep(0.05, 0.75, uK)) * (0.92 + 0.08 * vnoise(vec2(uT * 9.0, 1.0)));
  vec2 c = vec2(0.0, 0.06);
  vec3 col = vec3(0.004, 0.0035, 0.003);
  // Glödtråden: en sicksack mellan två stödtrådar.
  vec2 a = c + vec2(-0.035, -0.005), b = c + vec2(0.035, -0.005);
  float d = 1.0;
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    vec2 p0 = mix(a, b, fi / 8.0) + vec2(0.0, mod(fi, 2.0) * 0.012);
    vec2 p1 = mix(a, b, (fi + 1.0) / 8.0) + vec2(0.0, mod(fi + 1.0, 2.0) * 0.012);
    d = min(d, sdSegment(p, p0, p1));
  }
  float wires = min(sdSegment(p, a, a - vec2(0.0, 0.11)), sdSegment(p, b, b - vec2(0.0, 0.11)));
  col += vec3(0.05, 0.04, 0.03) * smoothstep(0.0016, 0.0, wires) * (0.2 + heat);
  col += ember(heat) * smoothstep(0.0022, 0.0, d) * (0.5 + 6.0 * heat);
  col += ember(heat * 0.8) * 0.1 * heat / (d * 30.0 + 0.15);
  // Glaskolven: bara kanter som fångar ljuset.
  float bulb = abs(length((p - c) * vec2(1.0, 0.92)) - 0.13);
  float neck = abs(abs(p.x) - 0.045 - max(0.0, (c.y - 0.11 - p.y)) * 0.0) ;
  float side = smoothstep(0.004, 0.0, bulb) * (0.3 + 0.7 * smoothstep(0.0, 0.1, abs(p.x - c.x)));
  col += vec3(1.0, 0.7, 0.4) * side * (0.004 + 0.07 * heat) * (0.3 + 0.7 * vnoise(p * 30.0));
  // Två mjuka reflexer i glaset.
  col += vec3(1.0, 0.75, 0.5) * heat * 0.12 * exp(-length((p - c - vec2(-0.07, 0.06)) * vec2(3.0, 1.0)) * 40.0);
  float neckLine = smoothstep(0.003, 0.0, neck) * step(c.y - 0.24, p.y) * step(p.y, c.y - 0.11);
  col += vec3(1.0, 0.7, 0.4) * neckLine * (0.002 + 0.03 * heat);
  // Sockeln.
  float base = sdBox(p - vec2(0.0, c.y - 0.28), vec2(0.045, 0.04));
  float thread = 0.5 + 0.5 * sin((p.y - c.y) * 400.0);
  col = mix(col, vec3(0.012, 0.010, 0.008) * (0.3 + thread) * (0.1 + heat), smoothstep(0.002, 0.0, base));
  return col;
}
`,
};
