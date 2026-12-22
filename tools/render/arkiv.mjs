#!/usr/bin/env node
// Packar upp en Lumen-films arkivklipp (packages/film-<namn>/arkiv/*.mp4 enligt klipp.json) till
// bildrutor (24/s, beskurna till 9:16) i public/frames/<id>/0001.jpg … Bildrutorna checkas inte in.
//   pnpm arkiv -- --film gryning
// Fält i klipp.json: id, src, ss (start i källan), t (sekunder ur källan), cx (beskärning, 0 = vänster,
// 1 = höger), valfritt speed (tidsförvrängning: 100 = hundra gånger fortare) och hd (1080×1920 i
// stället för 540×960, för skarpa källor). hel behåller hela bilden (höjd 960); då beskär scenen själv.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const film = opt('film', 'gryning');
const only = opt('id', null);
const root = resolve(fileURLToPath(import.meta.url), '../../..');
const pkg = join(root, `packages/film-${film}`);
const clips = JSON.parse(readFileSync(join(pkg, 'arkiv/klipp.json'), 'utf8'));
const ffmpeg = process.env.FFMPEG || 'ffmpeg';

for (const c of clips) {
  if (only && c.id !== only) continue;
  const out = join(pkg, 'public/frames', c.id);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const size = c.hd ? '1080:1920' : '540:960';
  const speed = c.speed ? `setpts=PTS/${c.speed},` : '';
  // Beskär till 9:16 runt cx, skala mjukt, ev. tidsförvrängning, 24 bilder/s.
  const crop = c.hel ? 'scale=-2:960:flags=lanczos' : `crop=ih*9/16:ih:(iw-ih*9/16)*${c.cx}:0,scale=${size}:flags=lanczos`;
  const vf = `${crop},${speed}fps=24`;
  execFileSync(ffmpeg, [
    '-v',
    'error',
    '-y',
    '-ss',
    String(c.ss),
    '-t',
    String(c.t),
    '-i',
    join(pkg, 'arkiv', c.src),
    '-vf',
    vf,
    '-q:v',
    '3',
    join(out, '%04d.jpg'),
  ]);
  console.log(c.id, readdirSync(out).length, 'bildrutor');
}
