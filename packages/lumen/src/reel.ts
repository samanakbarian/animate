// En film är en lista tagningar på en tidslinje. Varje tagning är en scenshader
// med parametrar, ev. arkivbilder och en textskylt. Rullen ritar en bildruta för
// valfritt t: aktiva tagningar läggs ihop med sina vikter (övertoning), sedan filmpasset.

import { GL, type Program, type Target } from './gl';
import { DEFAULT_LOOK, FilmPass, type Look } from './film';
import { sceneShader } from './glsl/common';
import { drawCaptions, type CaptionStyle } from './captions';
import { shotWeight, mixLook } from './timing';

export interface Caption {
  /** Liten rad ovanför, t.ex. ett årtal. */
  year?: string;
  text: string;
  /** Sekunder in i tagningen när skylten tonar in (standard 0.25). */
  at?: number;
  /** Hur länge den syns (standard: till tagningens slut). */
  dur?: number;
}

export interface Clip {
  /** Mapp med bildrutor 0001.jpg, 0002.jpg … (relativt sidan). */
  dir: string;
  /** Antal bildrutor i mappen. */
  count: number;
  /** Första bildrutan (1-baserad). */
  from?: number;
  /** Bildrutor per sekund i källan (standard 24). */
  fps?: number;
  /** Uppspelningshastighet, <1 = slowmotion. */
  speed?: number;
}

export interface Shot {
  start: number;
  end: number;
  scene: string;
  fadeIn?: number;
  fadeOut?: number;
  params?: readonly [number, number, number, number];
  clip?: Clip;
  look?: Partial<Look>;
  caption?: Caption;
}

export interface SceneDef {
  /** GLSL som definierar `vec3 scene(vec2 uv, vec2 p)` och ger linjärt HDR-ljus. */
  frag: string;
  /** Valfritt 2D-lager (uTex1), t.ex. text på en skärm. Ritas om varje bildruta. */
  layer?: { w: number; h: number; draw: (ctx: CanvasRenderingContext2D, t: number, shot: Shot) => void };
}

export interface FilmDef {
  duration: number;
  shots: readonly Shot[];
  scenes: Record<string, SceneDef>;
  /** Filmens grundlook över tiden (t.ex. vitt i slutet). */
  look?: (t: number) => Partial<Look>;
  caption: CaptionStyle;
  /** Valfritt eget textlager i stället för skyltarna (ritas i bildens pixlar, före tonkurvan). */
  text?: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;
}

interface LiveScene {
  prog: Program;
  layerCanvas?: HTMLCanvasElement;
  layerTex?: WebGLTexture;
}

export class Reel {
  private g: GL;
  private film: FilmPass;
  private acc: Target;
  private scenes = new Map<string, LiveScene>();
  private textCanvas: HTMLCanvasElement;
  private textTex: WebGLTexture;
  private clipTex = new Map<Shot, WebGLTexture>();
  private images = new Map<string, Promise<HTMLImageElement>>();
  private blank: WebGLTexture;

  constructor(
    canvas: HTMLCanvasElement,
    readonly w: number,
    readonly h: number,
    readonly def: FilmDef,
  ) {
    canvas.width = w;
    canvas.height = h;
    this.g = new GL(canvas);
    this.film = new FilmPass(this.g, w, h);
    this.acc = this.g.target(w, h);
    for (const [name, s] of Object.entries(def.scenes)) {
      const live: LiveScene = { prog: this.g.program(sceneShader(s.frag), name) };
      if (s.layer) {
        live.layerCanvas = document.createElement('canvas');
        live.layerCanvas.width = s.layer.w;
        live.layerCanvas.height = s.layer.h;
        live.layerTex = this.g.texture(undefined, true);
      }
      this.scenes.set(name, live);
    }
    this.textCanvas = document.createElement('canvas');
    this.textCanvas.width = w;
    this.textCanvas.height = h;
    this.textTex = this.g.texture();
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    this.blank = this.g.texture(c);
  }

  private image(url: string): Promise<HTMLImageElement> {
    let p = this.images.get(url);
    if (!p) {
      p = new Promise((res, rej) => {
        const im = new Image();
        im.onload = () => res(im);
        im.onerror = () => rej(new Error('kunde inte ladda ' + url));
        im.src = url;
      });
      this.images.set(url, p);
      // Håll cachen liten: släpp de äldsta.
      if (this.images.size > 96) this.images.delete(this.images.keys().next().value!);
    }
    return p;
  }

  /** Vilken bildruta (1-baserad) ett klipp visar vid tiden lt in i tagningen. */
  static clipFrame(clip: Clip, lt: number): number {
    const i = (clip.from ?? 1) + Math.floor(lt * (clip.fps ?? 24) * (clip.speed ?? 1) + 1e-6);
    return Math.min(clip.count, Math.max(1, i));
  }

  /** Ritar bildrutan vid t. Väntar in arkivbilder så att resultatet alltid är komplett. */
  async renderAt(t: number) {
    const { g, def } = this;
    const active = def.shots.map((s) => ({ s, w: shotWeight(s, t) })).filter((a) => a.w > 0.0005);

    // Ladda arkivbilder först (allt eller inget, så ingen bildruta blir halv).
    const frames = await Promise.all(
      active.map(async ({ s }) => {
        if (!s.clip) return null;
        const i = Reel.clipFrame(s.clip, t - s.start);
        return this.image(`${s.clip.dir}/${String(i).padStart(4, '0')}.jpg`);
      }),
    );

    g.clear(this.acc);
    active.forEach(({ s, w }, idx) => {
      const live = this.scenes.get(s.scene);
      if (!live) throw new Error('okänd scen: ' + s.scene);
      const lt = t - s.start;
      let tex0 = this.blank,
        size0: [number, number] = [1, 1];
      const im = frames[idx];
      if (im) {
        let tx = this.clipTex.get(s);
        if (!tx) this.clipTex.set(s, (tx = g.texture()));
        g.upload(tx, im);
        tex0 = tx;
        size0 = [im.naturalWidth, im.naturalHeight];
      }
      const sd = def.scenes[s.scene];
      if (sd.layer && live.layerCanvas && live.layerTex) {
        const ctx = live.layerCanvas.getContext('2d')!;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, live.layerCanvas.width, live.layerCanvas.height);
        sd.layer.draw(ctx, lt, s);
        g.upload(live.layerTex, live.layerCanvas, true);
      }
      g.draw(
        live.prog,
        this.acc,
        {
          uT: lt,
          uDur: s.end - s.start,
          uK: lt / (s.end - s.start),
          uAspect: this.w / this.h,
          uRes: [this.w, this.h],
          uP: s.params ?? [0, 0, 0, 0],
          uTex0Size: size0,
        },
        { uTex0: tex0, uTex1: live.layerTex ?? this.blank },
        w,
      );
    });

    // Textskyltar.
    const ctx = this.textCanvas.getContext('2d')!;
    ctx.clearRect(0, 0, this.w, this.h);
    if (def.text) def.text(ctx, this.w, this.h, t);
    else drawCaptions(ctx, this.w, this.h, t, def.shots, def.caption);
    g.upload(this.textTex, this.textCanvas);

    const look = mixLook(
      { ...DEFAULT_LOOK, ...(def.look?.(t) ?? {}) },
      active.map(({ s, w }) => ({ look: s.look, w })),
    );
    this.film.run(this.acc, this.textTex, t, look);
    g.gl.finish();
  }
}
