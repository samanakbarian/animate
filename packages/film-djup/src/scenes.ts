import type { SceneDef } from '@nastasteg/lumen/reel';

/**
 * Undervattenskamera med dålig kabel. uP: x = utsnitt, y = ljusstyrka, z = svärta (vad som räknas
 * som tomt vatten), w = utsnittets mitt i sidled (0–1 i källan). lampa = GLSL-uttryck för ljuset.
 */
const kamera = (lampa: string): SceneDef => ({
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ta = uTex0Size.x / uTex0Size.y;
  float s = uP.w * 37.0 + uP.x * 11.0 + uDur * 7.0;
  float kick = exp(-uT * 8.0);
  // Farkosten driver: tung, långsam rörelse.
  vec2 h = (vec2(vnoise(vec2(uT * 0.45, s)), vnoise(vec2(uT * 0.4, s + 4.0))) - 0.5) * vec2(0.05, 0.04);
  float a = (vnoise(vec2(uT * 0.35, s + 21.0)) - 0.5) * 0.06;
  vec2 c = rot(a) * p / (uP.x * (1.03 + 0.012 * uT)) + h;
  // Kabelfel: rader som glider i sidled, mest i klippet.
  float rad = floor(uv.y * 150.0);
  float fel = step(0.93 - 0.5 * kick, vnoise(vec2(rad * 0.13, floor(uT * 12.0) + s)));
  c.x += fel * (hash22(vec2(rad, floor(uT * 24.0))).x - 0.5) * (0.012 + 0.10 * kick);
  vec2 q = vec2(uP.w + c.x / ta, c.y + 0.5);
  q = 1.0 - abs(1.0 - mod(q, 2.0));

  vec2 px = 1.0 / uTex0Size;
  vec3 tx = vec3(0.0), wide = vec3(0.0);
  for (int i = 0; i < 12; i++) {
    float k = (float(i) + 0.5) / 12.0, an = float(i) * 2.399963;
    vec2 d = vec2(cos(an), sin(an)) * sqrt(k);
    tx += texture(uTex0, clamp(q + d * px * (1.1 + 5.0 * kick), 0.001, 0.999)).rgb;
    // Färgen har sämre upplösning än ljuset och släpar åt höger, som i analog video.
    wide += texture(uTex0, clamp(q + (d * vec2(9.0, 2.0) - vec2(4.0, 0.0)) * px, 0.001, 0.999)).rgb;
  }
  tx /= 12.0; wide /= 12.0;

  // Blått räknas knappt: vattnet blir svart, och bara det lampan träffar finns kvar.
  float l = dot(tx, vec3(0.55, 0.45, 0.04));
  float e = pow(max(l - uP.z, 0.0) * 1.7, 1.45) * uP.y * 1.5;
  e = e / (1.0 + 0.8 * e);
  // Rött är kvar som rött, resten drar åt sjukt grönt.
  float rod = smoothstep(0.05, 0.32, wide.r - max(wide.g, wide.b * 0.75));
  vec3 ton = mix(vec3(0.66, 1.0, 0.86), vec3(1.0, 0.98, 0.84), smoothstep(0.1, 0.6, e));
  ton = mix(ton, vec3(1.15, 0.10, 0.045), rod);
  // Lampan når bara mitten.
  float kon = smoothstep(0.72, 0.10, length((uv - vec2(0.5, 0.54)) * vec2(1.0, 0.95)));
  float ljus = ${lampa};
  vec3 col = ton * e * (0.10 + 1.05 * kon) * ljus;
  // Grumligt vatten framför linsen och videobrus i svärtan.
  col += vec3(0.010, 0.020, 0.018) * fbm3(p * 2.2 + vec2(uT * 0.10, uT * 0.22 + s)) * (0.3 + kon) * ljus;
  col += vec3(0.5, 0.8, 0.7) * 0.020 * fel;
  col *= 0.90 + 0.10 * sin(uv.y * uRes.y * 1.5708);
  return col;
}`,
});

/** Lampan flimrar till några gånger och dör, en dryg sekund före klippet. */
const DOR = `(uT < 2.1 ? 1.0 : uT < 2.9 ? step(0.45, hash22(vec2(floor(uT * 14.0), 3.0))).x * 0.8 : 0.0)`;

const svart: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) { return vec3(0.003, 0.005, 0.005) * fbm3(p * 3.0 + uT * 0.2); }`,
};

const jorden: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec2 q = (uv - 0.5) / (1.0 + 0.006 * uT) + 0.5;
  vec3 c = texture(uTex0, clamp(q, 0.002, 0.998)).rgb;
  c = pow(max(c - 0.05, 0.0) * 1.15, vec3(1.35)) * 1.5;
  return c * smoothstep(0.0, 0.8, uT);
}`,
};

export const SCENES: Record<string, SceneDef> = {
  djup: kamera('(0.88 + 0.16 * vnoise(vec2(uT * 5.0, s + 50.0)))'),
  slocknar: kamera(DOR),
  svart,
  jorden,
};
