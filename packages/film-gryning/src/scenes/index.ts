import type { SceneDef } from '@nastasteg/lumen/reel';
import { eld } from './eld';
import { hjul } from './hjul';
import { skrift } from './skrift';
import { arkiv } from './arkiv';
import { glodlampa } from './glodlampa';
import { dator } from './dator';
import { webb } from './webb';
import { telefon } from './telefon';
import { nat } from './nat';
import { go } from './go';
import { uppmarksamhet } from './uppmarksamhet';
import { skarm } from './skarm';
import { protein } from './protein';
import { papper } from './papper';
import { skarmar } from './skarmar';
import { server } from './server';
import { punkter } from './punkter';
import { gryning } from './gryning';

export const SCENES: Record<string, SceneDef> = {
  eld,
  hjul,
  skrift,
  arkiv,
  glodlampa,
  dator,
  webb,
  telefon,
  nat,
  go,
  uppmarksamhet,
  skarm,
  protein,
  papper,
  skarmar,
  server,
  punkter,
  gryning,
};
