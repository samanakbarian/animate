// Slutet: solen går upp bakom kullarna, en liten gestalt står på krönet.
// Ljuset växer tills bilden blir vit (filmpassets `white` sköter sista steget).
// uP: x = inzoomning, y = solens start (under horisonten), z = solens höjd vid slut.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const gryning: SceneDef = {
  frag: /* glsl */ `
float ridge(float x, float base, float amp, float freq, float seed) {
  return base + (fbm3(vec2(x * freq, seed)) - 0.5) * amp;
}

vec3 scene(vec2 uv, vec2 p) {
  float k = uK;
  p *= 1.0 - uP.x * k;
  float far = ridge(p.x, -0.02, 0.07, 3.0, 2.0);
  float near = ridge(p.x, -0.13, 0.05, 1.6, 7.0) + 0.05 * exp(-pow((p.x + 0.04) * 9.0, 2.0));
  vec2 sun = vec2(0.06, mix(uP.y, uP.z, smoothstep(0.0, 1.0, k)));
  float dawn = 0.25 + 0.75 * smoothstep(0.0, 0.9, k);

  float h = (p.y - far) / 0.6;
  vec3 col = dawnSky(max(h, 0.0), dawn);
  // Skenet runt solen: brett varmt dis och en tät kärna.
  float ds = length((p - sun) * vec2(1.0, 1.25));
  col += vec3(1.6, 0.85, 0.4) * exp(-ds * 7.0) * (0.4 + 1.6 * dawn);
  col += vec3(2.0, 1.3, 0.7) * exp(-ds * 26.0) * 2.0 * dawn;
  col += vec3(40.0, 30.0, 18.0) * smoothstep(0.031, 0.026, ds);

  // Avlägsna kullar: blåaktiga av dis, ljusare nära solen.
  float hazeFar = 0.25 + 0.55 * exp(-abs(p.x - sun.x) * 5.0) * dawn;
  if (p.y < far) col = mix(vec3(0.05, 0.045, 0.06), dawnSky(0.02, dawn) * 0.55, hazeFar);
  // Närmsta kullen och marken: nästan svart, varm kant mot himlen.
  if (p.y < near) {
    float rim = exp(-(near - p.y) * 90.0) * 0.25 * dawn;
    col = vec3(0.012, 0.010, 0.011) + vec3(1.0, 0.55, 0.3) * rim;
  }

  // Gestalten på krönet, stilla.
  vec2 fq = p - vec2(-0.04, near - 0.002);
  float body = sdSegment(fq, vec2(0.0, 0.012), vec2(0.0, 0.04)) - 0.0065;
  float legs = min(sdSegment(fq, vec2(-0.003, 0.0), vec2(-0.002, 0.016)), sdSegment(fq, vec2(0.003, 0.0), vec2(0.002, 0.016))) - 0.0035;
  float head = sdCircle(fq - vec2(0.0, 0.052), 0.0062);
  float fig = min(min(body, legs), head);
  col = mix(col, vec3(0.01, 0.008, 0.008), smoothstep(0.0012, -0.0006, fig));

  // Damm i luften som lyser i motljuset.
  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    vec2 dp = vec2(hash11(fi * 4.1) - 0.5, hash11(fi * 2.7) * 0.5 - 0.1) * vec2(uAspect, 1.0);
    dp += vec2(sin(uT * 0.3 + fi) * 0.01, uT * 0.004 * (0.5 + hash11(fi)));
    float d = length(p - dp);
    col += vec3(1.4, 1.0, 0.6) * smoothstep(0.004, 0.0, d) * 0.5 * dawn * exp(-length(dp - sun) * 3.0);
  }
  return col;
}
`,
};
