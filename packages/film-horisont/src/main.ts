// Startar HORISONT. Två lägen:
//   ?render=1&w=1080&h=1920  – för verktygen: exponerar window.__film.renderAt(t)
//   annars                   – spelar upp i realtid (utan ljud; musiken läggs på i efterhand)
// ?t=30 hoppar till en tid, ?w/&h styr upplösningen.
import '@fontsource/ibm-plex-mono/400.css';
import { Reel } from '@nastasteg/lumen/reel';
import { DURATION, SHOTS, lookAt } from './timeline';
import { SCENES } from './scenes';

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
  await document.fonts.load('400 24px "IBM Plex Mono"', 'Eld 2026 ∀ ℂ ⟨⟩');
  const canvas = document.getElementById('film') as HTMLCanvasElement;
  const reel = new Reel(canvas, w, h, {
    duration: DURATION,
    shots: SHOTS,
    scenes: SCENES,
    look: lookAt,
    caption: { font: '"IBM Plex Mono", monospace', y: 0.3, size: 0.052, tracking: 0.06 },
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
