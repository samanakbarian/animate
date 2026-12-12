// Hjulet: en tidig massiv träskiva (plankor, nav) som rullar långsamt i motljus vid gryning.
// uP: x = startläge, y = slutläge.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const hjul: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ground = -0.30 + (fbm3(vec2(p.x * 4.0, 2.0)) - 0.5) * 0.012;
  float R = 0.16;
  vec2 c = vec2(mix(uP.x, uP.y, uK), ground + R);
  float ang = -(c.x - uP.x) / R;

  vec2 sun = vec2(0.09, ground + 0.05);
  float h = (p.y - ground) / 0.6;
  vec3 col = dawnSky(max(h, 0.0), 0.32);
  float ds = length(p - sun);
  col += vec3(1.5, 0.75, 0.35) * exp(-ds * 6.0) * 0.8 + vec3(3.0, 1.8, 0.9) * exp(-ds * 30.0);
  if (p.y < ground) col = vec3(0.014, 0.011, 0.010) + vec3(0.25, 0.12, 0.05) * exp(-(ground - p.y) * 40.0) * exp(-abs(p.x - sun.x) * 4.0);

  // Skivan: plankor med fogar, ett nav, slitna kanter.
  vec2 q = rot(ang) * (p - c);
  float r = length(q);
  float edge = R + (fbm3(vec2(atan(q.y, q.x) * 3.0, 1.0)) - 0.5) * 0.004;
  if (r < edge) {
    float plank = abs(fract(q.x / (R * 0.66) + 0.5) - 0.5);
    float seam = smoothstep(0.02, 0.0, plank) * 0.6;
    float grain = fbm3(vec2(q.x * 30.0, q.y * 300.0));
    vec3 wood = vec3(0.07, 0.045, 0.03) * (0.6 + 0.7 * grain) * (1.0 - seam) * (0.6 + 0.4 * sat(1.0 - r / R));
    // Varm kant mot solen.
    float rim = exp(-(edge - r) * 140.0) * max(0.0, dot(normalize(p - c), normalize(sun - c)));
    wood += vec3(1.3, 0.6, 0.25) * rim * 0.9;
    float hub = smoothstep(0.034, 0.03, r) - smoothstep(0.014, 0.01, r);
    wood = mix(wood, vec3(0.03, 0.022, 0.016), hub);
    if (r < 0.012) wood = mix(col, vec3(0.01), 0.7);
    col = wood;
  }
  // Damm som virvlar där hjulet tar i marken.
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float life = fract(uT * 0.7 + hash11(fi * 3.3));
    vec2 dp = vec2(c.x - 0.02 - life * 0.08 * hash11(fi), ground + life * 0.05 * hash11(fi * 2.1));
    col += vec3(1.2, 0.7, 0.35) * smoothstep(0.003, 0.0, length(p - dp)) * (1.0 - life) * 0.8;
  }
  return col;
}
`,
};
