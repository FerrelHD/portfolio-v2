import type { CoverBox } from './storyComicMath';

export type PanelKind = 'walk' | 'face' | 'steps';

export interface WalkRenderParams {
  cover: CoverBox;
  time: number;
  ptrX: number;
  ptrY: number;
  scroll: number;
  reveal: number;
  lanternX: number;
  lanternY: number;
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
  aspect: number;
}

export interface PanelParamsMap {
  walk: WalkRenderParams;
  face: FaceRenderParams;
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
  return vec2(n1, n2) * 0.00065;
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
uniform float uAspect;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  // Counter-parallax background with safe 1.035 overscan + subtle 8fps hand-drawn boil
  vec2 bgUV = (baseUV - 0.5) / 1.035 + 0.5 - uPtr * vec2(0.014, 0.009) + boilOffset(baseUV, uTime) * 0.7;
  vec3 col = texture(uBg, clamp(bgUV, 0.001, 0.999)).rgb;

  // Procedural drifting cream/ochre ash motes & stars in the upper black sky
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

  // Lantern pendulum sway math shared between foreground lantern and ground light pool
  float swayAng = sin(uTime * 2.3) * 0.045;
  vec2 pivot = vec2(uLantern.x, uLantern.y - 0.055);
  vec2 lanternNow = pivot + rot2(vec2(0.0, 0.055), swayAng);
  float flicker = 0.72 + 0.16 * sin(uTime * 3.7) + 0.09 * sin(uTime * 8.3) + 0.05 * sin(uTime * 14.1);

  // Dynamic flickering ochre light pool cast onto cracked stone tiles
  vec2 poolDelta = (bgUV - vec2(lanternNow.x - 0.015, lanternNow.y + 0.068)) * vec2(0.82, 1.85);
  float poolGlow = exp(-dot(poolDelta, poolDelta) * 28.0) * smoothstep(0.59, 0.66, bgUV.y);
  float stoneBright = smoothstep(0.18, 0.75, dot(col, vec3(0.333)));
  col += vec3(0.86, 0.62, 0.27) * poolGlow * flicker * stoneBright * 0.38;

  // Foreground walker: strong 2.5D depth parallax + scroll separation + stride bob
  float walkBob = abs(sin(uTime * 2.1)) * 0.0028;
  float fgScale = 1.0 + 0.06 * uScroll;
  vec2 fgAnchor = vec2(0.53, 0.82);
  vec2 fgUV = (baseUV - fgAnchor) / fgScale + fgAnchor - uPtr * vec2(0.028, 0.016) - vec2(0.0, uScroll * 0.022 - walkBob);

  // Traveling wind wave on flowing left cloak tail
  float cloakMask = smoothstep(0.545, 0.455, fgUV.x) * smoothstep(0.57, 0.72, fgUV.y) * smoothstep(0.87, 0.77, fgUV.y);
  float cloakWave = sin(fgUV.x * 28.0 - uTime * 4.4 + fgUV.y * 9.0) * 0.0065
                  + cos(fgUV.x * 16.0 - uTime * 2.8) * 0.0025;
  fgUV += vec2(cloakWave * 0.55, cloakWave) * cloakMask;

  // Pendulum swing masked strictly onto the handheld lantern
  float lMask = smoothstep(0.065, 0.030, length((fgUV - lanternNow) * vec2(1.5, 1.0)));
  vec2 fgSwayUV = pivot + rot2(fgUV - pivot, -swayAng * lMask);
  fgSwayUV += boilOffset(fgSwayUV, uTime) * 0.45;

  vec4 fg = texture(uFg, clamp(fgSwayUV, 0.001, 0.999));
  col = mix(col, fg.rgb, fg.a);

  // Volumetric lantern aura (screen-like additive bloom centered on swayed lantern)
  vec2 auraDelta = (fgUV - lanternNow) * vec2(1.5, 1.0);
  float aura = exp(-dot(auraDelta, auraDelta) * 260.0) * flicker;
  col += (1.0 - col) * vec3(0.95, 0.74, 0.36) * aura * 0.55;

  // Organic Santioni ink-wash reveal during intro
  if (uReveal < 0.999) {
    float mask = inkWashMask(baseUV, uReveal, 1.7);
    vec3 inkCol = mix(vec3(0.086, 0.078, 0.071), vec3(0.71, 0.54, 0.28), smoothstep(0.15, 0.55, mask) * (1.0 - mask));
    col = mix(inkCol, col, mask);
  }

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
uniform float uAspect;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  // Background parchment & faint hatching with safe 1.04 overscan
  vec2 bgUV = (baseUV - 0.5) / 1.04 + 0.5 - uPtr * vec2(0.012, 0.009) * uGrow + boilOffset(baseUV, uTime) * 0.45;
  vec3 col = texture(uBg, clamp(bgUV, 0.001, 0.999)).rgb;

  // Subtle drifting golden ink mist wisps behind the hooded traveler
  float mist = fbm(baseUV * vec2(3.5, 4.8) + vec2(uTime * 0.045, -uTime * 0.025));
  float mistFade = smoothstep(0.35, 0.78, mist) * 0.065 * uGrow;
  col = mix(col, vec3(0.71, 0.54, 0.28), mistFade);

  // Foreground hooded figure: 1.075 safe overscan anchored near center so right/bottom cloak edges never tear
  vec2 fShift = clamp(uPtr * vec2(0.015, 0.010) * uGrow + vec2(0.005, 0.006) * uScroll, vec2(-0.016), vec2(0.016));
  float breath = 1.0 + 0.0045 * sin(uTime * 1.25);
  float fScale = (1.075 + 0.035 * uScroll) * breath;
  vec2 fgAnchor = vec2(0.50, 0.60);
  vec2 fgUV = (baseUV - fgAnchor) / fScale + fgAnchor - fShift;

  // Hair wisps wind (strictly left of eye/brow) + lower cloak folds wind
  float hairMask = smoothstep(0.41, 0.465, fgUV.x) * smoothstep(0.535, 0.495, fgUV.x)
                 * smoothstep(0.195, 0.24, fgUV.y) * smoothstep(0.305, 0.275, fgUV.y);
  float cloakWind = smoothstep(0.62, 0.95, fgUV.y) * smoothstep(0.35, 0.55, fgUV.x);
  float wind = sin(fgUV.y * 22.0 - uTime * 3.1 + fgUV.x * 12.0);
  fgUV += vec2(wind * 0.0028 * hairMask + wind * 0.0032 * cloakWind,
               cos(fgUV.x * 18.0 - uTime * 2.4) * 0.0018 * (hairMask + cloakWind));
  fgUV += boilOffset(fgUV, uTime) * 0.35;

  vec4 fg = texture(uFg, clamp(fgUV, 0.001, 0.999));
  col = mix(col, fg.rgb, fg.a);

  // Closer-plane twinkling ochre stars/sparks drifting ahead of the portrait
  vec2 spUV = baseUV - uPtr * vec2(0.032, 0.022) * uGrow;
  vec2 spGrid = spUV * vec2(16.0, 24.0) + vec2(sin(uTime * 0.22) * 0.08, cos(uTime * 0.18) * 0.08);
  vec2 spCell = floor(spGrid);
  vec2 spFrac = fract(spGrid) - 0.5;
  float spRnd = hash21(spCell + 41.2);
  float inConstZone = step(0.52, spUV.x) * (smoothstep(0.38, 0.10, spUV.y) + smoothstep(0.72, 0.92, spUV.y));
  if (spRnd > 0.87 && inConstZone > 0.2) {
    vec2 off = (vec2(hash21(spCell + 2.3), hash21(spCell + 9.1)) - 0.5) * 0.5;
    vec2 d = (spFrac - off) * vec2(0.67, 1.0);
    // 4-point star sparkle shape
    float star = exp(-(abs(d.x) * 28.0 + abs(d.y) * 6.0)) + exp(-(abs(d.y) * 28.0 + abs(d.x) * 6.0));
    float tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(uTime * (2.0 + spRnd * 2.6) + spRnd * 30.0));
    col = mix(col, vec3(0.84, 0.65, 0.33), clamp(star * tw * 0.75 * uGrow, 0.0, 0.85));
  }

  // Organic parchment ink-wash bloom as the inset expands into the tall panel
  if (uGrow < 0.96) {
    float gReveal = smoothstep(0.0, 0.96, uGrow);
    float mask = inkWashMask(baseUV, 0.28 + 0.72 * gReveal, 4.3);
    col = mix(vec3(0.95, 0.92, 0.86), col, mix(0.65, 1.0, mask));
  }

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
uniform float uAspect;
${GLSL_SHARED}
void main() {
  vec2 baseUV = (vUv - uCover.xy) / uCover.zw;

  // Deep night sky base (#161412)
  vec3 col = vec3(0.086, 0.078, 0.071);

  // Twinkling night sky stars with deep counter-parallax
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

  // Rising moon with slow rotation, counter-parallax, and atmospheric halo
  vec2 moonPos = vec2(uMoonMeta.x, uMoonMeta.y + (1.0 - uMoonRise) * 0.62)
               - uPtr * uPtrWeight * vec2(0.014, 0.009);
  vec2 moonSize = vec2(uMoonMeta.z, uMoonMeta.z * 1.5);
  vec2 moonCenter = moonPos + moonSize * 0.5;

  vec2 haloDelta = (baseUV - moonCenter) * vec2(1.5, 1.0);
  float halo = exp(-dot(haloDelta, haloDelta) * 26.0) * smoothstep(0.05, 0.5, uMoonRise);
  col += vec3(0.92, 0.87, 0.76) * halo * 0.22;

  vec2 mLocal = (baseUV - moonPos) / moonSize;
  vec2 mRot = rot2(mLocal - 0.5, -uTime * 0.008) + 0.5;
  if (mRot.x >= 0.0 && mRot.x <= 1.0 && mRot.y >= 0.0 && mRot.y <= 1.0) {
    vec4 mTex = texture(uMoon, mRot);
    col = mix(col, mTex.rgb, mTex.a);
  }

  // Volumetric drifting canyon mist behind the monolith & cliffs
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

  // Pulsing crimson disc aura & expanding ink-ring signal before flood
  vec2 dDelta = (baseUV - uDiscMeta.xy) * vec2(1.5, 1.0);
  float dDist = length(dDelta);
  float rNorm = uDiscMeta.z * 1.5;
  float pulseBeat = 0.5 + 0.5 * sin(uTime * 2.4);
  float discGlow = exp(-pow(dDist / (rNorm * (1.25 + 0.22 * pulseBeat)), 2.0)) * (0.28 + 0.28 * pulseBeat);
  float ringPhase = fract(uTime * 0.38);
  float ringDist = abs(dDist - rNorm * (0.95 + 1.15 * ringPhase));
  float ringGlow = exp(-pow(ringDist / 0.012, 2.0)) * (1.0 - ringPhase) * 0.32;
  col += vec3(0.68, 0.14, 0.10) * (discGlow + ringGlow) * uFloodFade;

  // Climbing silhouette: moves up steps, stride bob, foreground parallax, and cape wind flutter
  vec2 wAnchor = vec2(0.41, 0.92);
  float wScale = mix(1.0, 0.89, uClimb);
  float stepBob = abs(sin(uTime * 2.8)) * 0.0012 * (0.35 + 0.65 * uClimb);
  vec2 wShift = vec2(-0.004 * uClimb, -0.032 * uClimb - stepBob)
              + uPtr * uPtrWeight * vec2(0.022, 0.012);
  vec2 wUV = (baseUV - wAnchor) / wScale + wAnchor - wShift;

  float capeFlutter = smoothstep(0.415, 0.388, wUV.x) * smoothstep(0.81, 0.91, wUV.y);
  float cWave = sin(wUV.y * 95.0 - uTime * 5.2 + wUV.x * 40.0) * 0.0022;
  wUV += vec2(cWave, cWave * 0.4) * capeFlutter;

  vec4 fgTex = texture(uFg, clamp(wUV, 0.001, 0.999));
  col = mix(col, fgTex.rgb, fgTex.a);

  // Climax vignette focusing into the crimson disc during push
  if (uPush > 0.01) {
    float vigR = length((baseUV - uDiscMeta.xy) * vec2(1.35, 1.0));
    float vig = smoothstep(0.16, 0.68, vigR) * smoothstep(0.15, 1.0, uPush) * 0.72;
    col = mix(col, vec3(0.05, 0.035, 0.035), vig);
  }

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

  const fragSrc = kind === 'walk' ? FRAG_WALK : kind === 'face' ? FRAG_FACE : FRAG_STEPS;
  const program = linkProgram(gl, fragSrc);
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
    uGrow: uLoc('uGrow'),
    uPtrWeight: uLoc('uPtrWeight'),
    uMoonRise: uLoc('uMoonRise'),
    uClimb: uLoc('uClimb'),
    uPush: uLoc('uPush'),
    uFloodFade: uLoc('uFloodFade'),
    uMoonMeta: uLoc('uMoonMeta'),
    uDiscMeta: uLoc('uDiscMeta'),
    uAspect: uLoc('uAspect'),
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

      if (kind === 'walk') {
        const p = params as WalkRenderParams;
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
        gl.uniform1f(loc.uAspect, p.aspect);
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
        gl.uniform1f(loc.uAspect, p.aspect);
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
        gl.uniform1f(loc.uAspect, p.aspect);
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
