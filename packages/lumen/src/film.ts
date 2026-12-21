// Emulering av gammal film: halation, blom, darr i bildgrinden, flimmer, tonkurva
// med lyft svärta, varm gradering, korn, vinjett, damm och repor.
// Allt styrs av bildrutans nummer (24 bilder/s) – samma t ger samma bild.

import { GL, type Target } from './gl';
import { COMMON, HEADER } from './glsl/common';

export interface Look {
  /** Exponering i steg (0 = oförändrat). */
  exposure: number;
  /** Kornets styrka (0..1). */
  grain: number;
  /** Röd glöd runt starka ljus, som när ljus studsar i filmens bas. */
  halation: number;
  bloom: number;
  /** Hur mycket bilden darrar i grinden. */
  weave: number;
  /** Ljusflimmer mellan bildrutor. */
  flicker: number;
  /** Lyft svärta (svart blir mörkbrunt). */
  lift: number;
  /** Värme: positivt = gult/orange i högdagrar, magenta/grönt i skuggor. */
  warmth: number;
  saturation: number;
  vignette: number;
  /** Damm och repor (0..1). */
  dust: number;
  /** Färgfransar mot kanterna. */
  fringe: number;
  /** Övertoning mot vitt (0..1), för slutet. */
  white: number;
  /** Text ovanpå graderingen och kornet (1) i stället för inbränd i filmen (0): ren vit text. */
  textAfter: number;
}

export const DEFAULT_LOOK: Look = {
  exposure: 0,
  grain: 0.55,
  halation: 0.7,
  bloom: 0.35,
  weave: 1,
  flicker: 0.5,
  lift: 0.035,
  warmth: 0.6,
  saturation: 0.82,
  vignette: 0.55,
  dust: 0.5,
  fringe: 0.5,
  white: 0,
  textAfter: 0,
};

const BRIGHT = /* glsl */ `${HEADER}
uniform sampler2D uSrc;
void main() {
  vec3 c = texture(uSrc, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  // Mjuk tröskel: bara det som är ljusare än papper bidrar.
  float k = smoothstep(0.55, 1.6, l);
  outColor = vec4(c * k, 1.0);
}`;

const BLUR = /* glsl */ `${HEADER}
uniform sampler2D uSrc;
uniform vec2 uDir; // texelsteg
void main() {
  // 9 tappar med linjär filtrering ≈ 17-tappars gauss.
  vec3 c = texture(uSrc, vUv).rgb * 0.1964825501511404;
  c += (texture(uSrc, vUv + uDir * 1.411764705882353).rgb + texture(uSrc, vUv - uDir * 1.411764705882353).rgb) * 0.2969069646728344;
  c += (texture(uSrc, vUv + uDir * 3.2941176470588234).rgb + texture(uSrc, vUv - uDir * 3.2941176470588234).rgb) * 0.09447039785044732;
  c += (texture(uSrc, vUv + uDir * 5.176470588235294).rgb + texture(uSrc, vUv - uDir * 5.176470588235294).rgb) * 0.010381362401148057;
  outColor = vec4(c, 1.0);
}`;

const FINAL = /* glsl */ `${HEADER}${COMMON}
uniform sampler2D uScene, uNear, uFar, uText;
uniform vec2 uRes;
uniform float uFrame, uT;
uniform float uExposure, uGrain, uHalation, uBloom, uWeave, uFlicker, uLift, uWarmth, uSat, uVignette, uDust, uFringe, uWhite, uTextAfter;

vec3 tonemap(vec3 x) {
  // Filmisk kurva (Hable) – mjuk axel så högdagrar blöder ut i stället för att klippas.
  const float A = 0.22, B = 0.30, C = 0.10, D = 0.20, E = 0.01, F = 0.30;
  vec3 m = ((x * (A * x + C * B) + D * E) / (x * (A * x + B) + D * F)) - E / F;
  const float W = 6.0;
  float w = ((W * (A * W + C * B) + D * E) / (W * (A * W + B) + D * F)) - E / F;
  return m / w;
}

void main() {
  float fr = uFrame;
  // Darr i bildgrinden: långsam drift plus små ryck per bildruta.
  vec2 weave = (vec2(vnoise(vec2(uT * 0.7, 3.1)), vnoise(vec2(uT * 0.6, 8.7))) - 0.5) * 0.004
             + (hash22(vec2(fr, 1.7)) - 0.5) * vec2(0.0006, 0.0011);
  vec2 uv = vUv + weave * uWeave;
  vec2 cc = uv - 0.5;

  // Färgfransar: röd och blå kanal förskjuts radiellt.
  vec2 fr2 = cc * dot(cc, cc) * 0.012 * uFringe;
  vec3 col;
  col.r = texture(uScene, uv + fr2).r;
  col.g = texture(uScene, uv).g;
  col.b = texture(uScene, uv - fr2).b;

  // Textskyltar bränns in före tonkurvan så att de glöder och får korn.
  vec4 tx = texture(uText, uv);
  // Färgen i lagret används: vit text lyser, mörk skugga under texten dämpar bakgrunden.
  col = mix(col, tx.rgb * vec3(1.05, 1.0, 0.92) * 1.2, tx.a * 0.92 * (1.0 - uTextAfter));

  vec3 near = texture(uNear, uv).rgb;
  vec3 far = texture(uFar, uv).rgb;
  // Halation: rödorange och vid. Blom: varmvit och närmare.
  col += far * vec3(1.0, 0.32, 0.10) * uHalation * 1.6;
  col += near * vec3(1.0, 0.55, 0.30) * uHalation * 0.6;
  col += (near * 0.6 + far * 0.4) * uBloom;

  // Flimmer i exponeringen per bildruta.
  float flick = 1.0 + (hash11(fr * 1.31) - 0.5) * 0.06 * uFlicker + (vnoise(vec2(uT * 3.0, 0.5)) - 0.5) * 0.05 * uFlicker;
  col *= exp2(uExposure) * flick;

  col = tonemap(col * 1.6);
  // Till bildskärmens gamma först; graderingen nedan görs i den skalan (lättare att styra).
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));

  // Gradering: varma högdagrar, svalt magentagröna skuggor, lägre mättnad.
  float l = luma(col);
  vec3 shadowTint = vec3(-0.012, 0.004, 0.022) * uWarmth;
  vec3 highTint = vec3(0.055, 0.018, -0.055) * uWarmth;
  col += shadowTint * (1.0 - smoothstep(0.0, 0.5, l)) + highTint * smoothstep(0.35, 1.0, l);
  col = mix(vec3(luma(col)), col, uSat);
  // Lyft svärta mot ett varmt mörkbrunt, och tryck ner toppen lite (ingen ren vit).
  col = mix(vec3(uLift) * vec3(1.2, 0.95, 0.8), vec3(0.97, 0.95, 0.90), col);

  // Vinjett.
  float v = smoothstep(0.95, 0.25, length(cc * vec2(1.0, 0.85)));
  col *= mix(1.0, v, uVignette);

  // Övertoning mot vitt (överexponering, inte bara blandning).
  col = mix(col, vec3(1.0, 0.985, 0.96), smoothstep(0.0, 1.0, uWhite));

  // Korn: per kanal, starkast i mellantoner, byts varje bildruta.
  vec2 gp = gl_FragCoord.xy / 1.6 + hash22(vec2(fr, 9.1)) * 1000.0;
  vec3 g = vec3(vnoise(gp), vnoise(gp + 31.7), vnoise(gp + 57.3)) - 0.5;
  g = mix(vec3(g.g), g, 0.35);
  float gm = 0.35 + 0.65 * (1.0 - abs(luma(col) - 0.45) * 1.6);
  col += g * 0.10 * uGrain * gm;

  // Damm: några prickar en enstaka bildruta, och en sällsynt vertikal repa.
  if (uDust > 0.0) {
    for (int i = 0; i < 4; i++) {
      vec3 h = hash32(vec2(fr, float(i) * 7.3));
      if (h.z < 0.35 * uDust) {
        vec2 dp = (h.xy - vUv) * vec2(uRes.x / uRes.y, 1.0);
        float r = 0.0015 + 0.003 * hash11(fr + float(i));
        float d = smoothstep(r, r * 0.3, length(dp + vec2(vnoise(vUv * 80.0 + h.xy * 9.0) * 0.002)));
        col = mix(col, (h.z < 0.12 * uDust) ? vec3(0.93, 0.9, 0.85) : vec3(0.05, 0.04, 0.03), d * 0.8);
      }
    }
    float sx = hash11(floor(uT * 0.5) * 13.1);
    float on = step(0.72, hash11(floor(uT * 0.5) * 3.7)) * uDust;
    float sline = smoothstep(0.0012, 0.0, abs(vUv.x - sx - (vnoise(vec2(uT * 2.0, 1.0)) - 0.5) * 0.01));
    col = mix(col, col * 1.25 + 0.04, sline * on * 0.5 * (0.6 + 0.4 * vnoise(vec2(vUv.y * 30.0, fr))));
  }

  // Ren text ovanpå allt (stilla, utan darr och korn) när uTextAfter > 0.
  if (uTextAfter > 0.0) {
    vec4 tl = texture(uText, vUv);
    col = mix(col, tl.rgb, tl.a * uTextAfter);
  }

  // Liten dither mot banding i mörka gradienter.
  col += (hash12(gl_FragCoord.xy + fr) - 0.5) / 255.0;
  outColor = vec4(col, 1.0);
}`;

export class FilmPass {
  private bright;
  private blur;
  private final;
  private q1: Target;
  private q2: Target;
  private e1: Target;
  private e2: Target;

  constructor(
    private g: GL,
    w: number,
    h: number,
  ) {
    this.bright = g.program(BRIGHT, 'bright');
    this.blur = g.program(BLUR, 'blur');
    this.final = g.program(FINAL, 'film');
    const qw = Math.max(1, Math.round(w / 4)),
      qh = Math.max(1, Math.round(h / 4));
    const ew = Math.max(1, Math.round(w / 16)),
      eh = Math.max(1, Math.round(h / 16));
    this.q1 = g.target(qw, qh);
    this.q2 = g.target(qw, qh);
    this.e1 = g.target(ew, eh);
    this.e2 = g.target(ew, eh);
  }

  /** Ritar scenen (HDR) med filmkänsla till skärmen. */
  run(scene: Target, text: WebGLTexture, t: number, look: Look) {
    const g = this.g;
    const { q1, q2, e1, e2 } = this;
    g.draw(this.bright, q1, {}, { uSrc: scene.tex });
    for (let i = 0; i < 2; i++) {
      g.draw(this.blur, q2, { uDir: [1 / q1.w, 0] }, { uSrc: q1.tex });
      g.draw(this.blur, q1, { uDir: [0, 1 / q1.h] }, { uSrc: q2.tex });
    }
    g.draw(this.blur, e1, { uDir: [0, 0] }, { uSrc: q1.tex });
    for (let i = 0; i < 3; i++) {
      g.draw(this.blur, e2, { uDir: [1 / e1.w, 0] }, { uSrc: e1.tex });
      g.draw(this.blur, e1, { uDir: [0, 1 / e1.h] }, { uSrc: e2.tex });
    }
    g.draw(
      this.final,
      null,
      {
        uRes: [g.canvas.width, g.canvas.height],
        uFrame: Math.floor(t * 24 + 1e-6),
        uT: t,
        uExposure: look.exposure,
        uGrain: look.grain,
        uHalation: look.halation,
        uBloom: look.bloom,
        uWeave: look.weave,
        uFlicker: look.flicker,
        uLift: look.lift,
        uWarmth: look.warmth,
        uSat: look.saturation,
        uVignette: look.vignette,
        uDust: look.dust,
        uFringe: look.fringe,
        uWhite: look.white,
        uTextAfter: look.textAfter,
      },
      { uScene: scene.tex, uNear: q1.tex, uFar: e1.tex, uText: text },
    );
  }
}
