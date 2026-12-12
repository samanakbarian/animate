// Arkivfilm: en bildruta ur ett klipp (uTex0), beskuren för att fylla bilden,
// med en långsam inzoomning. Svartvitt blir varmt monokromt i filmpasset.
// uP: x = inzoomning, y = ljusstyrka (0 = standard), z = värme i tonen.
import type { SceneDef } from '@nastasteg/lumen/reel';

export const arkiv: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float s = 1.0 - uP.x * uK;
  vec2 c = (uv - 0.5) * s + vec2(0.0, 0.006 * uK);
  // Fyll bilden (cover) oavsett källans format.
  float ta = uTex0Size.x / uTex0Size.y;
  if (ta > uAspect) c.x *= uAspect / ta; else c.y *= ta / uAspect;
  vec3 tx = texture(uTex0, c + 0.5).rgb;
  float l = luma(tx);
  l = smoothstep(0.04, 0.96, l);
  l = pow(l, 1.12);
  float gain = uP.y > 0.0 ? uP.y : 0.95;
  vec3 tone = mix(vec3(1.0), vec3(1.0, 0.9, 0.76), uP.z);
  vec3 col = vec3(l) * tone * gain;
  // Toppar lite hetare så att halationen tar i dem.
  col += vec3(1.0, 0.85, 0.65) * pow(l, 6.0) * 0.5;
  return col;
}
`,
};
