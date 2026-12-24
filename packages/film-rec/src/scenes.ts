import type { SceneDef } from '@nastasteg/lumen/reel';
import { PIC } from './timeline';

/** Snö mellan stationerna: hårda, utdragna korn. */
const SNO = /* glsl */ `
float sno(vec2 uv, float k) {
  vec2 g = floor(uv * vec2(190.0, 480.0));
  float a = hash12(g + floor(uT * 24.0) * 17.0);
  float b = hash12(floor(uv * vec2(46.0, 480.0)) + floor(uT * 24.0) * 31.0);
  return pow(a * 0.6 + b * 0.6, 3.0) * k;
}
// Skärmen: rundade hörn, svart runt om.
float skarm(vec2 uv) {
  vec2 q = abs(vec2((uv.x - 0.5) * uAspect, uv.y - ${(1 - PIC.y).toFixed(4)})) - vec2(0.5 * uAspect - 0.006, ${(PIC.h / 2).toFixed(4)}) + 0.008;
  float d = length(max(q, 0.0)) - 0.008;
  return smoothstep(0.006, -0.010, d);
}`;

/** VHS. uP: x, y = mitt i källan (y uppifrån), z = zoom, w = inzoomning. Räknas likadant i timeline.ts. */
const band: SceneDef = {
  frag: /* glsl */ `${SNO}
vec3 yiq(vec3 c) { return vec3(dot(c, vec3(0.299, 0.587, 0.114)), dot(c, vec3(0.596, -0.274, -0.322)), dot(c, vec3(0.211, -0.523, 0.312))); }
vec3 rgb(vec3 c) { return vec3(dot(c, vec3(1.0, 0.956, 0.621)), dot(c, vec3(1.0, -0.272, -0.647)), dot(c, vec3(1.0, -1.106, 1.703))); }
vec3 kalla(vec2 q) { return texture(uTex0, clamp(q, 0.002, 0.998)).rgb; }
vec3 scene(vec2 uv, vec2 p) {
  float ta = uTex0Size.x / uTex0Size.y;
  float in0 = exp(-uT * 7.0), ut = exp(-(uDur - uT) * 9.0);
  float kast = in0 + ut;
  float z = uP.z * (1.0 + uP.w * uT / uDur);
  float m = 0.5 / z;
  vec2 mitt = vec2(uP.x + 0.008 * sin(uT * 1.1 + uDur * 5.0) + 0.004 * sin(uT * 2.7),
                   clamp(uP.y + 0.006 * sin(uT * 1.7 + uDur * 3.0), m, 1.0 - m));

  // Bandet: raderna darrar, böjer sig upptill och rullar i klippen.
  float rad = floor(uv.y * 480.0);
  float b = floor(uT * 24.0);
  float x = uv.x + (hash12(vec2(rad, b)) - 0.5) * 0.0022;
  x += (vnoise(vec2(uv.y * 9.0, uT * 3.0)) - 0.5) * 0.006;
  x += (vnoise(vec2(uv.y * 34.0, b)) - 0.5) * 0.16 * kast;
  float topp = smoothstep(0.80, 0.91, uv.y);
  x += topp * topp * 0.05 * (0.4 + vnoise(vec2(uT * 1.5, 7.0)));
  // Bandbrus som vandrar uppåt.
  float vandr = fract(uT * 0.11 + uDur * 0.37);
  float stor = smoothstep(0.035, 0.0, abs(uv.y - vandr)) * smoothstep(0.45, 0.75, vnoise(vec2(uT * 0.8, uDur * 11.0)));
  x += stor * (hash12(vec2(rad, b + 3.0)) - 0.5) * 0.05;
  // Huvudväxlingen längst ner.
  float fot = smoothstep(0.108, 0.098, uv.y);
  x += fot * (0.09 + 0.05 * hash12(vec2(rad, b)));
  float y = fract(uv.y - ${(1 - PIC.y - PIC.h / 2).toFixed(4)} + 0.35 * in0 * step(0.5, fract(uDur * 3.7)) * in0) + ${(1 - PIC.y - PIC.h / 2).toFixed(4)};

  vec2 q = vec2(mitt.x + (x - 0.5) * uAspect / (${PIC.h.toFixed(3)} * z * ta),
                1.0 - mitt.y + (y - ${(1 - PIC.y).toFixed(4)}) / (${PIC.h.toFixed(3)} * z));
  // Ljuset är mjukt i sidled, färgen mycket mjukare och förskjuten åt höger.
  float s = uAspect / (${PIC.h.toFixed(3)} * z * ta);
  float Y = 0.0, Yb = 0.0; vec2 C = vec2(0.0);
  for (int i = 0; i < 9; i++) {
    float k = float(i) - 4.0;
    vec3 a = yiq(kalla(q + vec2(k * 0.0011 * s, 0.0)));
    float w = exp(-k * k * 0.16);
    Y += a.x * w;
    Yb += yiq(kalla(q + vec2((k * 0.0042 - 0.006) * s, 0.0))).x;
    C += yiq(kalla(q + vec2((k * 0.0075 - 0.014) * s, k * 0.0012))).yz;
  }
  Y /= 4.33; Yb /= 9.0; C /= 9.0;
  // Överdriven skärpa ger en mörk kant till höger om allt ljust.
  Y = max(Y + 0.55 * (Y - Yb), 0.0);
  Y = pow(Y, 1.35) * 1.25;
  // Färgen flammar och är för stark, mest i rött.
  C *= 1.45 * (0.85 + 0.3 * vnoise(vec2(uv.y * 60.0, uT * 9.0)));
  C += (vec2(vnoise(vec2(uv.y * 12.0, uT * 2.0)), vnoise(vec2(uv.y * 14.0 + 9.0, uT * 2.0))) - 0.5) * 0.035;
  vec3 c = max(rgb(vec3(Y, C)), 0.0);
  c = pow(c, vec3(2.1)) * 1.75;
  c += vec3(0.0015, 0.0018, 0.0035);
  // Brus, bortfall och band.
  c += (hash12(floor(uv * vec2(270.0, 480.0)) + b * 7.0) - 0.5) * (0.006 + 0.05 * Y);
  float bort = step(0.9985, hash12(vec2(rad, b))) * step(hash12(vec2(rad + 5.0, b)), uv.x) * step(uv.x, hash12(vec2(rad + 5.0, b)) + 0.18);
  c += bort * 0.6;
  c += sno(uv, 0.7) * (stor * 0.45 + fot * 0.8 + 0.8 * kast * step(0.4, vnoise(vec2(uv.y * 20.0, b))));
  c *= 0.90 + 0.10 * sin(uv.y * 480.0 * 6.2832);
  return c * skarm(uv);
}`,
};

const brus: SceneDef = {
  frag: /* glsl */ `${SNO}
vec3 scene(vec2 uv, vec2 p) {
  float b = floor(uT * 24.0);
  float x = uv.x + (vnoise(vec2(uv.y * 20.0, b)) - 0.5) * 0.3;
  float n = sno(vec2(x, uv.y), 0.55) * (0.35 + vnoise(vec2(uv.y * 7.0 + b * 0.7, 2.0)));
  return n * vec3(0.92, 0.97, 1.08) * skarm(uv);
}`,
};

const svart: SceneDef = {
  frag: /* glsl */ `${SNO}
vec3 scene(vec2 uv, vec2 p) {
  float fot = smoothstep(0.108, 0.098, uv.y);
  return (vec3(0.0015, 0.0018, 0.004) + sno(uv, 0.006) + sno(uv, 0.4) * fot) * skarm(uv);
}`,
};

export const SCENES: Record<string, SceneDef> = { band, brus, svart };
