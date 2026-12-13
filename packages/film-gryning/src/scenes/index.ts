import type { SceneDef } from '@nastasteg/lumen/reel';
import { arkiv } from '@nastasteg/lumen/scenes/arkiv';
import { skarm } from '@nastasteg/lumen/scenes/skarm';

/** Allt är arkivfilm, utom AI-erans skärmar (kod, chatt, Lean). Scenerna delas med HORISONT. */
export const SCENES: Record<string, SceneDef> = { arkiv, skarm };
