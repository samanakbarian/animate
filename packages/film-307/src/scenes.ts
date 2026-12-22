import type { SceneDef } from '@nastasteg/lumen/reel';

/** Klockans röda sken, som faller in från nedre vänstra kanten. */
const SKEN = /* glsl */ `
vec3 redSpill(vec2 uv, float seed) {
  float d = length((uv - vec2(-0.05, 0.12)) * vec2(0.9, 1.25));
  float f = 0.88 + 0.12 * vnoise(vec2(uT * 5.0, seed));
  return vec3(1.0, 0.07, 0.03) * exp(-d * 2.6) * f;
}`;

/**
 * Smutsig handhållen nattbild. uP: x = utsnitt (1.1 = tio procent inzoomat), y = ljusstyrka,
 * z = oskärpa (0..1), w = frö så att varje tagning skakar på sitt sätt.
 */
const natt: SceneDef = {
  frag: /* glsl */ `${SKEN}
vec3 grab(vec2 c) {
  vec2 d = c;
  float ta = uTex0Size.x / uTex0Size.y;
  if (ta > uAspect) d.x *= uAspect / ta; else d.y *= ta / uAspect;
  return texture(uTex0, clamp(d + 0.5, 0.002, 0.998)).rgb;
}
vec3 scene(vec2 uv, vec2 p) {
  float s = uP.w * 17.3;
  // Handen som håller kameran: långsam andning, små muskelryck och en knyck vid klippet.
  vec2 h = (vec2(vnoise(vec2(uT * 0.9, s)), vnoise(vec2(uT * 0.8, s + 4.0))) - 0.5) * 0.050
         + (vec2(vnoise(vec2(uT * 4.3, s + 8.0)), vnoise(vec2(uT * 4.9, s + 11.0))) - 0.5) * 0.011;
  float kick = exp(-uT * 7.0);
  h += (hash22(vec2(s, 2.0)) - 0.5) * 0.05 * kick;
  float a = (vnoise(vec2(uT * 0.7, s + 21.0)) - 0.5) * 0.045;
  vec2 c = rot(a) * ((uv - 0.5) * vec2(uAspect, 1.0)) / vec2(uAspect, 1.0);
  c = c / (uP.x + 0.02 * uT) + h;

  // Skärpan letar: tappad i klippet, och glider bort ibland.
  float hunt = smoothstep(0.62, 0.95, vnoise(vec2(uT * 0.8, s + 33.0)));
  float r = 0.0012 + 0.016 * uP.z + 0.011 * kick + 0.006 * hunt;
  vec3 tx = vec3(0.0);
  for (int i = 0; i < 20; i++) {
    float k = (float(i) + 0.5) / 20.0;
    float an = float(i) * 2.399963;
    tx += grab(c + vec2(cos(an), sin(an) * uAspect) * sqrt(k) * r);
  }
  tx /= 20.0;

  // Hård, underexponerad film: svärtan äter upp skuggorna, bara det belysta finns kvar.
  float l = luma(tx);
  float e = max(l - 0.022, 0.0) * 2.1;
  e = pow(e, 1.95) * uP.y * 1.75;
  e = e / (1.0 + 0.75 * e);
  vec3 hue = clamp(tx / max(l, 0.02), 0.0, 2.2);
  // Sjukligt lysrörsgrönt i mörkret, smutsgult i ljuset.
  vec3 ton = mix(vec3(0.62, 0.98, 0.80), vec3(1.02, 0.97, 0.74), smoothstep(0.03, 0.45, e));
  vec3 col = mix(vec3(1.0), hue, 0.55) * ton * e;
  // Skärmljuset flackar.
  col *= 0.82 + 0.26 * vnoise(vec2(uT * 6.0, s + 50.0));

  // Klockans röda ljus träffar det som finns i bilden, och dimman framför linsen.
  vec3 red = redSpill(uv, s);
  col += red * (1.5 * l + 0.012);

  // Fet lins: fläckar som dämpar och sprider.
  float smuts = fbm3(uv * vec2(3.0, 5.0) + 3.7);
  col *= 0.70 + 0.55 * smuts;
  col += vec3(0.012, 0.014, 0.010) * smoothstep(0.45, 0.8, smuts);
  return col;
}`,
};

/** Mörkt rum: ingen bild, bara klockans sken i dammet. */
const svart: SceneDef = {
  frag: /* glsl */ `${SKEN}
vec3 scene(vec2 uv, vec2 p) {
  float d = fbm3(p * 3.0 + vec2(uT * 0.05, uT * 0.03));
  float halo = exp(-length((uv - vec2(0.5, 0.60)) * vec2(1.0, 1.5)) * 4.5);
  float f = 0.9 + 0.1 * vnoise(vec2(uT * 5.0, 3.0));
  return vec3(0.16, 0.012, 0.006) * halo * (0.4 + d) * f + vec3(0.004, 0.005, 0.004) * d;
}`,
};

/** Jorden: samma smuts, men stilla. */
const jorden: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec2 h = (vec2(vnoise(vec2(uT * 0.5, 3.0)), vnoise(vec2(uT * 0.45, 9.0))) - 0.5) * 0.012;
  vec2 c = (uv - 0.5) / uP.x + h;
  float ta = uTex0Size.x / uTex0Size.y;
  if (ta > uAspect) c.x *= uAspect / ta; else c.y *= ta / uAspect;
  vec3 tx = texture(uTex0, c + 0.5).rgb;
  float l = max(luma(tx) - 0.05, 0.0);
  return mix(vec3(l), tx * l / max(luma(tx), 0.02), 0.6) * vec3(1.05, 0.98, 0.82) * uP.y;
}`,
};

export const SCENES: Record<string, SceneDef> = { natt, svart, jorden };
