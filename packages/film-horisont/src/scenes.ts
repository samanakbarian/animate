import type { SceneDef } from '@nastasteg/lumen/reel';
import { arkiv } from '@nastasteg/lumen/scenes/arkiv';
import { skarm } from '@nastasteg/lumen/scenes/skarm';

/** Samma två scener som GRYNING: arkivfilm och AI-skärmar. */
export const SCENES: Record<string, SceneDef> = { arkiv, skarm };
