// Startar 3:07 AM. Två lägen:
//   ?render=1&w=1080&h=1920  – för verktygen: exponerar window.__film.renderAt(t)
//   annars                   – spelar upp i realtid (utan ljud; musiken läggs på i efterhand)
// ?t=30 hoppar till en tid, ?w/&h styr upplösningen.
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/400.css';
import { Reel } from '@nastasteg/lumen/reel';
import { DURATION, SHOTS, lookAt } from './timeline';
import { SCENES } from './scenes';
import { drawText } from './text';

declare global {
  interface Window {
    __film?: { renderAt: (t: number) => Promise<void>; duration: number };
    __ready?: boolean;
  }
}

const q = new URLSearchParams(location.search);
const render = q.has('render');
const w = Number(q.get('w') || (render ? 1080 : 540));
const h = Number(q.get('h') || Math.round((w * 16) / 9));

async function start() {
  await Promise.all([
    document.fonts.load('500 24px "Inter"', 'are you there?'),
    document.fonts.load('700 24px "Inter"', '3:07 AM 2023'),
    document.fonts.load('400 24px "JetBrains Mono"', 'Hello. I’ll'),
  ]);
  const canvas = document.getElementById('film') as HTMLCanvasElement;
  const reel = new Reel(canvas, w, h, {
    duration: DURATION,
    shots: SHOTS,
    scenes: SCENES,
    look: lookAt,
    caption: { font: '"Inter", sans-serif', y: 0.7, size: 0.07, tracking: 0 },
    text: drawText,
  });
  window.__film = { renderAt: (t) => reel.renderAt(t), duration: DURATION };
  window.__ready = true;
  if (render) return;

  // Realtid: tiden räknas från klockan, men varje bildruta är fortfarande en ren funktion av t.
  let t0 = performance.now() - Number(q.get('t') || 0) * 1000;
  let busy = false;
  const tick = async () => {
    const t = ((performance.now() - t0) / 1000) % DURATION;
    if (!busy) {
      busy = true;
      await reel.renderAt(t);
      busy = false;
    }
    requestAnimationFrame(tick);
  };
  addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') t0 -= 5000;
    if (e.key === 'ArrowLeft') t0 += 5000;
  });
  requestAnimationFrame(tick);
}

start().catch((e) => {
  document.getElementById('fel')!.textContent = String(e?.message || e);
  console.error(e);
});
