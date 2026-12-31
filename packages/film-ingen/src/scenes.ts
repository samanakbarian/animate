import type { SceneDef } from '@nastasteg/lumen/reel';

/** Arkivbild beskuren till stående. uP: x och y = mitt i källan, z = zoom, w = ljus. */
const arkiv: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float ta = uTex0Size.x / uTex0Size.y;
  float z = uP.z * 1.01 * (1.0 + 0.012 * uT);
  float w = uAspect / ta;
  float m = 0.5 * w / z;
  vec2 q = vec2(clamp(uP.x, min(m, 0.5), max(1.0 - m, 0.5)) + (uv.x - 0.5) * w / z, clamp(uP.y, min(0.5 / z, 0.5), max(1.0 - 0.5 / z, 0.5)) + (uv.y - 0.5) / z);
  // Där bilden tar slut går den mjukt ut i mörkret.
  vec2 k = smoothstep(vec2(0.0), vec2(0.05, 0.34), q) * smoothstep(vec2(0.0), vec2(0.05, 0.34), 1.0 - q);
  float kant = z < 1.0 ? k.x * k.y : 1.0;
  // Låg upplösning blir mjuk, inte kantig: ett litet medelvärde runt punkten.
  vec2 e = 0.45 / uTex0Size;
  vec3 c = 0.25 * (texture(uTex0, q + e).rgb + texture(uTex0, q - e).rgb + texture(uTex0, q + vec2(e.x, -e.y)).rgb + texture(uTex0, q + vec2(-e.x, e.y)).rgb);
  // Djupa skuggor: svart ska vara svart.
  c = max(c - 0.045, 0.0) * 1.06;
  c = pow(c, vec3(2.05)) * 1.55 * uP.w;
  return c * kant;
}`,
};

/**
 * Efterbild: människan finns kvar i mörkret som filmkorn, en stund. uP: x = mitt i källan, y = ljus, z = hur mycket som
 * redan är glömt (0–1), w = hur mycket mer som glöms per sekund. Först går ansiktet, sedan formen, sedan allt.
 */
const efterbild: SceneDef = {
  frag: /* glsl */ `
float ljus(vec2 q, float r) {
  // Mjukt medelvärde på en spiral. Större radie: dragen i ansiktet går inte längre att se.
  float s = 0.0;
  for (int i = 0; i < 28; i++) {
    float f = float(i) + 0.5;
    float a = f * 2.39996;
    s += dot(texture(uTex0, clamp(q + vec2(cos(a), sin(a) * uTex0Size.x / uTex0Size.y) * sqrt(f / 28.0) * r, 0.002, 0.998)).rgb, vec3(0.3, 0.5, 0.2));
  }
  return s / 28.0;
}
vec3 scene(vec2 uv, vec2 p) {
  float g = clamp(uP.z + uP.w * uT, 0.0, 1.0);
  float w = uAspect / (uTex0Size.x / uTex0Size.y);
  // Varje korn sitter på sin plats och driver sedan iväg, uppåt och åt sidan, ju mer som är glömt.
  vec3 sum = vec3(0.0);
  for (int lager = 0; lager < 5; lager++) {
    float l = float(lager);
    float m = 470.0 - 45.0 * l;
    // Varje lager är vridet åt sitt håll, annars syns rutnätet som en väv.
    float a = 0.5 + l * 1.17;
    mat2 R = mat2(cos(a), sin(a), -sin(a), cos(a));
    vec2 skarm = vec2((uv.x - 0.5) * uAspect, uv.y - 0.5);
    vec2 drift = vec2(vnoise(uv * 3.0 + vec2(uT * 0.25, l * 7.0)) - 0.5, vnoise(uv * 3.0 + vec2(l * 3.0 + 9.0, uT * 0.2)) - 0.7) * g * g * (0.1 + 0.05 * l);
    vec2 cell = R * (skarm + drift) * m;
    vec2 id = floor(cell);
    vec2 h = hash22(id + l * 31.0);
    vec2 mitt = 0.25 + 0.5 * h;
    vec2 u = ((id + mitt) / m) * R;
    vec2 q = vec2(uP.x + u.x / uAspect * w, u.y + 0.5);
    float inne = step(0.0, q.x) * step(q.x, 1.0);
    float v = ljus(q, 0.004 + 0.085 * smoothstep(0.08, 0.8, g));
    v = smoothstep(0.34, 0.92, v * uP.y);
    // Kornet slocknar när glömskan når dess egen gräns.
    float egen = hash12(id + l * 17.0);
    float kvar = smoothstep(0.0, 0.15, egen * 0.6 + v * 0.75 - g * 1.3);
    float prick = smoothstep(0.34, 0.08, length(cell - id - mitt) / (0.6 + 0.9 * h.y));
    float blink = 0.6 + 0.8 * hash12(id + floor(uT * 12.0));
    sum += vec3(v * kvar * prick * blink * (0.35 + 1.1 * egen) * inne);
  }
  return sum * vec3(1.0, 0.95, 0.87) * 0.85;
}`,
};

/**
 * Ansiktet smälter: allt är vanlig film, men ögon, näsa och mun flyter ut tills man bara nästan känner igen personen. uP: x = mitt i källan,
 * y = ansiktets halva höjd (del av bildhöjden), z och w = ansiktets mitt på skärmen.
 */
const ansiktslos: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float w = uAspect / (uTex0Size.x / uTex0Size.y);
  vec2 d = (uv - uP.zw) * vec2(uAspect, 1.0) / (uP.y * vec2(0.78, 1.0));
  float g = smoothstep(0.7, 3.2, uT) * smoothstep(1.25, 0.7, length(d));
  float r = 0.002 + uP.y * 0.46 * g;
  vec3 c = vec3(0.0);
  float vikt = 0.0;
  for (int i = 0; i < 96; i++) {
    float f = float(i) + 0.5;
    float a = f * 2.39996;
    vec2 u = uv + vec2(cos(a) / uAspect, sin(a)) * sqrt(f / 96.0) * r;
    vec3 s = texture(uTex0, clamp(vec2(uP.x + (u.x - 0.5) * w, u.y), 0.002, 0.998)).rgb;
    // Huden väger lite tyngre än ögon och mun, så att dragen bleknar men huvudets skuggor finns kvar.
    float k = mix(1.0, 0.4 + 0.6 * smoothstep(0.3, 0.7, s.g), g) * exp(-2.2 * f / 96.0);
    c += s * k;
    vikt += k;
  }
  c = max(c / vikt - 0.045, 0.0) * 1.06;
  // Ljuset sjunker medan hon står kvar.
  return pow(c, vec3(2.05)) * 1.45 * (1.0 - 0.72 * smoothstep(2.2, 4.8, uT));
}`,
};

/** Hela rummet krymper bort i mörkret tills det är en prick, där jorden sedan tänds. uP: x = mitt i källan, w = ljus. */
const krymp: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  float w = uAspect / (uTex0Size.x / uTex0Size.y);
  float s = mix(1.0, 0.045, pow(smoothstep(0.8, 6.2, uT), 0.75));
  // Pricken hamnar där jorden sedan tänds.
  vec2 u = (uv - mix(vec2(0.305, 0.55), vec2(0.5), s)) / s;
  vec2 q = vec2(uP.x + u.x * w, 0.5 + u.y);
  float rund = smoothstep(0.5, 0.18, length(u * vec2(uAspect * 1.3, 1.0)));
  float hel = 1.0 - smoothstep(0.0, 1.0, uT);
  vec3 c = texture(uTex0, clamp(q, 0.002, 0.998)).rgb;
  c = pow(max(c - 0.045, 0.0) * 1.06, vec3(2.05)) * 1.55 * uP.w;
  float inne = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
  return c * inne * max(rund, hel);
}`,
};

const jorden: SceneDef = {
  frag: /* glsl */ `
vec3 scene(vec2 uv, vec2 p) {
  vec2 q = (uv - 0.5) / (1.0 + 0.006 * uT) + 0.5;
  vec3 c = texture(uTex0, clamp(q, 0.002, 0.998)).rgb;
  c = pow(max(c - 0.05, 0.0) * 1.15, vec3(1.35)) * 1.5;
  return c * smoothstep(0.2, 2.6, uT);
}`,
};

export const SCENES: Record<string, SceneDef> = { arkiv, efterbild, ansiktslos, krymp, jorden };
