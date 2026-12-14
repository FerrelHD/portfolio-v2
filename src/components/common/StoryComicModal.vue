<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      ref="storyOverlay"
      data-lenis-prevent
      class="isc-root fixed inset-0 z-[135] overflow-hidden select-none will-change-[clip-path]"
      style="
        clip-path: inset(100% 0 0 0);
        --isc-paper: #f2ece1;
        --isc-ink: #1e1c1a;
        --isc-ochre: #b58947;
        --isc-red: #8c2318;
        --isc-cream: #f7f1e3;
        --isc-night: #161412;
        --isc-ink-ui: #1e1c1a;
        --isc-serif: 'IM Fell English', 'PP Editorial Old', 'Instrument Serif', Georgia, serif;
        --isc-type: 'Special Elite', ui-monospace, 'Courier New', Courier, monospace;
      "
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Story Comic — Ferrel Rashad"
    >
      <div
        ref="scrollRef"
        class="isc-scroll"
        data-lenis-prevent
        tabindex="0"
        aria-label="Scroll to read interactive comic"
      >
        <div ref="trackRef" class="isc-track" style="height: 1050%">
          <div ref="stageRef" class="isc-stage">
            <div class="isc-grain" aria-hidden="true" />

            <!-- Panel I: The Walk -->
            <div
              ref="aRef"
              class="isc-panel"
              role="img"
              aria-label="Panel one: a cloaked engineer carrying an ochre lantern walks across a cracked geometric plain under a black sky"
              style="z-index: 6"
            >
              <div class="isc-frame">
                <div class="isc-cam">
                  <img
                    class="isc-img isc-layer"
                    data-isc-walk-bg=""
                    src="/story/panel-walk-bg.webp"
                    alt=""
                    decoding="async"
                  />
                  <svg
                    class="isc-layer isc-sky-dust"
                    data-isc-dust=""
                    viewBox="0 0 1536 1024"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <circle cx="148" cy="112" r="1.4" fill="#f7f1e3" opacity="0.55" />
                    <circle cx="284" cy="214" r="1.1" fill="#b58947" opacity="0.5" />
                    <circle cx="390" cy="88" r="1.6" fill="#f7f1e3" opacity="0.45" />
                    <circle cx="512" cy="176" r="1.0" fill="#f7f1e3" opacity="0.38" />
                    <circle cx="640" cy="128" r="1.5" fill="#b58947" opacity="0.6" />
                    <circle cx="748" cy="252" r="1.2" fill="#f7f1e3" opacity="0.4" />
                    <circle cx="842" cy="96" r="1.4" fill="#f7f1e3" opacity="0.52" />
                    <circle cx="964" cy="188" r="1.1" fill="#b58947" opacity="0.48" />
                    <circle cx="1086" cy="134" r="1.7" fill="#f7f1e3" opacity="0.5" />
                    <circle cx="1194" cy="238" r="1.2" fill="#f7f1e3" opacity="0.36" />
                    <circle cx="1312" cy="108" r="1.5" fill="#b58947" opacity="0.55" />
                    <circle cx="1418" cy="196" r="1.3" fill="#f7f1e3" opacity="0.44" />
                    <circle cx="212" cy="342" r="1.1" fill="#f7f1e3" opacity="0.3" />
                    <circle cx="446" cy="396" r="1.3" fill="#b58947" opacity="0.35" />
                    <circle cx="692" cy="364" r="1.0" fill="#f7f1e3" opacity="0.32" />
                    <circle cx="910" cy="328" r="1.4" fill="#f7f1e3" opacity="0.38" />
                    <circle cx="1136" cy="382" r="1.2" fill="#b58947" opacity="0.4" />
                    <circle cx="1364" cy="336" r="1.1" fill="#f7f1e3" opacity="0.34" />
                    <circle cx="566" cy="468" r="1.0" fill="#b58947" opacity="0.28" />
                    <circle cx="1014" cy="482" r="1.2" fill="#f7f1e3" opacity="0.28" />
                  </svg>
                  <div class="isc-layer isc-walk-fg" data-isc-walk-fg="">
                    <img
                      class="isc-img isc-layer"
                      src="/story/panel-walk-fg.webp"
                      alt=""
                      decoding="async"
                    />
                    <div
                      class="isc-lantern-glow"
                      data-isc-lantern=""
                      aria-hidden="true"
                      :style="{
                        left: `${STORY_META.LANTERN.x * 100}%`,
                        top: `${STORY_META.LANTERN.y * 100}%`,
                      }"
                    />
                  </div>
                </div>
                <canvas class="isc-gl-canvas" data-isc-gl="" aria-hidden="true" />
                <h2 class="isc-title" :aria-label="STORY_CONTENT.name">
                  <span
                    v-for="(ch, idx) in titleLetters"
                    :key="idx"
                    class="isc-title-ch"
                    aria-hidden="true"
                    style="opacity: 0"
                  >{{ ch }}</span>
                </h2>
              </div>
              <div class="isc-inset" data-isc-hand="" style="visibility: hidden">
                <img
                  class="isc-img"
                  src="/story/inset-hand.jpg"
                  alt=""
                  decoding="async"
                />
              </div>
              <p
                v-for="idx in [0, 1]"
                :key="idx"
                :ref="(el) => setCapRef(idx, el as HTMLParagraphElement | null)"
                class="isc-cap"
                style="visibility: hidden"
              >
                <span class="isc-sr">{{ STORY_CONTENT.captions[idx] }}</span>
                <span class="isc-ghost" aria-hidden="true">{{ STORY_CONTENT.captions[idx] }}</span>
                <span aria-hidden="true">
                  <span :ref="(el) => setTypedRef(idx, el as HTMLSpanElement | null)" />
                  <i class="isc-caret" />
                </span>
              </p>
            </div>

            <!-- Panel II: The Face (grows out of an inset in Panel I) -->
            <div
              ref="bRef"
              class="isc-panel"
              role="img"
              aria-label="Panel two: the hooded traveller looks upward as antique ochre sparks and constellations arrive"
              style="visibility: hidden; z-index: 8"
            >
              <div class="isc-frame" style="background: var(--isc-paper)">
                <div class="isc-cam">
                  <img
                    class="isc-img isc-layer isc-face-bg"
                    data-isc-face-bg=""
                    src="/story/panel-face-bg.webp"
                    alt=""
                    decoding="async"
                  />
                  <img
                    class="isc-img isc-layer isc-face-fg"
                    data-isc-face-fg=""
                    src="/story/panel-face-fg.webp"
                    alt=""
                    decoding="async"
                  />
                  <svg
                    class="isc-layer isc-sparks"
                    data-isc-sparks=""
                    viewBox="0 0 1024 1536"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <g fill="none" stroke="#b58947" stroke-linecap="round">
                      <path d="M742 142 Q896 196 958 348" stroke-width="1.4" opacity="0.55" />
                      <path d="M582 224 Q676 198 764 218" stroke-width="1.1" opacity="0.45" />
                      <path d="M262 1068 Q304 1142 362 1178" stroke-width="1.2" opacity="0.48" />
                      <path d="M736 1258 L848 1344 L944 1286" stroke-width="1.1" stroke-dasharray="6 8" opacity="0.52" />
                    </g>
                    <g fill="#b58947">
                      <path class="isc-spark-star" style="--isc-d: 0s" d="M792 178 l3.5 10.5 l10.5 3.5 l-10.5 3.5 l-3.5 10.5 l-3.5 -10.5 l-10.5 -3.5 l10.5 -3.5 z" />
                      <path class="isc-spark-star" style="--isc-d: 0.9s" d="M718 524 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" />
                      <path class="isc-spark-star" style="--isc-d: 1.7s" d="M842 1218 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4 z" />
                      <path class="isc-spark-star" style="--isc-d: 2.4s" d="M356 1126 l2.5 7.5 l7.5 2.5 l-7.5 2.5 l-2.5 7.5 l-2.5 -7.5 l-7.5 -2.5 l7.5 -2.5 z" />
                      <circle class="isc-spark-dot" style="--isc-d: 0.4s" cx="638" cy="186" r="3" />
                      <circle class="isc-spark-dot" style="--isc-d: 1.3s" cx="894" cy="248" r="2.6" />
                      <circle class="isc-spark-dot" style="--isc-d: 2.1s" cx="272" cy="1078" r="2.8" />
                      <circle class="isc-spark-dot" style="--isc-d: 0.7s" cx="748" cy="1268" r="3" />
                      <circle class="isc-spark-dot" style="--isc-d: 1.9s" cx="932" cy="1294" r="2.4" />
                    </g>
                  </svg>
                </div>
                <canvas class="isc-gl-canvas" data-isc-gl="" aria-hidden="true" />
              </div>
              <p
                v-for="idx in [2, 3]"
                :key="idx"
                :ref="(el) => setCapRef(idx, el as HTMLParagraphElement | null)"
                class="isc-cap"
                style="visibility: hidden"
              >
                <span class="isc-sr">{{ STORY_CONTENT.captions[idx] }}</span>
                <span class="isc-ghost" aria-hidden="true">{{ STORY_CONTENT.captions[idx] }}</span>
                <span aria-hidden="true">
                  <span :ref="(el) => setTypedRef(idx, el as HTMLSpanElement | null)" />
                  <i class="isc-caret" />
                </span>
              </p>
            </div>

            <!-- Panel III: The Astral Bridge -->
            <div
              ref="dRef"
              class="isc-panel"
              role="img"
              aria-label="Panel three: the cloaked traveller crosses a cracked stone bridge overlooking a misty chasm toward distant monolithic spires"
              style="visibility: hidden; z-index: 9"
            >
              <div class="isc-frame">
                <div class="isc-cam">
                  <img
                    class="isc-img isc-layer"
                    data-isc-bridge-bg=""
                    src="/story/panel-bridge-bg.webp"
                    alt=""
                    decoding="async"
                  />
                  <img
                    class="isc-img isc-layer"
                    data-isc-bridge-fg=""
                    src="/story/panel-bridge-fg.webp"
                    alt=""
                    decoding="async"
                  />
                </div>
                <canvas class="isc-gl-canvas" data-isc-gl="" aria-hidden="true" />
              </div>
              <p
                v-for="idx in [4, 5]"
                :key="idx"
                :ref="(el) => setCapRef(idx, el as HTMLParagraphElement | null)"
                class="isc-cap"
                style="visibility: hidden"
              >
                <span class="isc-sr">{{ STORY_CONTENT.captions[idx] }}</span>
                <span class="isc-ghost" aria-hidden="true">{{ STORY_CONTENT.captions[idx] }}</span>
                <span aria-hidden="true">
                  <span :ref="(el) => setTypedRef(idx, el as HTMLSpanElement | null)" />
                  <i class="isc-caret" />
                </span>
              </p>
            </div>

            <!-- Panel IV: The Twin Pillars Gate -->
            <div
              ref="eRef"
              class="isc-panel"
              role="img"
              aria-label="Panel four: the traveller walks between colossal weathered stone pillars toward a distant glowing crimson rift"
              style="visibility: hidden; z-index: 10"
            >
              <div class="isc-frame">
                <div class="isc-cam">
                  <img
                    class="isc-img isc-layer"
                    data-isc-gate-bg=""
                    src="/story/panel-gate-bg.webp"
                    alt=""
                    decoding="async"
                  />
                  <img
                    class="isc-img isc-layer"
                    data-isc-gate-fg=""
                    src="/story/panel-gate-fg.webp"
                    alt=""
                    decoding="async"
                  />
                </div>
                <canvas class="isc-gl-canvas" data-isc-gl="" aria-hidden="true" />
              </div>
              <p
                v-for="idx in [6, 7]"
                :key="idx"
                :ref="(el) => setCapRef(idx, el as HTMLParagraphElement | null)"
                class="isc-cap"
                style="visibility: hidden"
              >
                <span class="isc-sr">{{ STORY_CONTENT.captions[idx] }}</span>
                <span class="isc-ghost" aria-hidden="true">{{ STORY_CONTENT.captions[idx] }}</span>
                <span aria-hidden="true">
                  <span :ref="(el) => setTypedRef(idx, el as HTMLSpanElement | null)" />
                  <i class="isc-caret" />
                </span>
              </p>
            </div>

            <!-- Panel V: The Steps & Monolith (Moon rises behind transparent sky) -->
            <div
              ref="cRef"
              class="isc-panel"
              role="img"
              aria-label="Panel five: the traveller climbs stone steps toward a dark monolith with a crimson disc under a rising moon"
              style="visibility: hidden; z-index: 11"
            >
              <div class="isc-frame" style="background: var(--isc-night)">
                <div class="isc-cam">
                  <svg
                    class="isc-layer isc-night-stars"
                    data-isc-stars=""
                    viewBox="0 0 1536 1024"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <circle cx="128" cy="94" r="1.4" fill="#f7f1e3" opacity="0.58" />
                    <circle cx="242" cy="186" r="1.1" fill="#b58947" opacity="0.5" />
                    <circle cx="358" cy="74" r="1.5" fill="#f7f1e3" opacity="0.46" />
                    <circle cx="486" cy="148" r="1.2" fill="#f7f1e3" opacity="0.42" />
                    <circle cx="614" cy="82" r="1.3" fill="#b58947" opacity="0.54" />
                    <circle cx="776" cy="118" r="1.5" fill="#f7f1e3" opacity="0.5" />
                    <circle cx="924" cy="76" r="1.2" fill="#f7f1e3" opacity="0.46" />
                    <circle cx="1056" cy="162" r="1.6" fill="#b58947" opacity="0.58" />
                    <circle cx="1192" cy="98" r="1.3" fill="#f7f1e3" opacity="0.5" />
                    <circle cx="1328" cy="196" r="1.4" fill="#f7f1e3" opacity="0.45" />
                    <circle cx="1434" cy="118" r="1.1" fill="#b58947" opacity="0.52" />
                    <circle cx="192" cy="316" r="1.2" fill="#f7f1e3" opacity="0.34" />
                    <circle cx="422" cy="272" r="1.1" fill="#b58947" opacity="0.38" />
                    <circle cx="1124" cy="294" r="1.3" fill="#f7f1e3" opacity="0.4" />
                    <circle cx="1368" cy="342" r="1.2" fill="#b58947" opacity="0.36" />
                  </svg>
                  <div class="isc-moon-wrap" data-isc-moon="">
                    <div class="isc-moon-halo" aria-hidden="true" />
                    <img
                      class="isc-img isc-layer"
                      src="/story/moon.png"
                      alt=""
                      decoding="async"
                    />
                  </div>
                  <div class="isc-mist" data-isc-mist="" aria-hidden="true" />
                  <img
                    class="isc-img isc-layer"
                    data-isc-steps-bg=""
                    src="/story/panel-steps-bg.webp"
                    alt=""
                    decoding="async"
                  />
                  <div class="isc-disc-pulse" data-isc-pulse="" aria-hidden="true" />
                  <img
                    class="isc-img isc-layer isc-steps-walker"
                    data-isc-steps-walker=""
                    src="/story/panel-steps-walker.webp"
                    alt=""
                    decoding="async"
                  />
                </div>
                <canvas class="isc-gl-canvas" data-isc-gl="" aria-hidden="true" />
                <div class="isc-push-vignette" data-isc-vignette="" aria-hidden="true" />
              </div>
              <div class="isc-inset" data-isc-boot="" style="visibility: hidden">
                <img
                  class="isc-img"
                  src="/story/inset-boot.jpg"
                  alt=""
                  decoding="async"
                />
              </div>
              <p
                v-for="idx in [8, 9]"
                :key="idx"
                :ref="(el) => setCapRef(idx, el as HTMLParagraphElement | null)"
                class="isc-cap"
                style="visibility: hidden"
              >
                <span class="isc-sr">{{ STORY_CONTENT.captions[idx] }}</span>
                <span class="isc-ghost" aria-hidden="true">{{ STORY_CONTENT.captions[idx] }}</span>
                <span aria-hidden="true">
                  <span :ref="(el) => setTypedRef(idx, el as HTMLSpanElement | null)" />
                  <i class="isc-caret" />
                </span>
              </p>
            </div>

            <!-- Flood Crimson Disc -->
            <div ref="discRef" class="isc-disc" style="visibility: hidden" />

            <!-- Final Screen Outro & Actions -->
            <div ref="outroRef" class="isc-outro" style="visibility: hidden; pointer-events: none">
              <p class="isc-outro-t">{{ STORY_CONTENT.outro }}</p>
              <p class="isc-outro-s">{{ STORY_CONTENT.outroSub }}</p>
              <div class="isc-outro-actions">
                <button
                  type="button"
                  class="isc-outro-btn isc-outro-primary"
                  @click="handleGoContact"
                >
                  <span>Say hello</span>
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  class="isc-outro-btn isc-outro-secondary"
                  @click="handleReplay"
                >
                  <span>Replay story</span>
                  <span aria-hidden="true">↑</span>
                </button>
              </div>
            </div>

            <!-- Minimal Floating Close Control -->
            <header class="isc-nav">
              <button
                ref="closeBtn"
                type="button"
                class="isc-close group"
                aria-label="Close interactive story comic"
                @click="handleClose"
              >
                <span class="inline-block transition-transform duration-300 group-hover:rotate-90 leading-none">
                  ✕
                </span>
              </button>
            </header>

            <span ref="hintRef" class="isc-hint" aria-hidden="true" style="opacity: 0">
              scroll to read
            </span>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
  import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
  import gsap from 'gsap';
  import { captureFocusOrigin, restoreFocusOrigin, trapDialogTab } from '@/utils/modalFocus';
  import { prefersReducedMotion } from '@/utils/motion';
  import {
    ISC_BEATS,
    STORY_CONTENT,
    STORY_META,
    iscClamp,
    iscCover,
    iscCoverNorm,
    iscDamp,
    iscEaseInOut,
    iscEaseOut,
    iscLerp,
    iscParallaxOffset,
    iscPointerFadeBeforeFlood,
    iscSpan,
    iscTyped,
    type CoverBox,
    type StoryImageMeta,
  } from '@/utils/storyComicMath';
  import {
    createPanelGLRenderer,
    type BridgeRenderParams,
    type FaceRenderParams,
    type GateRenderParams,
    type PanelGLRenderer,
    type StepsRenderParams,
    type WalkRenderParams,
  } from '@/utils/storyComicWebGL';

  const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Special+Elite&display=swap';

  const props = defineProps<{
    isOpen: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
    (e: 'navigateContact'): void;
  }>();

  const titleLetters = computed(() => Array.from(STORY_CONTENT.name));

  const storyOverlay = ref<HTMLElement | null>(null);
  const scrollRef = ref<HTMLElement | null>(null);
  const trackRef = ref<HTMLElement | null>(null);
  const stageRef = ref<HTMLElement | null>(null);
  const aRef = ref<HTMLElement | null>(null);
  const bRef = ref<HTMLElement | null>(null);
  const dRef = ref<HTMLElement | null>(null);
  const eRef = ref<HTMLElement | null>(null);
  const cRef = ref<HTMLElement | null>(null);
  const discRef = ref<HTMLElement | null>(null);
  const outroRef = ref<HTMLElement | null>(null);
  const hintRef = ref<HTMLElement | null>(null);
  const closeBtn = ref<HTMLButtonElement | null>(null);

  const capRefs: (HTMLParagraphElement | null)[] = [];
  const typedRefs: (HTMLSpanElement | null)[] = [];

  const setCapRef = (idx: number, el: HTMLParagraphElement | null) => {
    capRefs[idx] = el;
  };
  const setTypedRef = (idx: number, el: HTMLSpanElement | null) => {
    typedRefs[idx] = el;
  };

  let previousFocus: HTMLElement | null = null;
  let activeClipTimeline: gsap.core.Timeline | null = null;
  let cleanupEngine: (() => void) | null = null;

  const ensureComicFonts = () => {
    if (typeof document === 'undefined' || document.querySelector('link[data-isc-font]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_HREF;
    link.setAttribute('data-isc-font', '');
    document.head.appendChild(link);
  };

  const openAnimation = () => {
    nextTick(() => {
      if (!storyOverlay.value) return;
      if (activeClipTimeline) activeClipTimeline.kill();

      if (prefersReducedMotion()) {
        gsap.set(storyOverlay.value, { clipPath: 'inset(0% 0 0 0)' });
        return;
      }

      gsap.set(storyOverlay.value, { clipPath: 'inset(100% 0 0 0)' });
      activeClipTimeline = gsap.timeline();
      activeClipTimeline.to(storyOverlay.value, {
        clipPath: 'inset(0% 0 0 0)',
        duration: 0.65,
        ease: 'power3.inOut',
      });
    });
  };

  const closeAnimation = (callback?: () => void) => {
    if (!storyOverlay.value || prefersReducedMotion()) {
      callback?.();
      return;
    }

    if (activeClipTimeline) activeClipTimeline.kill();
    activeClipTimeline = gsap.timeline({
      onComplete: () => callback?.(),
    });
    activeClipTimeline.to(storyOverlay.value, {
      clipPath: 'inset(100% 0 0 0)',
      duration: 0.45,
      ease: 'power3.inOut',
    });
  };

  const handleClose = () => {
    closeAnimation(() => {
      emit('close');
    });
  };

  const handleGoContact = () => {
    closeAnimation(() => {
      emit('navigateContact');
    });
  };

  const handleReplay = () => {
    if (!scrollRef.value) return;
    scrollRef.value.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!props.isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
      return;
    }
    trapDialogTab(storyOverlay.value, e);
  };

  const initComicEngine = () => {
    cleanupEngine?.();
    cleanupEngine = null;

    const root = storyOverlay.value;
    const scroller = scrollRef.value;
    const track = trackRef.value;
    const stage = stageRef.value;
    const A = aRef.value;
    const Bp = bRef.value;
    const D = dRef.value;
    const E = eRef.value;
    const C = cRef.value;
    const disc = discRef.value;
    const outroEl = outroRef.value;

    if (!root || !scroller || !track || !stage || !A || !Bp || !D || !E || !C || !disc || !outroEl) return;

    const still = prefersReducedMotion();
    const q = (el: Element, sel: string) => el.querySelector(sel) as HTMLElement;

    const aFrame = q(A, '.isc-frame');
    const bFrame = q(Bp, '.isc-frame');
    const dFrame = q(D, '.isc-frame');
    const eFrame = q(E, '.isc-frame');
    const cFrame = q(C, '.isc-frame');
    const aCam = q(A, '.isc-cam');
    const bCam = q(Bp, '.isc-cam');
    const dCam = q(D, '.isc-cam');
    const eCam = q(E, '.isc-cam');
    const cCam = q(C, '.isc-cam');
    const walkBg = q(A, '[data-isc-walk-bg]') as HTMLImageElement;
    const dustSvg = q(A, '[data-isc-dust]');
    const walkFg = q(A, '[data-isc-walk-fg]');
    const walkFgImg = q(walkFg, 'img') as HTMLImageElement;
    const lanternGlow = q(A, '[data-isc-lantern]');
    const faceBg = q(Bp, '[data-isc-face-bg]') as HTMLImageElement;
    const faceFg = q(Bp, '[data-isc-face-fg]') as HTMLImageElement;
    const sparksSvg = q(Bp, '[data-isc-sparks]');
    const bridgeBg = q(D, '[data-isc-bridge-bg]') as HTMLImageElement;
    const bridgeFg = q(D, '[data-isc-bridge-fg]') as HTMLImageElement;
    const gateBg = q(E, '[data-isc-gate-bg]') as HTMLImageElement;
    const gateFg = q(E, '[data-isc-gate-fg]') as HTMLImageElement;
    const starsSvg = q(C, '[data-isc-stars]');
    const moonWrap = q(C, '[data-isc-moon]');
    const moonImg = q(moonWrap, 'img') as HTMLImageElement;
    const mistEl = q(C, '[data-isc-mist]');
    const stepsBgImg = q(C, '[data-isc-steps-bg]') as HTMLImageElement;
    const discPulse = q(C, '[data-isc-pulse]');
    const stepsWalker = q(C, '[data-isc-steps-walker]') as HTMLImageElement;
    const vignette = q(C, '[data-isc-vignette]');
    const aCanvas = q(aFrame, '[data-isc-gl]') as HTMLCanvasElement;
    const bCanvas = q(bFrame, '[data-isc-gl]') as HTMLCanvasElement;
    const dCanvas = q(dFrame, '[data-isc-gl]') as HTMLCanvasElement;
    const eCanvas = q(eFrame, '[data-isc-gl]') as HTMLCanvasElement;
    const cCanvas = q(cFrame, '[data-isc-gl]') as HTMLCanvasElement;
    const title = q(A, '.isc-title');
    const titleChars = Array.from(title.querySelectorAll('.isc-title-ch')) as HTMLElement[];
    const hand = q(A, '[data-isc-hand]');
    const boot = q(C, '[data-isc-boot]');
    const handImg = q(hand, 'img');
    const bootImg = q(boot, 'img');
    const outroTitle = q(outroEl, '.isc-outro-t');

    const {
      WALK,
      FACE,
      BRIDGE,
      GATE,
      STEPS,
      MOON,
      DISC,
      LANTERN,
      WALK_FOOT,
      BRIDGE_LANTERN,
      BRIDGE_FOOT,
      GATE_LANTERN,
      GATE_BEACON,
      GATE_FOOT,
      STEPS_FOOT,
    } = STORY_META;
    const B = ISC_BEATS;

    let W = 0;
    let H = 0;
    let G = 32;
    let portrait = false;
    let wide: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let tall: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let baseA: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let baseB: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let baseD: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let baseE: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let baseC: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let insetW = 0;

    let target = 0;
    let p = 0;
    let ptrTargetX = 0;
    let ptrTargetY = 0;
    let ptrX = 0;
    let ptrY = 0;
    const t0 = performance.now();
    let last = t0;
    let rafId = 0;
    let disposed = false;

    let glWalk: PanelGLRenderer<WalkRenderParams> | null = null;
    let glFace: PanelGLRenderer<FaceRenderParams> | null = null;
    let glBridge: PanelGLRenderer<BridgeRenderParams> | null = null;
    let glGate: PanelGLRenderer<GateRenderParams> | null = null;
    let glSteps: PanelGLRenderer<StepsRenderParams> | null = null;

    if (!still) {
      glWalk = createPanelGLRenderer(aCanvas, 'walk', [walkBg, walkFgImg], () => {
        if (!disposed) aFrame.classList.add('isc-gl-ready');
      });
      glFace = createPanelGLRenderer(bCanvas, 'face', [faceBg, faceFg], () => {
        if (!disposed) bFrame.classList.add('isc-gl-ready');
      });
      glBridge = createPanelGLRenderer(dCanvas, 'bridge', [bridgeBg, bridgeFg], () => {
        if (!disposed) dFrame.classList.add('isc-gl-ready');
      });
      glGate = createPanelGLRenderer(eCanvas, 'gate', [gateBg, gateFg], () => {
        if (!disposed) eFrame.classList.add('isc-gl-ready');
      });
      glSteps = createPanelGLRenderer(cCanvas, 'steps', [moonImg, stepsBgImg, stepsWalker], () => {
        if (!disposed) cFrame.classList.add('isc-gl-ready');
      });
    }

    const placeCaps = () => {
      const narrowB = W < tall.w + 2 * 280 + G * 2;
      const placements = [
        { p: A, l: null, t: 0.06, r: 0.04, b: null, mw: portrait ? 0.6 : 0.36 },
        { p: A, l: portrait ? 0.08 : 0.3, t: null, r: null, b: 0.06, mw: portrait ? 0.62 : 0.34 },
        narrowB
          ? { p: Bp, l: 0.05, t: 0.05, r: null, b: null, mw: 0.7 }
          : { p: Bp, l: -0.04, t: 0.22, r: null, b: null, mw: 0.5, outside: 'left' },
        narrowB
          ? { p: Bp, l: null, t: null, r: 0.05, b: 0.05, mw: 0.8 }
          : { p: Bp, l: null, t: null, r: -0.04, b: 0.16, mw: 0.62, outside: 'right' },
        { p: D, l: 0.04, t: 0.06, r: null, b: null, mw: portrait ? 0.58 : 0.33 },
        { p: D, l: null, t: null, r: 0.04, b: 0.06, mw: portrait ? 0.58 : 0.33 },
        { p: E, l: 0.04, t: 0.06, r: null, b: null, mw: portrait ? 0.56 : 0.31 },
        { p: E, l: null, t: null, r: 0.04, b: 0.06, mw: portrait ? 0.56 : 0.31 },
        { p: C, l: 0.04, t: 0.06, r: null, b: null, mw: portrait ? 0.5 : 0.28 },
        { p: C, l: 0.04, t: null, r: null, b: 0.06, mw: portrait ? 0.5 : 0.3 },
      ] as {
        p: HTMLElement;
        l: number | null;
        t: number | null;
        r: number | null;
        b: number | null;
        mw: number;
        outside?: 'left' | 'right';
      }[];

      capRefs.forEach((el, i) => {
        const c = placements[i];
        if (!el || !c) return;
        const pw = c.p === Bp ? tall.w : wide.w;
        const ph = c.p === Bp ? tall.h : wide.h;
        const mw = c.outside ? Math.min(300, (W - tall.w) / 2 - G - 12) : pw * c.mw;
        el.style.maxWidth = Math.max(150, mw) + 'px';
        el.style.width = 'max-content';
        const bw = el.offsetWidth;
        const bh = el.offsetHeight;

        let x = 0;
        let y = 0;
        if (c.outside === 'left') x = -bw - 22;
        else if (c.outside === 'right') x = pw + 22;
        else x = c.l !== null ? c.l * pw : pw - (c.r || 0) * pw - bw;

        if (c.t !== null) y = c.t * ph;
        else y = ph - (c.b || 0) * ph - bh;

        if (i === 0 && portrait) {
          const fs = parseFloat(title.style.fontSize) || 60;
          x = pw * 0.05;
          y = ph * 0.06 + fs * 1.08 + 10;
        }
        el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      });
    };

    const layout = () => {
      const r = stage.getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (W <= 0 || H <= 0) return;

      G = W < 640 ? 16 : 32;
      portrait = W < H * 0.9;
      root.style.setProperty('--isc-g', `${G}px`);
      track.style.height = `${H * 10.5}px`;

      const top = 28;
      const bottom = W < 640 ? 32 : 28;
      const aw = W - G * 2;
      const ah = H - top - bottom;

      let fw = Math.min(aw, ah * 1.5);
      let fh = fw / 1.5;
      if (portrait) {
        fw = aw;
        fh = Math.min(ah, fw * 1.3);
      }
      wide = { x: (W - fw) / 2, y: top + (ah - fh) / 2, w: fw, h: fh };

      let tw = Math.min(aw, ah * 0.72);
      let th = tw / 0.72;
      if (portrait) {
        tw = aw;
        th = Math.min(ah, tw * 1.35);
      }
      tall = { x: (W - tw) / 2, y: top + (ah - th) / 2, w: tw, h: th };

      insetW = Math.max(92, Math.min(wide.w * (portrait ? 0.3 : 0.2), 230));
      root.style.setProperty('--isc-cap-fs', `${W < 640 ? 12 : W < 1100 ? 13 : 14}px`);

      for (const P of [A, D, E, C]) {
        P.style.width = `${wide.w}px`;
        P.style.height = `${wide.h}px`;
      }
      Bp.style.width = `${tall.w}px`;
      Bp.style.height = `${tall.h}px`;
      Bp.style.transformOrigin = '0 0';

      baseA = iscCover(WALK.w, WALK.h, wide.w, wide.h, 1, 0.5, 0.5);
      baseB = iscCover(FACE.w, FACE.h, tall.w, tall.h, 1, 0.5, 0.5);
      baseD = iscCover(BRIDGE.w, BRIDGE.h, wide.w, wide.h, 1, 0.5, 0.5);
      baseE = iscCover(GATE.w, GATE.h, wide.w, wide.h, 1, 0.5, 0.5);
      baseC = iscCover(STEPS.w, STEPS.h, wide.w, wide.h, 1, 0.5, 0.5);

      for (const [camEl, base] of [
        [aCam, baseA],
        [bCam, baseB],
        [dCam, baseD],
        [eCam, baseE],
        [cCam, baseC],
      ] as [HTMLElement, CoverBox][]) {
        camEl.style.width = `${base.w}px`;
        camEl.style.height = `${base.h}px`;
        camEl.style.transformOrigin = '0 0';
      }

      const moonSize = baseC.w * MOON.s;
      moonWrap.style.width = `${moonSize}px`;
      moonWrap.style.height = `${moonSize}px`;

      const pulseSize = baseC.w * DISC.r * 2.5;
      discPulse.style.width = `${pulseSize}px`;
      discPulse.style.height = `${pulseSize}px`;
      discPulse.style.left = `${(baseC.w * DISC.x).toFixed(2)}px`;
      discPulse.style.top = `${(baseC.h * DISC.y).toFixed(2)}px`;
      discPulse.style.marginLeft = `${(-pulseSize / 2).toFixed(2)}px`;
      discPulse.style.marginTop = `${(-pulseSize / 2).toFixed(2)}px`;

      for (const [el, im] of [
        [hand, handImg],
        [boot, bootImg],
      ] as [HTMLElement, HTMLElement][]) {
        el.style.width = `${insetW}px`;
        el.style.height = `${insetW * 1.035}px`;
        im.style.width = '100%';
        im.style.height = '100%';
        im.style.objectFit = 'cover';
      }

      title.style.fontSize = '100px';
      const tw0 = title.getBoundingClientRect().width || 300;
      title.style.fontSize = `${Math.min((wide.w * (portrait ? 0.78 : 0.48) * 100) / tw0, wide.h * 0.28)}px`;
      const ts = parseFloat(title.style.fontSize);
      title.style.transform = `translate3d(${(wide.w * 0.05).toFixed(2)}px,${(wide.h * 0.06 + ts * 0.08).toFixed(2)}px,0)`;

      outroEl.style.top = `${H * 0.34}px`;
      outroTitle.style.fontSize = `${Math.min(W * (portrait ? 0.095 : 0.058), H * 0.105)}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      glWalk?.resize(wide.w, wide.h, dpr);
      glFace?.resize(tall.w, tall.h, dpr);
      glBridge?.resize(wide.w, wide.h, dpr);
      glGate?.resize(wide.w, wide.h, dpr);
      glSteps?.resize(wide.w, wide.h, dpr);

      placeCaps();
      wakeLoop();
    };

    const camTransform = (
      camEl: HTMLElement,
      meta: StoryImageMeta,
      fw: number,
      fh: number,
      z: number,
      fx: number,
      fy: number,
    ) => {
      const c = iscCover(meta.w, meta.h, fw, fh, z, fx, fy);
      camEl.style.transform = `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0) scale(${z.toFixed(5)})`;
      return c;
    };

    const place = (el: HTMLElement, x: number, y: number, extra = '') => {
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)${extra}`;
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed || W <= 0 || H <= 0) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const diff = Math.abs(target - p);
      if (still || diff < 0.0002) {
        p = target;
      } else {
        p = p + (target - p) * iscDamp(dt, 0.14);
      }

      if (still || portrait) {
        ptrX = 0;
        ptrY = 0;
      } else {
        const kPtr = iscDamp(dt, 0.16);
        ptrX = ptrX + (ptrTargetX - ptrX) * kPtr;
        ptrY = ptrY + (ptrTargetY - ptrY) * kPtr;
      }

      const t = still ? 0 : (now - t0) / 1000;
      const intro = still ? 1 : iscClamp(t / 2.2);

      // Panel A: opens like a page, camera pulls back off the walker
      const open = iscEaseOut(iscSpan(intro, 0.02, 0.4));
      const aOut = iscEaseInOut(iscSpan(p, B.aOut[0], B.aOut[1]));
      A.style.clipPath = open < 1 ? `inset(0 0 ${((1 - open) * 100).toFixed(2)}% 0)` : '';
      place(
        A,
        wide.x,
        wide.y - aOut * (wide.y + wide.h + 40),
        ` scale(${(1 - aOut * 0.06).toFixed(4)}) rotateX(${(aOut * 32).toFixed(2)}deg)`,
      );
      A.style.opacity = String(1 - aOut * 0.18);
      A.style.visibility = aOut >= 1 ? 'hidden' : 'visible';

      if (aOut < 1) {
        const zA =
          iscLerp(1.32, 1.14, iscEaseOut(iscSpan(intro, 0.05, 0.9))) -
          0.06 * iscEaseInOut(iscSpan(p, B.pullBack[0], B.pullBack[1])) +
          0.06 * iscSpan(p, B.pullBack[1], B.aOut[1]);
        const walkScrollT = iscSpan(p, 0, B.aOut[1]);

        if (
          !glWalk?.render({
            cover: iscCoverNorm(WALK.w, WALK.h, wide.w, wide.h, zA, WALK.fx, WALK.fy),
            time: t,
            ptrX,
            ptrY,
            scroll: walkScrollT,
            reveal: iscEaseOut(iscSpan(intro, 0.04, 0.52)),
            lanternX: LANTERN.x,
            lanternY: LANTERN.y,
            footX: WALK_FOOT.x,
            footY: WALK_FOOT.y,
            aspect: wide.w / Math.max(1, wide.h),
          })
        ) {
          camTransform(aCam, WALK, wide.w, wide.h, zA, WALK.fx, WALK.fy);

          const bgX = iscParallaxOffset(-ptrX, baseA.w * 0.01);
          const bgY = iscParallaxOffset(-ptrY, baseA.h * 0.007);
          walkBg.style.transform = `translate3d(${bgX.toFixed(2)}px,${bgY.toFixed(2)}px,0) scale(1.03)`;

          const dustX = iscParallaxOffset(-ptrX, baseA.w * 0.014) + Math.sin(t * 0.25) * 10;
          const dustY = iscParallaxOffset(-ptrY, baseA.h * 0.009) + Math.cos(t * 0.18) * 6;
          dustSvg.style.transform = `translate3d(${dustX.toFixed(2)}px,${dustY.toFixed(2)}px,0)`;

          const fgX = iscParallaxOffset(ptrX, baseA.w * 0.02);
          const fgY =
            iscParallaxOffset(ptrY, baseA.h * 0.011) +
            walkScrollT * baseA.h * 0.018 +
            Math.sin(t * 1.35) * 1.8;
          const fgScale = 1 + 0.05 * walkScrollT;
          const fgRot = Math.sin(t * 0.9) * 0.28;
          walkFg.style.transform = `translate3d(${fgX.toFixed(2)}px,${fgY.toFixed(2)}px,0) scale(${fgScale.toFixed(4)}) rotate(${fgRot.toFixed(3)}deg)`;

          const flicker = still ? 0.72 : 0.68 + 0.18 * Math.sin(t * 3.7) + 0.1 * Math.sin(t * 8.1);
          const lanternScale = still ? 1 : 1 + 0.06 * Math.sin(t * 4.3);
          lanternGlow.style.opacity = flicker.toFixed(3);
          lanternGlow.style.transform = `translate(-50%,-50%) scale(${lanternScale.toFixed(4)})`;
        }
      }

      titleChars.forEach((ch, i) => {
        const k = iscEaseOut(iscSpan(intro, 0.3 + i * 0.05, 0.6 + i * 0.05));
        ch.style.opacity = String(k);
        ch.style.transform = `translate3d(0,${((1 - k) * 0.25).toFixed(3)}em,0)`;
      });

      const handK = iscEaseOut(iscSpan(p, B.handIn[0], B.handIn[1]));
      place(
        hand,
        -Math.min(insetW * 0.22, wide.x - 8) - (1 - handK) * (wide.x + insetW * 1.2),
        wide.h * 0.5,
        ` rotate(${((1 - handK) * -10 - 2).toFixed(2)}deg)`,
      );
      hand.style.visibility = handK > 0 ? 'visible' : 'hidden';

      // Panel B: the face inset grows into the vertical portrait panel via pure GPU scale
      const faceK = iscEaseOut(iscSpan(p, B.faceIn[0], B.faceIn[1]));
      const grow = iscEaseInOut(iscSpan(p, B.faceGrow[0], B.faceGrow[1]));
      const bOut = iscEaseInOut(iscSpan(p, B.bOut[0], B.bOut[1]));
      const iw = insetW * 1.05;
      const scaleB = iscLerp(iw / tall.w, 1, grow);
      const ix =
        wide.x +
        wide.w -
        iw +
        Math.min(iw * 0.22, W - wide.x - wide.w - 8) +
        (1 - faceK) * (W - wide.x - wide.w + iw * 1.2);
      const iy = wide.y + wide.h * 0.36;
      const bx = iscLerp(ix, tall.x, grow);
      const by = iscLerp(iy, tall.y, grow) - bOut * (tall.y + tall.h + 40);

      place(
        Bp,
        bx,
        by,
        ` scale(${(scaleB * (1 - bOut * 0.05)).toFixed(5)}) rotate(${((1 - grow) * 3).toFixed(2)}deg) rotateX(${(bOut * 28).toFixed(2)}deg)`,
      );
      Bp.style.opacity = String(1 - bOut * 0.18);
      Bp.style.visibility = faceK > 0 && bOut < 1 ? 'visible' : 'hidden';

      if (faceK > 0 && bOut < 1) {
        const zB = iscLerp(2.1, 1.08, grow) + 0.06 * iscSpan(p, B.faceGrow[1], B.bOut[0]);
        const fxB = iscLerp(0.62, FACE.fx, grow);
        const fyB = iscLerp(0.3, FACE.fy, grow);
        const bScrollT = iscSpan(p, B.faceGrow[0], B.bOut[0]);

        if (
          !glFace?.render({
            cover: iscCoverNorm(FACE.w, FACE.h, tall.w, tall.h, zB, fxB, fyB),
            time: t,
            ptrX,
            ptrY,
            scroll: bScrollT,
            grow,
            aspect: tall.w / Math.max(1, tall.h),
          })
        ) {
          camTransform(bCam, FACE, tall.w, tall.h, zB, fxB, fyB);

          const fBgX = iscParallaxOffset(-ptrX, baseB.w * 0.009, grow);
          const fBgY = iscParallaxOffset(-ptrY, baseB.h * 0.007, grow);
          faceBg.style.transform = `translate3d(${fBgX.toFixed(2)}px,${fBgY.toFixed(2)}px,0) scale(1.03)`;

          const fFgX = iscClamp(
            iscParallaxOffset(ptrX, baseB.w * 0.012, grow) + bScrollT * baseB.w * 0.006,
            -baseB.w * 0.014,
            baseB.w * 0.014,
          );
          const fFgY = iscClamp(
            iscParallaxOffset(ptrY, baseB.h * 0.008, grow) + bScrollT * baseB.h * 0.006,
            -baseB.h * 0.01,
            baseB.h * 0.01,
          );
          const fFgScale = 1.07 + 0.03 * bScrollT + 0.006 * Math.sin(t * 1.1);
          faceFg.style.transform = `translate3d(${fFgX.toFixed(2)}px,${fFgY.toFixed(2)}px,0) scale(${fFgScale.toFixed(4)})`;

          const spX = iscParallaxOffset(ptrX, baseB.w * 0.022, grow) + Math.sin(t * 0.45) * 4;
          const spY = iscParallaxOffset(ptrY, baseB.h * 0.015, grow) + Math.cos(t * 0.38) * 5;
          sparksSvg.style.transform = `translate3d(${spX.toFixed(2)}px,${spY.toFixed(2)}px,0)`;
        }
      }

      // Panel III (D): The Astral Bridge
      const dIn = iscEaseOut(iscSpan(p, B.dIn[0], B.dIn[1]));
      const dDriftT = iscEaseInOut(iscSpan(p, B.dDrift[0], B.dDrift[1]));
      const dOut = iscEaseInOut(iscSpan(p, B.dOut[0], B.dOut[1]));
      place(
        D,
        wide.x,
        wide.y + (1 - dIn) * (H - wide.y + 40) - dOut * (wide.y + wide.h + 40),
        ` scale(${(1 - dOut * 0.06).toFixed(4)}) rotateX(${((1 - dIn) * -16 + dOut * 28).toFixed(2)}deg)`,
      );
      D.style.opacity = String(1 - dOut * 0.18);
      D.style.visibility = dIn > 0 && dOut < 1 ? 'visible' : 'hidden';

      if (dIn > 0 && dOut < 1) {
        const zD = 1.06 + 0.12 * dDriftT;
        const fxD = iscLerp(BRIDGE.fx, 0.56, dDriftT);
        if (
          !glBridge?.render({
            cover: iscCoverNorm(BRIDGE.w, BRIDGE.h, wide.w, wide.h, zD, fxD, BRIDGE.fy),
            time: t,
            ptrX,
            ptrY,
            scroll: dDriftT,
            reveal: iscEaseOut(iscSpan(dIn, 0.1, 0.95)),
            lanternX: BRIDGE_LANTERN.x,
            lanternY: BRIDGE_LANTERN.y,
            footX: BRIDGE_FOOT.x,
            footY: BRIDGE_FOOT.y,
            aspect: wide.w / Math.max(1, wide.h),
          })
        ) {
          camTransform(dCam, BRIDGE, wide.w, wide.h, zD, fxD, BRIDGE.fy);
        }
      }

      // Panel IV (E): The Twin Pillars Gate
      const eIn = iscEaseOut(iscSpan(p, B.eIn[0], B.eIn[1]));
      const ePushT = iscEaseInOut(iscSpan(p, B.ePush[0], B.ePush[1]));
      const eOut = iscEaseInOut(iscSpan(p, B.eOut[0], B.eOut[1]));
      place(
        E,
        wide.x,
        wide.y + (1 - eIn) * (H - wide.y + 40) - eOut * (wide.y + wide.h + 40),
        ` scale(${(1 - eOut * 0.06).toFixed(4)}) rotateX(${((1 - eIn) * -16 + eOut * 28).toFixed(2)}deg)`,
      );
      E.style.opacity = String(1 - eOut * 0.18);
      E.style.visibility = eIn > 0 && eOut < 1 ? 'visible' : 'hidden';

      if (eIn > 0 && eOut < 1) {
        const zE = 1.06 + 0.22 * ePushT;
        const fxE = iscLerp(GATE.fx, GATE_BEACON.x, ePushT);
        const fyE = iscLerp(GATE.fy, GATE_BEACON.y + 0.06, ePushT);
        if (
          !glGate?.render({
            cover: iscCoverNorm(GATE.w, GATE.h, wide.w, wide.h, zE, fxE, fyE),
            time: t,
            ptrX,
            ptrY,
            scroll: ePushT,
            reveal: iscEaseOut(iscSpan(eIn, 0.1, 0.95)),
            push: ePushT,
            lanternX: GATE_LANTERN.x,
            lanternY: GATE_LANTERN.y,
            beaconX: GATE_BEACON.x,
            beaconY: GATE_BEACON.y,
            footX: GATE_FOOT.x,
            footY: GATE_FOOT.y,
            aspect: wide.w / Math.max(1, wide.h),
          })
        ) {
          camTransform(eCam, GATE, wide.w, wide.h, zE, fxE, fyE);
        }
      }

      // Panel V (C): rises in, moon rises behind the monolith, camera pushes into crimson disc
      const cIn = iscEaseOut(iscSpan(p, B.cIn[0], B.cIn[1]));
      const pushT = iscSpan(p, B.push[0], B.push[1]);
      const push = pushT * pushT;
      const aim = iscEaseInOut(pushT);

      place(C, wide.x, wide.y + (1 - cIn) * (H - wide.y + 40), ` rotateX(${((1 - cIn) * -18).toFixed(2)}deg)`);
      C.style.visibility = cIn > 0 ? 'visible' : 'hidden';

      let cc: CoverBox = { x: 0, y: 0, w: baseC.w, h: baseC.h };
      if (cIn > 0) {
        const zC = 1.06 + 1.6 * push;
        const aimFx = iscLerp(STEPS.fx, DISC.x, aim);
        const aimFy = iscLerp(STEPS.fy, DISC.y, aim);
        cc = iscCover(STEPS.w, STEPS.h, wide.w, wide.h, zC, aimFx, aimFy);

        const ptrWeightC = iscPointerFadeBeforeFlood(p);
        const rise = iscEaseOut(iscSpan(p, B.moonRise[0], B.moonRise[1]));
        const climbT = iscEaseInOut(iscSpan(p, B.cIn[0], B.flood[0]));
        const floodPreviewFade = 1 - iscSpan(p, B.flood[0], B.flood[0] + 0.02);

        if (
          !glSteps?.render({
            cover: iscCoverNorm(STEPS.w, STEPS.h, wide.w, wide.h, zC, aimFx, aimFy),
            time: t,
            ptrX,
            ptrY,
            ptrWeight: ptrWeightC,
            moonRise: rise,
            climb: climbT,
            push: pushT,
            floodFade: floodPreviewFade,
            moonMeta: MOON,
            discMeta: DISC,
            footX: STEPS_FOOT.x,
            footY: STEPS_FOOT.y,
            aspect: wide.w / Math.max(1, wide.h),
          })
        ) {
          camTransform(cCam, STEPS, wide.w, wide.h, zC, aimFx, aimFy);

          const starsX = iscParallaxOffset(-ptrX, baseC.w * 0.014, ptrWeightC) + Math.sin(t * 0.2) * 8;
          const starsY = iscParallaxOffset(-ptrY, baseC.h * 0.009, ptrWeightC) + Math.cos(t * 0.16) * 5;
          starsSvg.style.transform = `translate3d(${starsX.toFixed(2)}px,${starsY.toFixed(2)}px,0)`;

          const moonPxX = iscParallaxOffset(-ptrX, baseC.w * 0.014, ptrWeightC);
          const moonPxY = iscParallaxOffset(-ptrY, baseC.h * 0.009, ptrWeightC);
          const moonRot = (t * 0.35) % 360;
          moonWrap.style.transform = `translate3d(${(baseC.w * MOON.x + moonPxX).toFixed(2)}px,${(
            baseC.h * MOON.y +
            (1 - rise) * baseC.h * 0.62 +
            moonPxY
          ).toFixed(2)}px,0) rotate(${moonRot.toFixed(3)}deg)`;

          const mistX = Math.sin(t * 0.32) * baseC.w * 0.025 + iscParallaxOffset(-ptrX, baseC.w * 0.008, ptrWeightC);
          mistEl.style.transform = `translate3d(${mistX.toFixed(2)}px,0,0)`;

          const walkerX =
            -baseC.w * 0.0035 * climbT + iscParallaxOffset(ptrX, baseC.w * 0.016, ptrWeightC);
          const walkerY =
            -baseC.h * 0.024 * climbT +
            iscParallaxOffset(ptrY, baseC.h * 0.009, ptrWeightC) +
            Math.sin(t * 1.5) * 0.8;
          const walkerScale = iscLerp(1, 0.91, climbT);
          stepsWalker.style.transform = `translate3d(${walkerX.toFixed(2)}px,${walkerY.toFixed(2)}px,0) scale(${walkerScale.toFixed(4)})`;

          const pulseBeat = still ? 0.25 : 0.2 + 0.25 * (0.5 + 0.5 * Math.sin(t * 2.4));
          const pulseScale = still ? 1 : 1 + 0.14 * (0.5 + 0.5 * Math.sin(t * 2.4));
          discPulse.style.opacity = (pulseBeat * floodPreviewFade).toFixed(3);
          discPulse.style.transform = `scale(${pulseScale.toFixed(4)})`;

          vignette.style.opacity = (iscSpan(pushT, 0.2, 1) * 0.55).toFixed(3);
        }
      }

      const bootK = iscEaseOut(iscSpan(p, B.bootIn[0], B.bootIn[1]));
      place(
        boot,
        wide.w -
          insetW +
          Math.min(insetW * 0.22, W - wide.x - wide.w - 8) +
          (1 - bootK) * (W - wide.x - wide.w + insetW * 1.3),
        wide.h * 0.44,
        ` rotate(${((1 - bootK) * 10 + 2).toFixed(2)}deg)`,
      );
      boot.style.visibility = bootK > 0 ? 'visible' : 'hidden';

      // Crimson disc overlay floods the entire viewport via GPU transform: scale()
      const flood = iscEaseInOut(iscSpan(p, B.flood[0], B.flood[1]));
      if (cIn >= 1 && p >= B.flood[0]) {
        const cx = wide.x + cc.x + DISC.x * cc.w;
        const cy = wide.y + cc.y + DISC.y * cc.h;
        const r0 = DISC.r * cc.w;
        const far =
          Math.max(
            Math.hypot(cx, cy),
            Math.hypot(W - cx, cy),
            Math.hypot(cx, H - cy),
            Math.hypot(W - cx, H - cy),
          ) + 4;
        const r = iscLerp(r0, far, flood);
        disc.style.transform = `translate3d(${cx.toFixed(2)}px,${cy.toFixed(2)}px,0) scale(${(r / 500).toFixed(5)})`;
        disc.style.visibility = 'visible';
      } else {
        disc.style.visibility = 'hidden';
      }

      const oi = iscEaseOut(iscSpan(p, B.outro[0], B.outro[1]));
      outroEl.style.opacity = String(oi);
      outroEl.style.transform = `translate3d(0,${((1 - oi) * 24).toFixed(2)}px,0)`;
      outroEl.style.visibility = oi > 0 ? 'visible' : 'hidden';
      outroEl.style.pointerEvents = oi > 0.5 ? 'auto' : 'none';
      root.style.setProperty('--isc-ink-ui', flood >= 0.72 ? 'var(--isc-cream)' : 'var(--isc-ink)');

      // Typewriter captions
      capRefs.forEach((el, i) => {
        const span = typedRefs[i];
        if (!el || !span) return;
        const [a, b] = B.cap[i];
        let tCap = iscSpan(p, a, b);
        if (i === 0) tCap = Math.max(tCap, iscSpan(intro, 0.55, 1));
        if (i === 2 || i === 3) tCap = grow >= 1 ? tCap : 0;
        if (i === 4 || i === 5) tCap = dIn >= 0.65 ? tCap : 0;
        if (i === 6 || i === 7) tCap = eIn >= 0.65 ? tCap : 0;
        if (i === 8 || i === 9) tCap = cIn >= 0.65 ? tCap : 0;

        const text = STORY_CONTENT.captions[i] || '';
        const n = iscTyped(text.length, tCap);
        if (span.dataset.n !== String(n)) {
          span.dataset.n = String(n);
          if (span.firstChild) {
            span.firstChild.nodeValue = text.slice(0, n);
          } else {
            span.appendChild(document.createTextNode(text.slice(0, n)));
          }
        }
        const caret = span.nextElementSibling as HTMLElement | null;
        if (caret) {
          caret.style.display = !still && tCap > 0 && tCap < 1 ? 'inline-block' : 'none';
        }
        el.style.visibility = tCap > 0 ? 'visible' : 'hidden';
      });

      if (hintRef.value) {
        hintRef.value.style.opacity = String(
          0.6 * iscSpan(intro, 0.8, 1) * (1 - iscSpan(p, 0.01, 0.05)),
        );
      }

      // Pause rAF when reduced-motion settles or tab is hidden; otherwise sustain smooth ambient/pointer loop
      const settled = still && intro >= 1 && Math.abs(target - p) < 0.0002;
      if (!settled && !disposed && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const wakeLoop = () => {
      if (disposed || rafId || document.hidden) return;
      last = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const onScroll = () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      target = max > 0 ? iscClamp(scroller.scrollTop / max) : 0;
      wakeLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (still || portrait || e.pointerType !== 'mouse' || W <= 0 || H <= 0) return;
      ptrTargetX = iscClamp((e.clientX / W) * 2 - 1, -1, 1);
      ptrTargetY = iscClamp((e.clientY / H) * 2 - 1, -1, 1);
      wakeLoop();
    };

    const onPointerLeave = () => {
      ptrTargetX = 0;
      ptrTargetY = 0;
      wakeLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        wakeLoop();
      }
    };

    scroller.scrollTop = 0;
    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    scroller.addEventListener('scroll', onScroll, { passive: true });
    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    layout();
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!disposed) layout();
      });
    }
    wakeLoop();

    cleanupEngine = () => {
      disposed = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      glWalk?.dispose();
      glFace?.dispose();
      glBridge?.dispose();
      glGate?.dispose();
      glSteps?.dispose();
      glWalk = null;
      glFace = null;
      glBridge = null;
      glGate = null;
      glSteps = null;
      aFrame.classList.remove('isc-gl-ready');
      bFrame.classList.remove('isc-gl-ready');
      dFrame.classList.remove('isc-gl-ready');
      eFrame.classList.remove('isc-gl-ready');
      cFrame.classList.remove('isc-gl-ready');
      ro.disconnect();
      scroller.removeEventListener('scroll', onScroll);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  };

  watch(
    () => props.isOpen,
    async (val, oldVal) => {
      if (val) {
        ensureComicFonts();
        previousFocus = captureFocusOrigin();
        document.body.style.overflow = 'hidden';
        await nextTick();
        openAnimation();
        initComicEngine();
        closeBtn.value?.focus({ preventScroll: true });
      } else {
        cleanupEngine?.();
        cleanupEngine = null;
        document.body.style.overflow = '';
        if (oldVal) {
          restoreFocusOrigin(previousFocus);
          previousFocus = null;
        }
      }
    },
  );

  onMounted(async () => {
    window.addEventListener('keydown', handleKeyDown);
    if (props.isOpen) {
      ensureComicFonts();
      document.body.style.overflow = 'hidden';
      await nextTick();
      openAnimation();
      initComicEngine();
    }
  });

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown);
    cleanupEngine?.();
    cleanupEngine = null;
    if (activeClipTimeline) {
      activeClipTimeline.kill();
      activeClipTimeline = null;
    }
    document.body.style.overflow = '';
  });
</script>

<style scoped>
  .isc-root {
    background: var(--isc-paper);
    color: var(--isc-ink);
    font-family: var(--isc-type);
  }
  .isc-root *,
  .isc-root *::before,
  .isc-root *::after {
    box-sizing: border-box;
  }
  .isc-scroll {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scrollbar-width: none;
    outline: none;
  }
  .isc-scroll::-webkit-scrollbar {
    display: none;
  }
  .isc-track {
    position: relative;
    width: 100%;
  }
  .isc-stage {
    position: sticky;
    top: 0;
    width: 100%;
    height: 100svh;
    overflow: hidden;
    perspective: 1400px;
  }
  .isc-grain {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.45;
    background-image: radial-gradient(rgba(60, 40, 10, 0.06) 1px, transparent 1px);
    background-size: 3px 3px;
  }
  .isc-nav {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 12px var(--isc-g, 24px) 0;
    z-index: 60;
    pointer-events: none;
  }
  .isc-close {
    pointer-events: auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: 1px solid transparent;
    background: transparent;
    color: var(--isc-ink-ui);
    font-family: var(--font-sans, system-ui, sans-serif);
    font-size: 18px;
    cursor: pointer;
    transition:
      color 0.45s ease,
      background-color 0.25s ease,
      border-color 0.25s ease;
  }
  .isc-close:hover,
  .isc-close:focus-visible {
    background: rgba(128, 128, 128, 0.14);
    border-color: currentColor;
  }
  .isc-close:focus-visible {
    outline: 2px solid var(--isc-ochre);
    outline-offset: 2px;
  }
  .isc-panel {
    position: absolute;
    left: 0;
    top: 0;
    transform-origin: 50% 0%;
    will-change: transform;
    backface-visibility: hidden;
  }
  .isc-frame {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: var(--isc-ink);
    border: 2.5px solid var(--isc-ink);
    box-shadow:
      0 1px 0 rgba(0, 0, 0, 0.04),
      0 18px 40px -24px rgba(40, 25, 5, 0.35);
  }
  .isc-cam {
    position: absolute;
    left: 0;
    top: 0;
    will-change: transform;
    backface-visibility: hidden;
  }
  .isc-gl-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 2;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  .isc-frame.isc-gl-ready .isc-gl-canvas {
    opacity: 1;
  }
  .isc-frame.isc-gl-ready .isc-cam,
  .isc-frame.isc-gl-ready .isc-push-vignette {
    visibility: hidden;
  }
  .isc-layer {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    will-change: transform;
    backface-visibility: hidden;
  }
  .isc-walk-fg {
    transform-origin: 53% 82%;
  }
  .isc-face-fg {
    transform-origin: 50% 60%;
  }
  .isc-steps-walker {
    transform-origin: 41% 92%;
  }
  .isc-lantern-glow {
    position: absolute;
    width: 18%;
    aspect-ratio: 1;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    background: radial-gradient(
      circle,
      rgba(255, 224, 152, 0.72) 0%,
      rgba(181, 137, 71, 0.42) 34%,
      rgba(181, 137, 71, 0) 72%
    );
    mix-blend-mode: screen;
    pointer-events: none;
    will-change: transform, opacity;
  }
  .isc-spark-star,
  .isc-spark-dot {
    transform-box: fill-box;
    transform-origin: center;
    animation: isc-twinkle 3.4s ease-in-out var(--isc-d, 0s) infinite;
  }
  @keyframes isc-twinkle {
    0%,
    100% {
      opacity: 0.35;
      transform: scale(0.82);
    }
    50% {
      opacity: 0.95;
      transform: scale(1.16);
    }
  }
  .isc-moon-wrap {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
    will-change: transform;
    backface-visibility: hidden;
  }
  .isc-moon-halo {
    position: absolute;
    inset: -32%;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(247, 241, 227, 0.22) 0%,
      rgba(181, 137, 71, 0.08) 46%,
      rgba(22, 20, 18, 0) 74%
    );
    pointer-events: none;
  }
  .isc-mist {
    position: absolute;
    left: -8%;
    right: -8%;
    top: 38%;
    height: 30%;
    background: radial-gradient(
      ellipse at 50% 55%,
      rgba(242, 236, 225, 0.22) 0%,
      rgba(242, 236, 225, 0.08) 48%,
      rgba(22, 20, 18, 0) 76%
    );
    opacity: 0.45;
    pointer-events: none;
    will-change: transform;
  }
  .isc-disc-pulse {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(140, 35, 24, 0.55) 0%,
      rgba(140, 35, 24, 0.24) 48%,
      rgba(140, 35, 24, 0) 76%
    );
    mix-blend-mode: screen;
    pointer-events: none;
    will-change: transform, opacity;
  }
  .isc-push-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at 49% 44%,
      rgba(22, 20, 18, 0) 24%,
      rgba(22, 20, 18, 0.65) 68%,
      rgba(12, 10, 9, 0.92) 100%
    );
    opacity: 0;
    pointer-events: none;
    z-index: 3;
    will-change: opacity;
  }
  .isc-img {
    position: absolute;
    left: 0;
    top: 0;
    display: block;
    max-width: none;
    user-select: none;
    -webkit-user-drag: none;
    pointer-events: none;
  }
  .isc-inset {
    position: absolute;
    left: 0;
    top: 0;
    overflow: hidden;
    background: var(--isc-paper);
    border: 2.5px solid var(--isc-ink);
    box-shadow: 6px 6px 0 rgba(11, 10, 9, 0.18);
    z-index: 4;
  }
  .isc-cap {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 6;
    display: grid;
    margin: 0;
    padding: 9px 12px 10px;
    background: var(--isc-cream);
    border: 1.5px solid var(--isc-ink);
    color: var(--isc-ink);
    font-size: var(--isc-cap-fs, 14px);
    line-height: 1.45;
    box-shadow: 3px 3px 0 rgba(11, 10, 9, 0.15);
  }
  .isc-cap > span {
    grid-area: 1 / 1;
  }
  .isc-cap .isc-ghost {
    visibility: hidden;
  }
  .isc-caret {
    display: inline-block;
    width: 0.55em;
    height: 1em;
    margin-left: 1px;
    vertical-align: -0.12em;
    background: var(--isc-ink);
    animation: isc-blink 0.9s steps(1) infinite;
  }
  @keyframes isc-blink {
    50% {
      opacity: 0;
    }
  }
  .isc-title {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 5;
    margin: 0;
    font-family: var(--isc-serif);
    font-style: italic;
    font-weight: 400;
    line-height: 0.9;
    letter-spacing: -0.01em;
    color: var(--isc-cream);
    white-space: nowrap;
  }
  .isc-title-ch {
    display: inline-block;
  }
  .isc-disc {
    position: absolute;
    left: 0;
    top: 0;
    width: 1000px;
    height: 1000px;
    margin: -500px 0 0 -500px;
    border-radius: 50%;
    background: var(--isc-red);
    z-index: 40;
    pointer-events: none;
    transform-origin: 50% 50%;
    will-change: transform;
    backface-visibility: hidden;
  }
  .isc-outro {
    position: absolute;
    left: 0;
    right: 0;
    z-index: 50;
    margin: 0;
    padding: 0 var(--isc-g, 24px);
    text-align: center;
    color: var(--isc-cream);
  }
  .isc-outro-t {
    margin: 0;
    display: block;
    font-family: var(--isc-serif);
    font-style: italic;
    font-weight: 400;
    line-height: 1.04;
    letter-spacing: -0.01em;
  }
  .isc-outro-s {
    margin: 16px 0 0;
    display: block;
    font-family: var(--isc-type);
    font-size: 14px;
    opacity: 0.85;
  }
  .isc-outro-actions {
    margin-top: 28px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }
  .isc-outro-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 20px;
    font-family: var(--isc-type);
    font-size: 13px;
    border-radius: 2px;
    cursor: pointer;
    transition:
      transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
      background-color 0.25s ease,
      border-color 0.25s ease;
  }
  .isc-outro-primary {
    border: 1.5px solid var(--isc-cream);
    background: var(--isc-cream);
    color: var(--isc-ink);
    box-shadow: 3px 3px 0 rgba(11, 10, 9, 0.35);
  }
  .isc-outro-primary:hover,
  .isc-outro-primary:focus-visible {
    transform: translate(-1px, -1px);
  }
  .isc-outro-secondary {
    border: 1.5px solid rgba(247, 241, 227, 0.45);
    background: rgba(247, 241, 227, 0.08);
    color: var(--isc-cream);
  }
  .isc-outro-secondary:hover,
  .isc-outro-secondary:focus-visible {
    background: rgba(247, 241, 227, 0.16);
    border-color: var(--isc-cream);
  }
  .isc-outro-btn:focus-visible {
    outline: 2px solid var(--isc-ochre);
    outline-offset: 3px;
  }
  .isc-hint {
    position: absolute;
    left: 50%;
    bottom: 14px;
    z-index: 30;
    transform: translateX(-50%);
    font-size: 12px;
    letter-spacing: 0.08em;
    color: var(--isc-ink);
    opacity: 0.6;
    pointer-events: none;
  }
  .isc-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    .isc-caret,
    .isc-spark-star,
    .isc-spark-dot {
      animation: none;
    }
    .isc-outro-btn,
    .isc-close {
      transition: none;
    }
  }
</style>
