export interface CoverBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface StoryImageMeta {
  w: number;
  h: number;
  fx: number;
  fy: number;
}

/** Clamp a numeric value between a (default 0) and b (default 1). */
export const iscClamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));

/** Normalize progress p into [0, 1] over the interval [a, b]. */
export const iscSpan = (p: number, a: number, b: number): number => iscClamp((p - a) / (b - a));

/** Cubic ease-out curve. */
export const iscEaseOut = (t: number): number => 1 - Math.pow(1 - t, 3);

/** Cubic ease-in-out curve. */
export const iscEaseInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Linear interpolation between a and b at factor t. */
export const iscLerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Frame-rate independent exponential smoothing factor for time constant tau (seconds). */
export const iscDamp = (dt: number, tau: number): number => 1 - Math.exp(-dt / tau);

/** Number of characters revealed for a caption of length len at progress t. */
export const iscTyped = (len: number, t: number): number => Math.round(len * iscClamp(t));

/** Scroll beats as fractions of the total track; exits complete before the next entrance. */
export const ISC_BEATS = {
  pullBack: [0, 0.06],
  cap: [
    [0, 0.03],
    [0.11, 0.155],
    [0.255, 0.295],
    [0.3, 0.345],
    [0.46, 0.5],
    [0.51, 0.55],
    [0.655, 0.695],
    [0.7, 0.738],
    [0.83, 0.865],
    [0.875, 0.905],
  ],
  handIn: [0.04, 0.08],
  faceIn: [0.085, 0.125],
  aOut: [0.175, 0.23],
  faceGrow: [0.185, 0.255],
  bOut: [0.365, 0.415],
  dIn: [0.405, 0.455],
  dDrift: [0.45, 0.57],
  dOut: [0.565, 0.61],
  eIn: [0.6, 0.65],
  ePush: [0.645, 0.745],
  eOut: [0.742, 0.785],
  cIn: [0.775, 0.825],
  moonRise: [0.785, 0.875],
  bootIn: [0.85, 0.885],
  push: [0.9, 0.965],
  flood: [0.935, 0.978],
  outro: [0.97, 0.998],
} as const;

/** Image dimensions and measured focal/overlay coordinates in normalized image fractions. */
export const STORY_META = {
  WALK: { w: 1536, h: 1024, fx: 0.55, fy: 0.7 } satisfies StoryImageMeta,
  FACE: { w: 1024, h: 1536, fx: 0.6, fy: 0.34 } satisfies StoryImageMeta,
  BRIDGE: { w: 1536, h: 1024, fx: 0.45, fy: 0.64 } satisfies StoryImageMeta,
  GATE: { w: 1536, h: 1024, fx: 0.5, fy: 0.68 } satisfies StoryImageMeta,
  STEPS: { w: 1536, h: 1024, fx: 0.5, fy: 0.62 } satisfies StoryImageMeta,
  MOON: { x: 0.388869, y: 0.083633, s: 0.24 },
  DISC: { x: 0.489365, y: 0.440377, r: 0.047119 },
  LANTERN: { x: 0.605389, y: 0.76609 },
  WALK_FOOT: { x: 0.550679, y: 0.881836 },
  BRIDGE_LANTERN: { x: 0.402506, y: 0.717313 },
  BRIDGE_FOOT: { x: 0.343736, y: 0.852539 },
  GATE_LANTERN: { x: 0.531337, y: 0.872141 },
  GATE_BEACON: { x: 0.49966, y: 0.585643 },
  GATE_FOOT: { x: 0.497614, y: 0.957031 },
  STEPS_FOOT: { x: 0.410256, y: 0.939453 },
} as const;

export const STORY_CONTENT = {
  name: 'Ferrel',
  captions: [
    'Chapter I. Every system starts the same way: an empty canvas, quiet midnight, and a question.',
    'So I open the editor and start sketching in logic and ink.',
    'Then the spark arrives — somewhere between precision and imagination.',
    "I'm Ferrel. I craft fluid web systems, 3D worlds, and interactive stories from Depok.",
    'Architecture meets craft — bridging raw prototypes into living worlds.',
    'Every line of code, every frame, every interaction built to endure.',
    'Through noise, latency, and endless iteration — only what matters survives.',
    'Beyond the threshold, a single crimson signal begins to burn.',
    'Commit by commit, pixel by pixel — the craft takes shape in the dark.',
    'Until one clear red signal is all that remains in focus.',
  ],
  outro: 'The next chapter starts with a hello.',
  outroSub: 'Ferrel Rashad · Full-Stack & Creative Developer',
  ctaLabel: 'Say hello',
} as const;

/**
 * Compute image placement box (x, y, w, h) so an image (iw, ih) covers a frame (fw, fh)
 * at zoom factor z, centering focal point (fx, fy) as closely as frame bounds allow.
 */
export function iscCover(
  iw: number,
  ih: number,
  fw: number,
  fh: number,
  z: number,
  fx: number,
  fy: number,
): CoverBox {
  const s = Math.max(fw / iw, fh / ih) * z;
  const w = iw * s;
  const h = ih * s;
  const x = iscClamp(fw / 2 - fx * w, fw - w, 0);
  const y = iscClamp(fh / 2 - fy * h, fh - h, 0);
  return { x, y, w, h };
}

/** Compute bounded pixel parallax offset from normalized input [-1, 1] and weight [0, 1]. */
export const iscParallaxOffset = (norm: number, maxPx: number, weight = 1): number =>
  iscClamp(norm, -1, 1) * maxPx * iscClamp(weight);

/** Normalized cover transform (x/fw, y/fh, w/fw, h/fh) matching iscCover for WebGL UVs. */
export function iscCoverNorm(
  iw: number,
  ih: number,
  fw: number,
  fh: number,
  z: number,
  fx: number,
  fy: number,
): CoverBox {
  const c = iscCover(iw, ih, fw, fh, z, fx, fy);
  return {
    x: fw > 0 ? c.x / fw : 0,
    y: fh > 0 ? c.y / fh : 0,
    w: fw > 0 ? c.w / fw : 1,
    h: fh > 0 ? c.h / fh : 1,
  };
}

/** Smoothly damp final-panel pointer parallax to 0 before the crimson disc flood begins. */
export const iscPointerFadeBeforeFlood = (p: number): number =>
  1 - iscEaseInOut(iscSpan(p, ISC_BEATS.flood[0] - 0.06, ISC_BEATS.flood[0]));
