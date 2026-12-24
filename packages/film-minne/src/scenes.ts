import type { SceneDef } from '@nastasteg/lumen/reel';
import { PHOTO } from './timeline';

/** Albumsidan: svart kartong med fibrer, och fotots läge på den. */
const SIDA = /* glsl */ `
vec3 kartong(vec2 uv) {
  vec2 q = uv * vec2(uAspect, 1.0);
  float f = 0.5 * vnoise(q * 210.0) + 0.3 * vnoise(q * vec2(60.0, 420.0)) + 0.5 * vnoise(q * 9.0);
  return vec3(0.0066, 0.0062, 0.0060) * (0.45 + f);
}
// Avstånd till fotots kant (negativt inuti), i bildhöjder.
float foto(vec2 uv) {
  vec2 q = abs(vec2((uv.x - 0.5) * uAspect, uv.y - ${(1 - PHOTO.y).toFixed(4)})) - vec2(${(PHOTO.w / 2).toFixed(4)} * uAspect, ${(PHOTO.h / 2).toFixed(4)}) + 0.006;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.006;
}`;

/** Ett rörligt foto. uP: x, y = mitt i källan (y uppifrån), z = zoom, w = ljus. */
const album: SceneDef = {
  frag: /* glsl */ `${SIDA}
vec3 scene(vec2 uv, vec2 p) {
  float d = foto(uv);
  vec3 sida = kartong(uv);
  if (d > 0.002) return sida;
  vec2 f = vec2((uv.x - 0.5) / ${PHOTO.w.toFixed(4)}, (uv.y - ${(1 - PHOTO.y).toFixed(4)}) / ${PHOTO.h.toFixed(4)});
  float fa = ${(PHOTO.w / PHOTO.h).toFixed(5)} * uAspect;
  float ta = uTex0Size.x / uTex0Size.y;
  // Fyll fotot utan att dra i bilden, med en knappt märkbar inzoomning.
  float z = uP.z * (1.03 + 0.004 * uT);
  vec2 s = ta > fa ? vec2(fa / ta, 1.0) : vec2(1.0, ta / fa);
  vec2 m = s * 0.5 / z;
  vec2 q = clamp(vec2(uP.x, 1.0 - uP.y), m, 1.0 - m) + f * s / z;
  vec3 c = texture(uTex0, q).rgb;
  c = pow(c, vec3(1.75)) * 1.25 * uP.w;
  // Urblekt: skuggorna är aldrig helt svarta i ett gammalt foto.
  c = c * 0.95 + vec3(0.006, 0.0056, 0.0055);
  // Jordens foto är nästan svart: papperet syns ändå svagt.
  if (ta < 1.0) c += vec3(0.007, 0.0072, 0.008);
  // Kopian har mörknat i kanterna.
  c *= 0.62 + 0.38 * smoothstep(0.0, -0.05, d);
  return mix(sida, c, smoothstep(0.0009, -0.0009, d));
}`,
};

const sida: SceneDef = {
  frag: /* glsl */ `${SIDA}
vec3 scene(vec2 uv, vec2 p) { return kartong(uv); }`,
};

export const SCENES: Record<string, SceneDef> = { album, sida };
