import type { SceneDef } from '@nastasteg/lumen/reel';

/**
 * Svartvit, hård arkivbild. uP: x = utsnitt, y = ljusstyrka, z = vridning (radianer per sekund),
 * w = panorering i sidled (-1 = källans vänsterkant, 1 = högerkant).
 */
const arkiv: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ta = uTex0Size.x / uTex0Size.y;
  float s = uP.w * 7.0 + uP.x * 31.0 + uDur * 13.0;
  // Slaget: bilden kastas fram i klippet och faller tillbaka.
  float kick = exp(-uT * 9.0);
  float zoom = uP.x * (1.0 + 0.16 * kick + 0.02 * uT);
  vec2 h = (vec2(vnoise(vec2(uT * 2.2, s)), vnoise(vec2(uT * 2.0, s + 4.0))) - 0.5) * 0.022
         + (hash22(vec2(s, 2.0)) - 0.5) * 0.05 * kick;
  float a = uP.z * uT + (vnoise(vec2(uT * 1.3, s + 9.0)) - 0.5) * 0.03 * sign(abs(uP.z) + 1.0);
  vec2 c = rot(a) * p / zoom + h;
  // Panorera inom källans bredd, och spegla vid kanten så att en vridning aldrig visar tomt.
  float room = max(0.0, ta - uAspect / zoom) * 0.5;
  vec2 q = vec2((c.x + uP.w * room) / ta, c.y) + 0.5;
  q = 1.0 - abs(1.0 - mod(q, 2.0));

  vec2 px = 1.0 / uTex0Size;
  float r = 1.0 + 7.0 * kick;
  float l = 0.0, wide = 0.0;
  for (int i = 0; i < 12; i++) {
    float k = (float(i) + 0.5) / 12.0, an = float(i) * 2.399963;
    vec2 d = vec2(cos(an), sin(an)) * sqrt(k);
    l += luma(texture(uTex0, q + d * px * r).rgb);
    wide += luma(texture(uTex0, q + d * px * 9.0).rgb);
  }
  l /= 12.0; wide /= 12.0;
  l = max(l + 0.7 * (l - wide), 0.0);

  // Hård kopia: svärtan äter upp skuggorna, högdagrarna klipps mjukt.
  float e = pow(max(l - 0.035, 0.0) * 1.25, 2.1) * uP.y * 1.75;
  e = e / (1.0 + 0.85 * e);
  // Projektorlampan orkar inte riktigt.
  e *= 0.86 + 0.2 * vnoise(vec2(uT * 8.0, s + 50.0));
  float smuts = fbm3(uv * vec2(3.0, 5.0) + s);
  e *= 0.72 + 0.5 * smuts;
  return e * vec3(1.02, 1.0, 0.93);
}`,
};

/** Tomt svart, bara lite lyse i filmens botten. */
const svart: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) { return vec3(0.004) * fbm3(p * 4.0 + uT * 0.1); }`,
};

export const SCENES: Record<string, SceneDef> = { arkiv, svart };
