// Platshållare för tagningar som inte är byggda än: mörkt varmt ljus som rör sig långsamt.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const utkast: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec2 c = vec2(sin(uT * 0.4 + uP.x) * 0.06, cos(uT * 0.3 + uP.x) * 0.08);
  float d = length(p - c);
  vec3 col = vec3(0.02, 0.016, 0.018) + vec3(0.9, 0.55, 0.3) * exp(-d * 6.0) * 0.35;
  col *= 0.8 + 0.4 * fbm3(p * 4.0 + uT * 0.1);
  return col;
}
`,
};
