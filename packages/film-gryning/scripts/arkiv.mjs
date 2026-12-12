#!/usr/bin/env node
// Packar upp arkivklippen i arkiv/ till bildrutor (24/s, 540×960, beskurna till 9:16)
// i public/frames/<id>/0001.jpg … Bildrutorna checkas inte in (de går att återskapa).
//   pnpm --filter @nastasteg/film-gryning arkiv
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const clips = JSON.parse(readFileSync(join(pkg, 'arkiv/klipp.json'), 'utf8'));
const ffmpeg = process.env.FFMPEG || 'ffmpeg';

for (const c of clips) {
  const out = join(pkg, 'public/frames', c.id);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  // Beskär till 9:16 runt cx (0 = vänsterkant, 1 = högerkant), skala upp mjukt.
  const vf = `crop=ih*9/16:ih:(iw-ih*9/16)*${c.cx}:0,scale=540:960:flags=lanczos,fps=24`;
  execFileSync(ffmpeg, [
    '-v',
    'error',
    '-y',
    '-ss',
    String(c.ss),
    '-i',
    join(pkg, 'arkiv', c.src),
    '-t',
    String(c.t),
    '-vf',
    vf,
    '-q:v',
    '3',
    join(out, '%04d.jpg'),
  ]);
  console.log(c.id, readdirSync(out).length, 'bildrutor');
}
