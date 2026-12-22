import type { SceneDef } from '@nastasteg/lumen/reel';
import { arkiv } from '@nastasteg/lumen/scenes/arkiv';

/** Klippen, och ren svärta för AI:ns skärm. */
export const SCENES: Record<string, SceneDef> = {
  arkiv,
  svart: { frag: /* glsl */ `vec3 scene(vec2 uv, vec2 p) { return vec3(0.0); }` },
};
