import type { SceneDef } from '@nastasteg/lumen/reel';

/** Arkivbild beskuren till stående. uP: x och y = mitt i källan, z = zoom, w = ljus. */
const arkiv: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ta = uTex0Size.x / uTex0Size.y;
  float z = uP.z * 1.01 * (1.0 + 0.012 * uT);
  float w = uAspect / ta;
  float m = 0.5 * w / z;
  vec2 q = vec2(clamp(uP.x, min(m, 0.5), max(1.0 - m, 0.5)) + (uv.x - 0.5) * w / z, clamp(uP.y, min(0.5 / z, 0.5), max(1.0 - 0.5 / z, 0.5)) + (uv.y - 0.5) / z);
  // Där bilden tar slut går den mjukt ut i mörkret.
  vec2 k = smoothstep(vec2(0.0), vec2(0.05, 0.34), q) * smoothstep(vec2(0.0), vec2(0.05, 0.34), 1.0 - q);
  float kant = z < 1.0 ? k.x * k.y : 1.0;
  // Låg upplösning blir mjuk, inte kantig: ett litet medelvärde runt punkten.
  vec2 e = 0.45 / uTex0Size;
  vec3 c = 0.25 * (texture(uTex0, q + e).rgb + texture(uTex0, q - e).rgb + texture(uTex0, q + vec2(e.x, -e.y)).rgb + texture(uTex0, q + vec2(-e.x, e.y)).rgb);
  // Djupa skuggor: svart ska vara svart.
  c = max(c - 0.045, 0.0) * 1.06;
  c = pow(c, vec3(2.05)) * 1.55 * uP.w;
  return c * kant;
}`,
};

const jorden: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec2 q = (uv - 0.5) / (1.0 + 0.006 * uT) + 0.5;
  vec3 c = texture(uTex0, clamp(q, 0.002, 0.998)).rgb;
  c = pow(max(c - 0.05, 0.0) * 1.15, vec3(1.35)) * 1.5;
  // Tänds långsamt och slocknar helt, så att nästa bild kommer ur svart.
  return c * smoothstep(0.6, 2.8, uT) * (1.0 - smoothstep(6.4, 8.4, uT));
}`,
};

export const SCENES: Record<string, SceneDef> = { arkiv, jorden };
