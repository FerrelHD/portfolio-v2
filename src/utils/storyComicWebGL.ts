import type { CoverBox } from './storyComicMath';

export type PanelKind = 'walk' | 'face' | 'bridge' | 'gate' | 'steps';

export interface WalkRenderParams {
  cover: CoverBox;
  time: number;
  ptrX: number;
  ptrY: number;
  scroll: number;
  reveal: number;
  lanternX: number;
  lanternY: number;
  footX: number;
  footY: number;
  aspect: number;
}

export interface FaceRenderParams {
  cover: CoverBox;
  time: number;
  ptrX: number;
  ptrY: number;
  scroll: number;
  grow: number;
  aspect: number;
}

export interface BridgeRenderParams {
  cover: CoverBox;
  time: number;
  ptrX: number;
  ptrY: number;
  scroll: number;
  reveal: number;
  lanternX: number;
  lanternY: number;
  footX: number;
  footY: number;
  aspect: number;
}

export interface GateRenderParams {
  cover: CoverBox;
  time: number;
  ptrX: number;
  ptrY: number;
  scroll: number;
  reveal: number;
  push: number;
  lanternX: number;
  lanternY: number;
  beaconX: number;
  beaconY: number;
  footX: number;
  footY: number;
  aspect: number;
}

export interface StepsRenderParams {
  cover: CoverBox;
  time: number;
  ptrX: number;
  ptrY: number;
  ptrWeight: number;
  moonRise: number;
  climb: number;
  push: number;
  floodFade: number;
  moonMeta: { x: number; y: number; s: number };
  discMeta: { x: number; y: number; r: number };
  footX: number;
  footY: number;
  aspect: number;
}

export interface PanelParamsMap {
  walk: WalkRenderParams;
  face: FaceRenderParams;
  bridge: BridgeRenderParams;
  gate: GateRenderParams;
  steps: StepsRenderParams;
}

export interface PanelGLRenderer<P> {
  resize(cssW: number, cssH: number, dpr: number): void;
  render(params: P): boolean;
  isReady(): boolean;
  dispose(): void;
}

const VERT_SRC = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
}
`;

const GLSL_SHARED = `
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    v += amp * vnoise(p);
    p = p * 2.03 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return v;
}

vec2 boilOffset(vec2 uv, float t) {
  float stepT = floor(t * 8.0);
  float n1 = hash21(floor(uv * 28.0) + stepT * 0.37) - 0.5;
  float n2 = hash21(floor(uv * 28.0) + stepT * 0.71 + 19.3) - 0.5;
  return vec2(n1, n2) * 0.00055;
}

float inkWashMask(vec2 uv, float reveal, float seed) {
  float n = fbm(uv * 5.2 + vec2(seed, seed * 1.3));
  float edge = mix(-0.18, 1.18, clamp(reveal, 0.0, 1.0));
  return smoothstep(n - 0.14, n + 0.08, edge);
}

vec2 rot2(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

float contactShadow(vec2 uv, vec2 footPos, vec2 radii, float strength) {
  vec2 d = (uv - footPos) / radii;
  return exp(-dot(d, d) * 2.4) * strength;
}

vec3 unifyPrintPass(vec3 col, vec2 screenUV, float t, float edgeBurn) {
  float grain = (hash21(floor(screenUV * 640.0) + floor(t * 8.0) * 1.13) - 0.5) * 0.022;
  float edge = smoothstep(0.42, 0.94, length(screenUV - 0.5)) * edgeBurn;
  vec3 res = clamp(col + grain, 0.0, 1.0);
  return mix(res, vec3(0.086, 0.078, 0.071), edge);
}
`;

const FRAG_WALK = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBg;
uniform sampler2D uFg;
uniform vec4 uCover;
uniform float uTime;
uniform vec2 uPtr;
uniform float uScroll;
uniform float uReveal;
uniform vec2 uLantern;
uniform vec2 uFoot;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  vec2 bgUV = (baseUV - 0.5) / 1.035 + 0.5 - uPtr * vec2(0.013, 0.008) + boilOffset(baseUV, uTime) * 0.6;
  vec3 col = texture(uBg, clamp(bgUV, 0.001, 0.999)).rgb;

  // Drifting cream/ochre ash motes & stars in upper black sky
  float skyZone = smoothstep(0.62, 0.52, baseUV.y);
  if (skyZone > 0.01) {
    vec2 dustGrid = baseUV * vec2(32.0, 20.0) + vec2(uTime * 0.07, -uTime * 0.12);
    vec2 cell = floor(dustGrid);
    vec2 f = fract(dustGrid) - 0.5;
    float rnd = hash21(cell);
    if (rnd > 0.86) {
      vec2 jitter = (vec2(hash21(cell + 3.1), hash21(cell + 7.7)) - 0.5) * 0.58;
      float d = length((f - jitter) * vec2(1.5, 1.0));
      float twinkle = 0.45 + 0.55 * sin(uTime * (1.5 + rnd * 2.5) + rnd * 24.0);
      float dotAlpha = smoothstep(0.08, 0.012, d) * skyZone * twinkle * 0.65;
      vec3 moteCol = mix(vec3(0.96, 0.94, 0.88), vec3(0.75, 0.57, 0.30), step(0.93, rnd));
      col += moteCol * dotAlpha;
    }
  }

  // Lantern sway & flicker
  float swayAng = sin(uTime * 2.3) * 0.042;
  vec2 pivot = vec2(uLantern.x, uLantern.y - 0.055);
  vec2 lanternNow = pivot + rot2(vec2(0.0, 0.055), swayAng);
  float flicker = 0.72 + 0.16 * sin(uTime * 3.7) + 0.09 * sin(uTime * 8.3) + 0.05 * sin(uTime * 14.1);

  // Foreground walker transform
  float walkBob = abs(sin(uTime * 2.1)) * 0.0024;
  float fgScale = 1.0 + 0.06 * uScroll;
  vec2 fgAnchor = vec2(0.53, 0.82);
  vec2 fgShift = uPtr * vec2(0.026, 0.015) + vec2(0.0, uScroll * 0.022 - walkBob);
  vec2 fgUV = (baseUV - fgAnchor) / fgScale + fgAnchor - fgShift;

  // Dynamic ground contact shadow synced to foreground boots
  vec2 footScreen = (uFoot - fgAnchor) * fgScale + fgAnchor + fgShift * fgScale;
  float strideSoft = 1.0 - walkBob * 90.0;
  float sh = contactShadow(baseUV, footScreen + vec2(-0.012, 0.003), vec2(0.055, 0.016), 0.52 * clamp(strideSoft, 0.75, 1.0));
  col *= (1.0 - sh);

  // Dynamic flickering ochre light pool cast onto cracked stone tiles
  vec2 lanternScreen = (lanternNow - fgAnchor) * fgScale + fgAnchor + fgShift * fgScale;
  vec2 poolDelta = (baseUV - vec2(lanternScreen.x - 0.012, lanternScreen.y + 0.068)) * vec2(0.85, 1.9);
  float poolGlow = exp(-dot(poolDelta, poolDelta) * 28.0) * smoothstep(0.59, 0.66, bgUV.y);
  float stoneBright = smoothstep(0.18, 0.75, dot(col, vec3(0.333)));
  col += vec3(0.86, 0.62, 0.27) * poolGlow * flicker * stoneBright * 0.38;

  // Cloak billowing wind wave
  float cloakMask = smoothstep(0.545, 0.455, fgUV.x) * smoothstep(0.57, 0.72, fgUV.y) * smoothstep(0.87, 0.77, fgUV.y);
  float cloakWave = sin(fgUV.x * 28.0 - uTime * 4.2 + fgUV.y * 9.0) * 0.0052
                  + cos(fgUV.x * 16.0 - uTime * 2.6) * 0.0020;
  fgUV += vec2(cloakWave * 0.5, cloakWave) * cloakMask;

  // Lantern pendulum swing
  float lMask = smoothstep(0.065, 0.030, length((fgUV - lanternNow) * vec2(1.5, 1.0)));
  vec2 fgSwayUV = pivot + rot2(fgUV - pivot, -swayAng * lMask);
  fgSwayUV += boilOffset(fgSwayUV, uTime) * 0.45;

  vec4 fg = texture(uFg, clamp(fgSwayUV, 0.001, 0.999));

  // Directional ochre rim light on silhouette edge facing lantern
  vec2 rimDir = normalize(lanternNow - fgUV + vec2(1e-4));
  float rimOcc = max(0.0, fg.a - texture(uFg, clamp(fgSwayUV + rimDir * 0.0032, 0.001, 0.999)).a);
  vec3 fgLit = fg.rgb + vec3(0.90, 0.68, 0.34) * rimOcc * flicker * 0.48;
  col = mix(col, fgLit, fg.a);

  // Volumetric lantern aura
  vec2 auraDelta = (fgUV - lanternNow) * vec2(1.5, 1.0);
  float aura = exp(-dot(auraDelta, auraDelta) * 260.0) * flicker;
  col += (1.0 - col) * vec3(0.95, 0.74, 0.36) * aura * 0.52;

  if (uReveal < 0.999) {
    float mask = inkWashMask(baseUV, uReveal, 1.7);
    vec3 inkCol = mix(vec3(0.086, 0.078, 0.071), vec3(0.71, 0.54, 0.28), smoothstep(0.15, 0.55, mask) * (1.0 - mask));
    col = mix(inkCol, col, mask);
  }

  col = unifyPrintPass(col, vUv, uTime, 0.14);
  fragColor = vec4(col, 1.0);
}
`;

const FRAG_FACE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBg;
uniform sampler2D uFg;
uniform vec4 uCover;
uniform float uTime;
uniform vec2 uPtr;
uniform float uScroll;
uniform float uGrow;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  vec2 bgUV = (baseUV - 0.5) / 1.04 + 0.5 - uPtr * vec2(0.012, 0.009) * uGrow + boilOffset(baseUV, uTime) * 0.45;
  vec3 col = texture(uBg, clamp(bgUV, 0.001, 0.999)).rgb;

  // Soft atmospheric parchment shading behind hood for seamless figure integration
  float paperDepth = smoothstep(0.28, 0.76, baseUV.x) * 0.065;
  col = mix(col, vec3(0.78, 0.72, 0.60), paperDepth);

  // Drifting golden ink mist wisps
  float mist = fbm(baseUV * vec2(3.5, 4.8) + vec2(uTime * 0.045, -uTime * 0.025));
  float mistFade = smoothstep(0.35, 0.78, mist) * 0.06 * uGrow;
  col = mix(col, vec3(0.71, 0.54, 0.28), mistFade);

  // Foreground hooded figure (safe 1.075 overscan)
  vec2 fShift = clamp(uPtr * vec2(0.015, 0.010) * uGrow + vec2(0.005, 0.006) * uScroll, vec2(-0.016), vec2(0.016));
  float breath = 1.0 + 0.0042 * sin(uTime * 1.25);
  float fScale = (1.075 + 0.035 * uScroll) * breath;
  vec2 fgAnchor = vec2(0.50, 0.60);
  vec2 fgUV = (baseUV - fgAnchor) / fScale + fgAnchor - fShift;

  float hairMask = smoothstep(0.41, 0.465, fgUV.x) * smoothstep(0.535, 0.495, fgUV.x)
                 * smoothstep(0.195, 0.24, fgUV.y) * smoothstep(0.305, 0.275, fgUV.y);
  float cloakWind = smoothstep(0.62, 0.95, fgUV.y) * smoothstep(0.35, 0.55, fgUV.x);
  float wind = sin(fgUV.y * 22.0 - uTime * 3.1 + fgUV.x * 12.0);
  fgUV += vec2(wind * 0.0026 * hairMask + wind * 0.0030 * cloakWind,
               cos(fgUV.x * 18.0 - uTime * 2.4) * 0.0016 * (hairMask + cloakWind));
  fgUV += boilOffset(fgUV, uTime) * 0.35;

  vec4 fg = texture(uFg, clamp(fgUV, 0.001, 0.999));

  // Subtle warm gold rim glint along upper-right hood edge facing the constellations
  float rimOcc = max(0.0, fg.a - texture(uFg, clamp(fgUV + vec2(-0.0025, -0.002), 0.001, 0.999)).a);
  vec3 fgLit = fg.rgb + vec3(0.84, 0.66, 0.35) * rimOcc * 0.24 * uGrow;
  col = mix(col, fgLit, fg.a);

  // Closer-plane twinkling ochre stars/sparks
  vec2 spUV = baseUV - uPtr * vec2(0.032, 0.022) * uGrow;
  vec2 spGrid = spUV * vec2(16.0, 24.0) + vec2(sin(uTime * 0.22) * 0.08, cos(uTime * 0.18) * 0.08);
  vec2 spCell = floor(spGrid);
  vec2 spFrac = fract(spGrid) - 0.5;
  float spRnd = hash21(spCell + 41.2);
  float inConstZone = step(0.52, spUV.x) * (smoothstep(0.38, 0.10, spUV.y) + smoothstep(0.72, 0.92, spUV.y));
  if (spRnd > 0.87 && inConstZone > 0.2) {
    vec2 off = (vec2(hash21(spCell + 2.3), hash21(spCell + 9.1)) - 0.5) * 0.5;
    vec2 d = (spFrac - off) * vec2(0.67, 1.0);
    float star = exp(-(abs(d.x) * 28.0 + abs(d.y) * 6.0)) + exp(-(abs(d.y) * 28.0 + abs(d.x) * 6.0));
    float tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(uTime * (2.0 + spRnd * 2.6) + spRnd * 30.0));
    col = mix(col, vec3(0.84, 0.65, 0.33), clamp(star * tw * 0.75 * uGrow, 0.0, 0.85));
  }

  if (uGrow < 0.96) {
    float gReveal = smoothstep(0.0, 0.96, uGrow);
    float mask = inkWashMask(baseUV, 0.28 + 0.72 * gReveal, 4.3);
    col = mix(vec3(0.95, 0.92, 0.86), col, mix(0.65, 1.0, mask));
  }

  col = unifyPrintPass(col, vUv, uTime, 0.10);
  fragColor = vec4(col, 1.0);
}
`;

const FRAG_BRIDGE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBg;
uniform sampler2D uFg;
uniform vec4 uCover;
uniform float uTime;
uniform vec2 uPtr;
uniform float uScroll;
uniform float uReveal;
uniform vec2 uLantern;
uniform vec2 uFoot;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  vec2 bgUV = (baseUV - 0.5) / 1.04 + 0.5 - uPtr * vec2(0.014, 0.009) + boilOffset(baseUV, uTime) * 0.55;
  vec3 col = texture(uBg, clamp(bgUV, 0.001, 0.999)).rgb;

  // Sky stars above chasm
  float skyZone = smoothstep(0.46, 0.32, baseUV.y) * smoothstep(0.62, 0.45, baseUV.x);
  if (skyZone > 0.01) {
    vec2 sGrid = baseUV * vec2(32.0, 20.0) + vec2(uTime * 0.04, -uTime * 0.07);
    vec2 cell = floor(sGrid);
    vec2 f = fract(sGrid) - 0.5;
    float rnd = hash21(cell + 7.1);
    if (rnd > 0.88) {
      vec2 j = (vec2(hash21(cell + 1.3), hash21(cell + 9.2)) - 0.5) * 0.55;
      float d = length((f - j) * vec2(1.5, 1.0));
      float tw = 0.4 + 0.6 * sin(uTime * (1.6 + rnd * 2.2) + rnd * 17.0);
      col += mix(vec3(0.95, 0.92, 0.85), vec3(0.76, 0.58, 0.31), step(0.94, rnd)) * smoothstep(0.075, 0.012, d) * skyZone * tw * 0.6;
    }
  }

  // Subtle ochre shimmer on distant tower windows
  if (bgUV.x > 0.55 && bgUV.y > 0.18 && bgUV.y < 0.62) {
    float warmth = (col.r + col.g * 0.8) - col.b * 1.8;
    if (warmth > 0.25) {
      float pulse = 0.85 + 0.3 * sin(uTime * 3.1 + floor(bgUV.x * 40.0) * 2.3);
      col += vec3(0.75, 0.52, 0.20) * warmth * pulse * 0.35;
    }
  }

  // Volumetric chasm mist drifting below and behind the bridge arch
  float chasmMistBand = smoothstep(0.38, 0.55, baseUV.y) * smoothstep(0.95, 0.65, baseUV.y);
  if (chasmMistBand > 0.01) {
    float mVal = fbm(baseUV * vec2(3.8, 5.2) + vec2(-uTime * 0.055, uTime * 0.015));
    float mAlpha = smoothstep(0.42, 0.78, mVal) * chasmMistBand * 0.17;
    col = mix(col, vec3(0.88, 0.84, 0.76), mAlpha);
  }

  // Lantern sway & flicker
  float swayAng = sin(uTime * 2.2) * 0.04;
  vec2 pivot = vec2(uLantern.x, uLantern.y - 0.055);
  vec2 lanternNow = pivot + rot2(vec2(0.0, 0.055), swayAng);
  float flicker = 0.72 + 0.16 * sin(uTime * 3.5) + 0.09 * sin(uTime * 7.9) + 0.05 * sin(uTime * 13.7);

  // Foreground traveler advancing subtly along bridge
  float walkBob = abs(sin(uTime * 1.9)) * 0.0020;
  float fgScale = 1.0 + 0.05 * uScroll;
  vec2 fgAnchor = vec2(0.35, 0.80);
  vec2 fgShift = uPtr * vec2(0.024, 0.014) + vec2(uScroll * 0.014, -uScroll * 0.006 - walkBob);
  vec2 fgUV = (baseUV - fgAnchor) / fgScale + fgAnchor - fgShift;

  // Dynamic contact shadow on bridge flagstones
  vec2 footScreen = (uFoot - fgAnchor) * fgScale + fgAnchor + fgShift * fgScale;
  float sh = contactShadow(baseUV, footScreen + vec2(-0.008, 0.003), vec2(0.052, 0.015), 0.54);
  col *= (1.0 - sh);

  // Warm lantern light pool on bridge stones
  vec2 lanternScreen = (lanternNow - fgAnchor) * fgScale + fgAnchor + fgShift * fgScale;
  vec2 poolDelta = (baseUV - vec2(lanternScreen.x - 0.01, lanternScreen.y + 0.075)) * vec2(0.85, 1.9);
  float poolGlow = exp(-dot(poolDelta, poolDelta) * 26.0) * smoothstep(0.65, 0.74, baseUV.y);
  float stoneBright = smoothstep(0.18, 0.75, dot(col, vec3(0.333)));
  col += vec3(0.86, 0.62, 0.27) * poolGlow * flicker * stoneBright * 0.36;

  // Cloak wind wave on left flowing edge
  float cloakMask = smoothstep(0.34, 0.26, fgUV.x) * smoothstep(0.55, 0.68, fgUV.y) * smoothstep(0.83, 0.74, fgUV.y);
  float cloakWave = sin(fgUV.x * 28.0 - uTime * 4.4 + fgUV.y * 9.0) * 0.0052
                  + cos(fgUV.x * 16.0 - uTime * 2.8) * 0.0020;
  fgUV += vec2(cloakWave * 0.5, cloakWave) * cloakMask;

  // Lantern pendulum swing
  float lMask = smoothstep(0.065, 0.030, length((fgUV - lanternNow) * vec2(1.5, 1.0)));
  vec2 fgSwayUV = pivot + rot2(fgUV - pivot, -swayAng * lMask);
  fgSwayUV += boilOffset(fgSwayUV, uTime) * 0.4;

  vec4 fg = texture(uFg, clamp(fgSwayUV, 0.001, 0.999));

  // Directional ochre rim light facing lantern
  vec2 rimDir = normalize(lanternNow - fgUV + vec2(1e-4));
  float rimOcc = max(0.0, fg.a - texture(uFg, clamp(fgSwayUV + rimDir * 0.0032, 0.001, 0.999)).a);
  vec3 fgLit = fg.rgb + vec3(0.90, 0.68, 0.34) * rimOcc * flicker * 0.45;
  col = mix(col, fgLit, fg.a);

  // Volumetric lantern aura
  vec2 auraDelta = (fgUV - lanternNow) * vec2(1.5, 1.0);
  float aura = exp(-dot(auraDelta, auraDelta) * 260.0) * flicker;
  col += (1.0 - col) * vec3(0.95, 0.74, 0.36) * aura * 0.50;

  // Subtle foreground chasm mist veil drifting near lower border (3rd depth plane)
  float fgMistBand = smoothstep(0.72, 0.98, baseUV.y);
  if (fgMistBand > 0.01) {
    float fm = fbm(baseUV * vec2(3.0, 4.0) + vec2(uTime * 0.08, -0.4));
    col = mix(col, vec3(0.89, 0.85, 0.78), smoothstep(0.46, 0.80, fm) * fgMistBand * 0.12);
  }

  if (uReveal < 0.999) {
    float mask = inkWashMask(baseUV, uReveal, 2.9);
    vec3 inkCol = mix(vec3(0.086, 0.078, 0.071), vec3(0.71, 0.54, 0.28), smoothstep(0.15, 0.55, mask) * (1.0 - mask));
    col = mix(inkCol, col, mask);
  }

  col = unifyPrintPass(col, vUv, uTime, 0.14);
  fragColor = vec4(col, 1.0);
}
`;

const FRAG_GATE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBg;
uniform sampler2D uFg;
uniform vec4 uCover;
uniform float uTime;
uniform vec2 uPtr;
uniform float uScroll;
uniform float uReveal;
uniform float uPush;
uniform vec2 uLantern;
uniform vec2 uBeacon;
uniform vec2 uFoot;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  vec2 bgUV = (baseUV - 0.5) / 1.04 + 0.5 - uPtr * vec2(0.012, 0.008) + boilOffset(baseUV, uTime) * 0.5;
  vec3 col = texture(uBg, clamp(bgUV, 0.001, 0.999)).rgb;

  // Pulsing crimson beacon aura & floor reflection between twin stone pillars
  float beaconPulse = 0.75 + 0.25 * sin(uTime * 2.1);
  vec2 bDelta = (bgUV - uBeacon) * vec2(1.5, 0.55);
  float bGlow = exp(-dot(bDelta, bDelta) * 58.0) * beaconPulse;
  col += vec3(0.72, 0.14, 0.10) * bGlow * (0.36 + 0.24 * uPush);

  // Swirling crimson-tinted ink mist in central gap
  float gapMask = smoothstep(0.32, 0.46, baseUV.x) * smoothstep(0.68, 0.54, baseUV.x) * smoothstep(0.40, 0.76, baseUV.y);
  if (gapMask > 0.01) {
    float gMist = fbm(baseUV * vec2(5.0, 6.5) + vec2(sin(uTime * 0.25) * 0.2, -uTime * 0.06));
    float mA = smoothstep(0.45, 0.80, gMist) * gapMask * 0.16;
    col = mix(col, vec3(0.58, 0.18, 0.14), mA);
  }

  // Foreground traveler advancing deeper into the gate toward the crimson beacon
  float swayAng = sin(uTime * 2.2) * 0.04;
  vec2 pivot = vec2(uLantern.x, uLantern.y - 0.055);
  vec2 lanternNow = pivot + rot2(vec2(0.0, 0.055), swayAng);
  float flicker = 0.72 + 0.16 * sin(uTime * 3.7) + 0.09 * sin(uTime * 8.1);

  float walkBob = abs(sin(uTime * 2.4)) * 0.0020;
  float fgScale = mix(1.0, 0.91, uPush);
  vec2 fgAnchor = uFoot;
  vec2 fgShift = uPtr * vec2(0.022, 0.013) + vec2(0.0, -0.028 * uPush - walkBob);
  vec2 fgUV = (baseUV - fgAnchor) / fgScale + fgAnchor - fgShift;

  // Dynamic ground contact shadow synced to stepping feet
  vec2 footScreen = fgAnchor + fgShift * fgScale;
  float sh = contactShadow(baseUV, footScreen + vec2(0.0, 0.002), vec2(0.038 * fgScale, 0.012 * fgScale), 0.55);
  col *= (1.0 - sh);

  // Cloak wind wave on flowing left cloak tail
  float cloakMask = smoothstep(0.50, 0.44, fgUV.x) * smoothstep(0.76, 0.84, fgUV.y) * smoothstep(0.94, 0.88, fgUV.y);
  float cloakWave = sin(fgUV.x * 38.0 - uTime * 4.8 + fgUV.y * 12.0) * 0.0040;
  fgUV += vec2(cloakWave * 0.55, cloakWave) * cloakMask;

  // Lantern sway
  float lMask = smoothstep(0.05, 0.022, length((fgUV - lanternNow) * vec2(1.5, 1.0)));
  vec2 fgSwayUV = pivot + rot2(fgUV - pivot, -swayAng * lMask);
  fgSwayUV += boilOffset(fgSwayUV, uTime) * 0.35;

  vec4 fg = texture(uFg, clamp(fgSwayUV, 0.001, 0.999));

  // Crimson backlight rim from distant beacon + warm lantern rim from right hand
  float topRim = max(0.0, fg.a - texture(uFg, clamp(fgSwayUV + vec2(0.0, 0.0028), 0.001, 0.999)).a);
  vec2 lDir = normalize(lanternNow - fgUV + vec2(1e-4));
  float lRim = max(0.0, fg.a - texture(uFg, clamp(fgSwayUV + lDir * 0.0025, 0.001, 0.999)).a);
  vec3 fgLit = fg.rgb
             + vec3(0.75, 0.16, 0.12) * topRim * beaconPulse * (0.35 + 0.3 * uPush)
             + vec3(0.90, 0.68, 0.34) * lRim * flicker * 0.35;
  col = mix(col, fgLit, fg.a);

  // Subtle handheld lantern aura
  vec2 auraDelta = (fgUV - lanternNow) * vec2(1.5, 1.0);
  float aura = exp(-dot(auraDelta, auraDelta) * 420.0) * flicker;
  col += (1.0 - col) * vec3(0.95, 0.74, 0.36) * aura * 0.45;

  if (uReveal < 0.999) {
    float mask = inkWashMask(baseUV, uReveal, 5.1);
    vec3 inkCol = mix(vec3(0.086, 0.078, 0.071), vec3(0.55, 0.14, 0.10), smoothstep(0.15, 0.55, mask) * (1.0 - mask));
    col = mix(inkCol, col, mask);
  }

  // Soft crimson-dark focus vignette during push
  float vigR = length((baseUV - uBeacon) * vec2(1.3, 1.0));
  col = mix(col, vec3(0.07, 0.04, 0.04), smoothstep(0.32, 0.85, vigR) * (0.14 + 0.24 * uPush));

  col = unifyPrintPass(col, vUv, uTime, 0.14);
  fragColor = vec4(col, 1.0);
}
`;

const FRAG_STEPS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uMoon;
uniform sampler2D uBg;
uniform sampler2D uFg;
uniform vec4 uCover;
uniform float uTime;
uniform vec2 uPtr;
uniform float uPtrWeight;
uniform float uMoonRise;
uniform float uClimb;
uniform float uPush;
uniform float uFloodFade;
uniform vec3 uMoonMeta;
uniform vec3 uDiscMeta;
uniform vec2 uFoot;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  vec3 col = vec3(0.086, 0.078, 0.071);

  // Twinkling night sky stars
  vec2 skyUV = baseUV - uPtr * uPtrWeight * vec2(0.018, 0.011);
  vec2 sGrid = skyUV * vec2(34.0, 22.0) + vec2(uTime * 0.03, uTime * 0.015);
  vec2 sCell = floor(sGrid);
  vec2 sFrac = fract(sGrid) - 0.5;
  float sRnd = hash21(sCell + 13.7);
  if (sRnd > 0.87 && skyUV.y < 0.58) {
    vec2 sOff = (vec2(hash21(sCell + 1.9), hash21(sCell + 5.4)) - 0.5) * 0.58;
    float sd = length((sFrac - sOff) * vec2(1.5, 1.0));
    float tw = 0.4 + 0.6 * sin(uTime * (1.4 + sRnd * 2.2) + sRnd * 19.0);
    float alpha = smoothstep(0.075, 0.012, sd) * tw * 0.72;
    vec3 starCol = mix(vec3(0.97, 0.94, 0.89), vec3(0.71, 0.54, 0.28), step(0.94, sRnd));
    col += starCol * alpha;
  }

  // Rising moon with halo & slow rotation
  vec2 moonPos = vec2(uMoonMeta.x, uMoonMeta.y + (1.0 - uMoonRise) * 0.62)
               - uPtr * uPtrWeight * vec2(0.014, 0.009);
  vec2 moonSize = vec2(uMoonMeta.z, uMoonMeta.z * 1.5);
  vec2 moonCenter = moonPos + moonSize * 0.5;

  vec2 haloDelta = (baseUV - moonCenter) * vec2(1.5, 1.0);
  float halo = exp(-dot(haloDelta, haloDelta) * 26.0) * smoothstep(0.05, 0.5, uMoonRise);
  col += vec3(0.92, 0.87, 0.76) * halo * 0.24;

  vec2 mLocal = (baseUV - moonPos) / moonSize;
  vec2 mRot = rot2(mLocal - 0.5, -uTime * 0.008) + 0.5;
  if (mRot.x >= 0.0 && mRot.x <= 1.0 && mRot.y >= 0.0 && mRot.y <= 1.0) {
    vec4 mTex = texture(uMoon, mRot);
    col = mix(col, mTex.rgb, mTex.a);
  }

  // Volumetric drifting canyon mist behind monolith
  float mistBand = smoothstep(0.28, 0.46, baseUV.y) * smoothstep(0.74, 0.52, baseUV.y);
  if (mistBand > 0.01) {
    vec2 mUV1 = baseUV * vec2(3.6, 5.5) + vec2(-uTime * 0.06, 0.0);
    vec2 mUV2 = baseUV * vec2(6.2, 8.0) + vec2(uTime * 0.035, 1.4);
    float mVal = fbm(mUV1) * 0.65 + fbm(mUV2) * 0.35;
    float mistAlpha = smoothstep(0.42, 0.78, mVal) * mistBand * 0.24;
    col = mix(col, vec3(0.86, 0.82, 0.74), mistAlpha);
  }

  // Monolith & cliffs (boil fades out before flood so STORY_META.DISC aligns pixel-for-pixel)
  vec2 bgUV = baseUV + boilOffset(baseUV, uTime) * 0.35 * uPtrWeight;
  vec4 bgTex = texture(uBg, clamp(bgUV, 0.001, 0.999));
  col = mix(col, bgTex.rgb, bgTex.a);

  // Pulsing crimson disc aura & expanding ink-ring signal
  vec2 dDelta = (baseUV - uDiscMeta.xy) * vec2(1.5, 1.0);
  float dDist = length(dDelta);
  float rNorm = uDiscMeta.z * 1.5;
  float pulseBeat = 0.5 + 0.5 * sin(uTime * 2.4);
  float discGlow = exp(-pow(dDist / (rNorm * (1.25 + 0.22 * pulseBeat)), 2.0)) * (0.28 + 0.28 * pulseBeat);
  float ringPhase = fract(uTime * 0.38);
  float ringDist = abs(dDist - rNorm * (0.95 + 1.15 * ringPhase));
  float ringGlow = exp(-pow(ringDist / 0.012, 2.0)) * (1.0 - ringPhase) * 0.32;
  col += vec3(0.68, 0.14, 0.10) * (discGlow + ringGlow) * uFloodFade;

  // Climbing silhouette transform + ground contact shadow
  vec2 wAnchor = uFoot;
  float wScale = mix(1.0, 0.89, uClimb);
  float stepBob = abs(sin(uTime * 2.8)) * 0.0012 * (0.35 + 0.65 * uClimb);
  vec2 wShift = vec2(-0.004 * uClimb, -0.032 * uClimb - stepBob)
              + uPtr * uPtrWeight * vec2(0.022, 0.012);
  vec2 wUV = (baseUV - wAnchor) / wScale + wAnchor - wShift;

  vec2 footScreen = wAnchor + wShift * wScale;
  float sh = contactShadow(baseUV, footScreen + vec2(0.0, 0.002), vec2(0.024 * wScale, 0.008 * wScale), 0.52);
  col *= (1.0 - sh);

  float capeFlutter = smoothstep(0.415, 0.388, wUV.x) * smoothstep(0.81, 0.91, wUV.y);
  float cWave = sin(wUV.y * 95.0 - uTime * 5.2 + wUV.x * 40.0) * 0.0022;
  wUV += vec2(cWave, cWave * 0.4) * capeFlutter;

  vec4 fgTex = texture(uFg, clamp(wUV, 0.001, 0.999));
  float topRim = max(0.0, fgTex.a - texture(uFg, clamp(wUV + vec2(0.0, 0.002), 0.001, 0.999)).a);
  vec3 fgLit = fgTex.rgb + vec3(0.75, 0.25, 0.18) * topRim * 0.30 * uFloodFade;
  col = mix(col, fgLit, fgTex.a);

  // Foreground canyon mist veil drifting softly across lower steps (3rd depth plane)
  float fgMistBand = smoothstep(0.66, 0.96, baseUV.y) * uFloodFade;
  if (fgMistBand > 0.01) {
    float fm = fbm(baseUV * vec2(3.4, 4.8) + vec2(uTime * 0.075, -0.2));
    col = mix(col, vec3(0.84, 0.80, 0.72), smoothstep(0.48, 0.82, fm) * fgMistBand * 0.11);
  }

  // Climax vignette focusing into crimson disc
  if (uPush > 0.01) {
    float vigR = length((baseUV - uDiscMeta.xy) * vec2(1.35, 1.0));
    float vig = smoothstep(0.16, 0.68, vigR) * smoothstep(0.15, 1.0, uPush) * 0.72;
    col = mix(col, vec3(0.05, 0.035, 0.035), vig);
  }

  col = unifyPrintPass(col, vUv, uTime, 0.12 * uFloodFade);
  fragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('[StoryComicWebGL] shader compile error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function linkProgram(gl: WebGL2RenderingContext, fragSrc: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('[StoryComicWebGL] program link error:', gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

const FRAG_MAP: Record<PanelKind, string> = {
  walk: FRAG_WALK,
  face: FRAG_FACE,
  bridge: FRAG_BRIDGE,
  gate: FRAG_GATE,
  steps: FRAG_STEPS,
};

export function createPanelGLRenderer<K extends PanelKind>(
  canvas: HTMLCanvasElement,
  kind: K,
  images: HTMLImageElement[],
  onReady?: () => void,
): PanelGLRenderer<PanelParamsMap[K]> | null {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  const program = linkProgram(gl, FRAG_MAP[kind]);
  if (!program) return null;

  const vao = gl.createVertexArray();
  const vbo = gl.createBuffer();
  if (!vao || !vbo) {
    gl.deleteProgram(program);
    if (vao) gl.deleteVertexArray(vao);
    if (vbo) gl.deleteBuffer(vbo);
    return null;
  }

  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);

  const textures: WebGLTexture[] = [];
  const uploaded = new Array<boolean>(images.length).fill(false);
  const listeners: Array<{ img: HTMLImageElement; fn: () => void }> = [];
  let ready = false;
  let disposed = false;
  let contextLost = false;

  const checkReady = () => {
    if (disposed || ready) return;
    if (uploaded.every(Boolean)) {
      ready = true;
      onReady?.();
    }
  };

  const uploadTexture = (idx: number, img: HTMLImageElement, tex: WebGLTexture) => {
    if (disposed || contextLost || img.naturalWidth <= 0) return;
    gl.activeTexture(gl.TEXTURE0 + idx);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    uploaded[idx] = true;
    checkReady();
  };

  for (let i = 0; i < images.length; i++) {
    const tex = gl.createTexture();
    if (!tex) continue;
    textures.push(tex);
    const img = images[i];
    if (img.complete && img.naturalWidth > 0) {
      uploadTexture(i, img, tex);
    } else {
      const onLoad = () => uploadTexture(i, img, tex);
      img.addEventListener('load', onLoad, { once: true });
      listeners.push({ img, fn: onLoad });
    }
  }

  const uLoc = (name: string) => gl.getUniformLocation(program, name);
  const loc = {
    uBg: uLoc('uBg'),
    uFg: uLoc('uFg'),
    uMoon: uLoc('uMoon'),
    uCover: uLoc('uCover'),
    uTime: uLoc('uTime'),
    uPtr: uLoc('uPtr'),
    uScroll: uLoc('uScroll'),
    uReveal: uLoc('uReveal'),
    uLantern: uLoc('uLantern'),
    uBeacon: uLoc('uBeacon'),
    uFoot: uLoc('uFoot'),
    uGrow: uLoc('uGrow'),
    uPtrWeight: uLoc('uPtrWeight'),
    uMoonRise: uLoc('uMoonRise'),
    uClimb: uLoc('uClimb'),
    uPush: uLoc('uPush'),
    uFloodFade: uLoc('uFloodFade'),
    uMoonMeta: uLoc('uMoonMeta'),
    uDiscMeta: uLoc('uDiscMeta'),
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    ready = false;
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  return {
    resize(cssW: number, cssH: number, dpr: number) {
      if (disposed || contextLost) return;
      const w = Math.max(1, Math.round(cssW * dpr));
      const h = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    },

    isReady() {
      return ready && !disposed && !contextLost;
    },

    render(params: PanelParamsMap[K]) {
      if (!ready || disposed || contextLost || canvas.width <= 0 || canvas.height <= 0) {
        return false;
      }

      gl.useProgram(program);
      gl.bindVertexArray(vao);

      if (kind === 'walk' || kind === 'bridge') {
        const p = params as WalkRenderParams | BridgeRenderParams;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[0]);
        gl.uniform1i(loc.uBg, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[1]);
        gl.uniform1i(loc.uFg, 1);
        gl.uniform4f(loc.uCover, p.cover.x, p.cover.y, p.cover.w, p.cover.h);
        gl.uniform1f(loc.uTime, p.time);
        gl.uniform2f(loc.uPtr, p.ptrX, p.ptrY);
        gl.uniform1f(loc.uScroll, p.scroll);
        gl.uniform1f(loc.uReveal, p.reveal);
        gl.uniform2f(loc.uLantern, p.lanternX, p.lanternY);
        gl.uniform2f(loc.uFoot, p.footX, p.footY);
      } else if (kind === 'face') {
        const p = params as FaceRenderParams;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[0]);
        gl.uniform1i(loc.uBg, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[1]);
        gl.uniform1i(loc.uFg, 1);
        gl.uniform4f(loc.uCover, p.cover.x, p.cover.y, p.cover.w, p.cover.h);
        gl.uniform1f(loc.uTime, p.time);
        gl.uniform2f(loc.uPtr, p.ptrX, p.ptrY);
        gl.uniform1f(loc.uScroll, p.scroll);
        gl.uniform1f(loc.uGrow, p.grow);
      } else if (kind === 'gate') {
        const p = params as GateRenderParams;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[0]);
        gl.uniform1i(loc.uBg, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[1]);
        gl.uniform1i(loc.uFg, 1);
        gl.uniform4f(loc.uCover, p.cover.x, p.cover.y, p.cover.w, p.cover.h);
        gl.uniform1f(loc.uTime, p.time);
        gl.uniform2f(loc.uPtr, p.ptrX, p.ptrY);
        gl.uniform1f(loc.uScroll, p.scroll);
        gl.uniform1f(loc.uReveal, p.reveal);
        gl.uniform1f(loc.uPush, p.push);
        gl.uniform2f(loc.uLantern, p.lanternX, p.lanternY);
        gl.uniform2f(loc.uBeacon, p.beaconX, p.beaconY);
        gl.uniform2f(loc.uFoot, p.footX, p.footY);
      } else {
        const p = params as StepsRenderParams;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[0]);
        gl.uniform1i(loc.uMoon, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[1]);
        gl.uniform1i(loc.uBg, 1);
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, textures[2]);
        gl.uniform1i(loc.uFg, 2);
        gl.uniform4f(loc.uCover, p.cover.x, p.cover.y, p.cover.w, p.cover.h);
        gl.uniform1f(loc.uTime, p.time);
        gl.uniform2f(loc.uPtr, p.ptrX, p.ptrY);
        gl.uniform1f(loc.uPtrWeight, p.ptrWeight);
        gl.uniform1f(loc.uMoonRise, p.moonRise);
        gl.uniform1f(loc.uClimb, p.climb);
        gl.uniform1f(loc.uPush, p.push);
        gl.uniform1f(loc.uFloodFade, p.floodFade);
        gl.uniform3f(loc.uMoonMeta, p.moonMeta.x, p.moonMeta.y, p.moonMeta.s);
        gl.uniform3f(loc.uDiscMeta, p.discMeta.x, p.discMeta.y, p.discMeta.r);
        gl.uniform2f(loc.uFoot, p.footX, p.footY);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      ready = false;
      canvas.removeEventListener('webglcontextlost', onContextLost);
      for (const { img, fn } of listeners) {
        img.removeEventListener('load', fn);
      }
      if (!contextLost) {
        for (const t of textures) gl.deleteTexture(t);
        gl.deleteBuffer(vbo);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    },
  };
}
