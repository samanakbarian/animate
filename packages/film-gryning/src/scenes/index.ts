import type { SceneDef } from '@nastasteg/lumen/reel';
import { eld } from './eld';
import { arkiv } from './arkiv';
import { skarm } from './skarm';
import { gryning } from './gryning';
import { utkast } from './utkast';

export const SCENES: Record<string, SceneDef> = { eld, arkiv, skarm, gryning, utkast };
