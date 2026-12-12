#!/usr/bin/env node
// Renderar en Lumen-film (packages/film-<namn>) till MP4 utan ljud, bildruta för bildruta.
//   pnpm reel -- --film gryning --w 1080 --h 1920 --out out/gryning.mp4
// Valfritt: --from 40 --to 48 (bara ett avsnitt), --fps 24, --crf 18.
// Bygg filmen först: pnpm --filter @nastasteg/film-<namn> build (och `arkiv` om den har arkivklipp).
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, createReadStream, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../../..');
const argv = process.argv.slice(2).filter((a) => a !== '--');
const opt = (k, d) => {
  const i = argv.indexOf('--' + k);
  return i >= 0 ? argv[i + 1] : d;
};
const film = opt('film', 'gryning');
const W = Number(opt('w', 1080)),
  H = Number(opt('h', 1920));
const fps = Number(opt('fps', 24));
const out = resolve(root, opt('out', `out/${film}.mp4`));
const dist = join(root, `packages/film-${film}/dist`);
if (!existsSync(join(dist, 'index.html'))) throw new Error(`bygg filmen först: ${dist} saknas`);
mkdirSync(dirname(out), { recursive: true });

let ffmpeg = 'ffmpeg';
try {
  ffmpeg = (await import('ffmpeg-static')).default || 'ffmpeg';
} catch {
  // ffmpeg-static saknas – använd ffmpeg från PATH.
}

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.jpg': 'image/jpeg',
};
const server = createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  const p = join(dist, url === '/' ? 'index.html' : url);
  if (!existsSync(p) || statSync(p).isDirectory()) {
    res.writeHead(404);
    return res.end();
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' });
  createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));

const { chromium } = await import('playwright');
const browser = await chromium.launch({
  headless: true,
  executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined,
  args:
    process.env.RENDER_GL === 'swiftshader'
      ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
      : ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: W, height: H } });
page.on('pageerror', (e) => console.log('[sidfel]', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/?render=1&w=${W}&h=${H}`);
await page.waitForFunction(() => window.__ready === true, null, { timeout: 0 });
const duration = await page.evaluate(() => window.__film.duration);
const from = Number(opt('from', 0)),
  to = Number(opt('to', duration));
const n = Math.round((to - from) * fps);

const ff = spawn(
  ffmpeg,
  [
    '-v',
    'error',
    '-y',
    '-f',
    'image2pipe',
    '-framerate',
    String(fps),
    '-i',
    '-',
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    opt('crf', '18'),
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    out,
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
const canvas = page.locator('canvas');
const t0 = Date.now();
for (let i = 0; i < n; i++) {
  const t = from + i / fps;
  await page.evaluate((tt) => window.__film.renderAt(tt), t);
  const png = await canvas.screenshot({ type: 'png' });
  if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % 48 === 0) {
    const s = (Date.now() - t0) / 1000;
    console.log(`${i}/${n} bildrutor, ${s.toFixed(0)} s, ~${((s / (i + 1)) * (n - i - 1)).toFixed(0)} s kvar`);
  }
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await browser.close();
server.close();
console.log('klart:', out);
