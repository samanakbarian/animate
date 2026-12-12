import type { SceneDef } from '@nastasteg/lumen/reel';
import { arkiv } from './arkiv';
import { skarm } from './skarm';

/** Allt är arkivfilm, utom AI-erans skärmar (kod, chatt, Lean). */
export const SCENES: Record<string, SceneDef> = { arkiv, skarm };
