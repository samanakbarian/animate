// Gemensam GLSL som läggs först i varje scen. Brus och hash är rena funktioner
// av koordinater (och tid som skickas in) – inget beror på bildfrekvens.

export const HEADER = /* glsl */ `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 outColor;
`;

export const COMMON = /* glsl */ `
#define PI 3.14159265
#define TAU 6.2831853

float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 hash32(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.3); a *= 0.5; }
  return s;
}
float fbm3(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.3); a *= 0.5; }
  return s / 0.875;
}

float sat(float x) { return clamp(x, 0.0, 1.0); }
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float sdCircle(vec2 p, float r) { return length(p) - r; }
float sdBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdSegment(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = sat(dot(pa, ba) / dot(ba, ba)); return length(pa - ba * h); }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// Svartkroppsliknande ramp: 0 = mörkt rött, 1 = vitgult. Värden > 1 ger HDR-glöd.
vec3 ember(float k) {
  return vec3(1.6, 0.55, 0.12) * smoothstep(0.0, 0.5, k) + vec3(0.6, 0.65, 0.45) * smoothstep(0.45, 1.0, k);
}

// Himmel i gryning: från natt (k=0) till soluppgång (k=1). y = höjd över horisonten (0..1).
vec3 dawnSky(float y, float k) {
  vec3 zen = mix(vec3(0.010, 0.014, 0.035), vec3(0.18, 0.26, 0.42), k);
  vec3 mid = mix(vec3(0.03, 0.035, 0.07), vec3(0.62, 0.50, 0.55), k);
  vec3 hor = mix(vec3(0.10, 0.06, 0.06), vec3(1.55, 0.95, 0.55), k);
  vec3 c = mix(hor, mid, smoothstep(0.0, 0.18, y));
  return mix(c, zen, smoothstep(0.12, 0.8, y));
}
`;

/** Uniformer som varje scen får. p: centrerade koordinater, y i [-0.5, 0.5]. */
export const SCENE_UNIFORMS = /* glsl */ `
uniform float uT;      // sekunder sedan tagningen började
uniform float uDur;    // tagningens längd
uniform float uK;      // uT / uDur
uniform float uAspect; // bredd / höjd
uniform vec2 uRes;
uniform vec4 uP;       // fria parametrar från tidslinjen
uniform sampler2D uTex0; // arkivbild (om tagningen har en)
uniform vec2 uTex0Size;
uniform sampler2D uTex1; // 2D-lager ritat av scenen (text på skärmar m.m.)
`;

/** Bygger en komplett scenshader av en kropp som definierar `vec3 scene(vec2 uv, vec2 p)`. */
export function sceneShader(body: string): string {
  return `${HEADER}${COMMON}${SCENE_UNIFORMS}
${body}
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  outColor = vec4(max(scene(vUv, p), 0.0), 1.0);
}`;
}
