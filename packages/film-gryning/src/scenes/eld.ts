// Eld: en ensam gestalt vid en låga under en himmel som just börjat ljusna.
// uP: x = inzoomning, y = hur långt gryningen kommit (0..1).
import type { SceneDef } from '@nastasteg/lumen/reel';

export const eld: SceneDef = {
  frag: /* glsl */ `
const vec2 FIRE = vec2(0.035, -0.235);

float figure(vec2 p) {
  // Sittande gestalt, lätt framåtlutad mot elden.
  const float S = 1.55; // större tal = mindre gestalt
  vec2 q = (p - vec2(-0.062, -0.236)) * S;
  float torso = sdSegment(q, vec2(0.0, 0.0), vec2(0.016, 0.07)) - 0.03;
  float head = sdCircle(q - vec2(0.03, 0.118), 0.021);
  float neck = sdSegment(q, vec2(0.016, 0.07), vec2(0.028, 0.1)) - 0.011;
  float knee = sdSegment(q, vec2(0.0, -0.005), vec2(0.06, 0.02)) - 0.02;
  float shin = sdSegment(q, vec2(0.06, 0.02), vec2(0.075, -0.02)) - 0.016;
  float arm = sdSegment(q, vec2(0.015, 0.06), vec2(0.06, 0.03)) - 0.012;
  return min(min(min(torso, head), min(neck, knee)), min(shin, arm)) / S;
}

float horizon(float x) {
  return -0.075 + (fbm3(vec2(x * 5.0, 1.3)) - 0.5) * 0.05 + (fbm3(vec2(x * 21.0, 4.1)) - 0.5) * 0.008;
}

vec3 scene(vec2 uv, vec2 p) {
  float t = uT;
  p *= 1.0 - uP.x * uK;
  p.y += 0.012 * uK;
  float dawn = uP.y;
  float hor = horizon(p.x);
  float flick = 0.82 + 0.3 * fbm3(vec2(t * 5.0, 2.0));

  vec3 col;
  if (p.y > hor) {
    float h = (p.y - hor) / 0.55;
    col = dawnSky(h, dawn);
    // Stjärnor som bleknar med gryningen.
    vec2 sg = floor(p * 300.0);
    float st = hash12(sg);
    float tw = 0.6 + 0.4 * sin(t * 1.7 + st * 60.0);
    col += vec3(0.9, 0.88, 1.0) * step(0.9965, st) * 0.5 * tw * smoothstep(0.05, 0.35, h) * (1.0 - dawn);
    // Lite dis vid horisonten.
    col += vec3(0.08, 0.05, 0.05) * exp(-h * 9.0) * (0.4 + dawn);
  } else {
    float d = hor - p.y;
    col = vec3(0.016, 0.012, 0.010) * (1.0 - d * 1.2) + vec3(0.01, 0.008, 0.012) * fbm3(p * vec2(40.0, 90.0));
  }

  // Eldens sken på marken och i luften.
  float gd = length((p - FIRE) * vec2(1.0, 2.8));
  col += vec3(1.0, 0.36, 0.09) * 0.75 * exp(-gd * 10.0) * flick * step(p.y, hor);
  col += vec3(1.0, 0.42, 0.12) * 0.09 * exp(-length(p - FIRE - vec2(0.0, 0.05)) * 7.0) * flick;

  // Gestalten: svart siluett med varm kantbelysning mot elden.
  float f = figure(p);
  if (f < 0.0) {
    vec2 e = vec2(0.0015, 0.0);
    vec2 n = normalize(vec2(figure(p + e.xy) - figure(p - e.xy), figure(p + e.yx) - figure(p - e.yx)));
    vec2 L = normalize(FIRE + vec2(0.0, 0.03) - p);
    float rim = exp(f * 420.0) * max(0.0, dot(n, L));
    col = vec3(0.004, 0.003, 0.003) + vec3(1.0, 0.42, 0.12) * rim * 0.9 * flick;
  }

  // Vedträn som glöder.
  vec2 lq = p - FIRE;
  float logs = min(sdSegment(lq, vec2(-0.045, -0.012), vec2(0.04, 0.006)), sdSegment(lq, vec2(-0.035, 0.008), vec2(0.045, -0.014))) - 0.006;
  float lm = smoothstep(0.002, -0.002, logs);
  col = mix(col, vec3(0.02, 0.012, 0.01) + ember(0.35 * fbm3(lq * 160.0 + t * 0.6)) * 0.8 * flick, lm);

  // Lågorna.
  vec2 fq = (p - FIRE - vec2(0.0, -0.004)) / 0.075;
  float n1 = fbm(vec2(fq.x * 2.0, fq.y * 1.4 - t * 3.0));
  float n2 = fbm(vec2(fq.x * 4.2 + 5.0, fq.y * 2.8 - t * 5.2));
  float y = fq.y;
  float w = 0.6 * (1.0 - smoothstep(-0.1, 1.7, y)) + 0.04;
  float x = fq.x + (n1 - 0.5) * 1.1 * sat(y + 0.15);
  float shape = sat(1.0 - abs(x) / w);
  float hf = smoothstep(1.9, 0.1, y + (n2 - 0.5) * 1.4) * smoothstep(-0.3, 0.05, y);
  float fl = pow(shape * hf, 1.3) * (0.65 + 0.7 * n2);
  col += ember(fl) * 2.6 * fl;

  // Gnistor som stiger och slocknar.
  for (int i = 0; i < 26; i++) {
    float fi = float(i);
    float per = 1.4 + hash11(fi * 3.1) * 1.8;
    float life = fract(t / per + hash11(fi * 7.7));
    vec2 sp = FIRE + vec2((hash11(fi * 1.3) - 0.5) * 0.04 + sin(life * 5.0 + fi) * 0.014 * life + (hash11(fi * 9.1) - 0.5) * 0.06 * life * life,
                          0.015 + life * (0.16 + 0.14 * hash11(fi * 5.3)));
    float d = length(p - sp);
    float b = (1.0 - life) * (1.0 - life);
    col += vec3(1.8, 0.7, 0.18) * b * smoothstep(0.0028, 0.0, d) * 2.0;
  }
  return col;
}
`,
};
