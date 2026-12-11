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
        <div ref="trackRef" class="isc-track" style="height: 650%">
          <div ref="stageRef" class="isc-stage">
            <div class="isc-grain" aria-hidden="true" />

            <!-- Panel I: The Walk -->
            <div
              ref="aRef"
              class="isc-panel"
              role="img"
              aria-label="Panel one: a cloaked engineer carrying an ochre lantern walks across a cracked geometric plain under a black sky"
            >
              <div class="isc-frame">
                <div class="isc-cam">
                  <img
                    class="isc-img"
                    src="/story/panel-walk.jpg"
                    alt=""
                    decoding="async"
                  />
                </div>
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
                    class="isc-img"
                    src="/story/panel-face.jpg"
                    alt=""
                    decoding="async"
                  />
                </div>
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

            <!-- Panel III: The Steps & Monolith (Moon rises behind transparent sky) -->
            <div
              ref="cRef"
              class="isc-panel"
              role="img"
              aria-label="Panel three: the traveller climbs stone steps toward a dark monolith with a crimson disc under a rising moon"
              style="visibility: hidden; z-index: 9"
            >
              <div class="isc-frame" style="background: var(--isc-night)">
                <div class="isc-cam">
                  <img
                    class="isc-img"
                    data-isc-moon=""
                    src="/story/moon.png"
                    alt=""
                    decoding="async"
                  />
                  <img
                    class="isc-img"
                    data-isc-steps=""
                    src="/story/panel-steps.png"
                    alt=""
                    decoding="async"
                  />
                </div>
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

            <!-- Top Navigation Chrome -->
            <header class="isc-nav">
              <span class="isc-brand hidden sm:inline-block">
                PROLOGUE // INTERACTIVE STORY
              </span>

              <div class="isc-nav-right">
                <span ref="chRef" class="isc-ch">Ch. I / III</span>
                <button
                  type="button"
                  class="isc-cta"
                  @click="handleGoContact"
                >
                  {{ STORY_CONTENT.ctaLabel }}
                </button>
                <span class="isc-esc hidden md:inline-block">ESC</span>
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
              </div>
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
    iscDamp,
    iscEaseInOut,
    iscEaseOut,
    iscLerp,
    iscSpan,
    iscTyped,
    type CoverBox,
    type StoryImageMeta,
  } from '@/utils/storyComicMath';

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
  const cRef = ref<HTMLElement | null>(null);
  const discRef = ref<HTMLElement | null>(null);
  const outroRef = ref<HTMLElement | null>(null);
  const chRef = ref<HTMLElement | null>(null);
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
    const C = cRef.value;
    const disc = discRef.value;
    const outroEl = outroRef.value;

    if (!root || !scroller || !track || !stage || !A || !Bp || !C || !disc || !outroEl) return;

    const still = prefersReducedMotion();
    const q = (el: Element, sel: string) => el.querySelector(sel) as HTMLElement;

    const aCam = q(A, '.isc-cam');
    const bCam = q(Bp, '.isc-cam');
    const cCam = q(C, '.isc-cam');
    const aImg = q(A, '.isc-img');
    const bImg = q(Bp, '.isc-img');
    const cImg = q(C, '[data-isc-steps]');
    const moon = q(C, '[data-isc-moon]');
    const title = q(A, '.isc-title');
    const titleChars = Array.from(title.querySelectorAll('.isc-title-ch')) as HTMLElement[];
    const hand = q(A, '[data-isc-hand]');
    const boot = q(C, '[data-isc-boot]');
    const handImg = q(hand, 'img');
    const bootImg = q(boot, 'img');
    const outroTitle = q(outroEl, '.isc-outro-t');

    const { WALK, FACE, STEPS, MOON, DISC } = STORY_META;
    const B = ISC_BEATS;

    let W = 0;
    let H = 0;
    let G = 32;
    let portrait = false;
    let wide: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let tall: CoverBox = { x: 0, y: 0, w: 0, h: 0 };
    let insetW = 0;

    let target = 0;
    let p = 0;
    const t0 = performance.now();
    let last = t0;
    let rafId = 0;
    let disposed = false;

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
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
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
      track.style.height = `${H * 6.5}px`;

      const top = 64;
      const bottom = W < 640 ? 44 : 40;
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

      for (const P of [A, C]) {
        P.style.width = `${wide.w}px`;
        P.style.height = `${wide.h}px`;
      }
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
      title.style.transform = `translate3d(${(wide.w * 0.05).toFixed(1)}px,${(wide.h * 0.06 + ts * 0.08).toFixed(1)}px,0)`;

      outroEl.style.top = `${H * 0.34}px`;
      outroTitle.style.fontSize = `${Math.min(W * (portrait ? 0.095 : 0.058), H * 0.105)}px`;
      placeCaps();
      wakeLoop();
    };

    const cam = (
      camEl: HTMLElement,
      img: HTMLElement,
      meta: StoryImageMeta,
      fw: number,
      fh: number,
      z: number,
      fx: number,
      fy: number,
    ) => {
      const c = iscCover(meta.w, meta.h, fw, fh, z, fx, fy);
      camEl.style.width = `${c.w}px`;
      camEl.style.height = `${c.h}px`;
      camEl.style.transform = `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0)`;
      img.style.width = `${c.w}px`;
      img.style.height = `${c.h}px`;
      return c;
    };

    const place = (el: HTMLElement, x: number, y: number, extra = '') => {
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)${extra}`;
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed || W <= 0 || H <= 0) return;

      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const diff = Math.abs(target - p);
      if (still || diff < 0.0002) {
        p = target;
      } else {
        p = p + (target - p) * iscDamp(dt, 0.18);
      }

      const intro = still ? 1 : iscClamp((now - t0) / 1000 / 2.2);

      // Panel A: opens like a page, camera pulls back off the walker
      const open = iscEaseOut(iscSpan(intro, 0.02, 0.4));
      const aOut = iscEaseInOut(iscSpan(p, B.aOut[0], B.aOut[1]));
      A.style.clipPath = open < 1 ? `inset(0 0 ${((1 - open) * 100).toFixed(2)}% 0)` : '';
      place(A, wide.x, wide.y - aOut * (wide.y + wide.h + 40), ` rotateX(${(aOut * 32).toFixed(2)}deg)`);
      A.style.visibility = aOut >= 1 ? 'hidden' : 'visible';

      const zA =
        iscLerp(1.3, 1.12, iscEaseOut(iscSpan(intro, 0.05, 0.9))) -
        0.12 * iscEaseInOut(iscSpan(p, B.pullBack[0], B.pullBack[1])) +
        0.06 * iscSpan(p, B.pullBack[1], B.aOut[1]);
      cam(aCam, aImg, WALK, wide.w, wide.h, zA, WALK.fx, WALK.fy);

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

      // Panel B: the face inset grows into the vertical portrait panel
      const faceK = iscEaseOut(iscSpan(p, B.faceIn[0], B.faceIn[1]));
      const grow = iscEaseInOut(iscSpan(p, B.faceGrow[0], B.faceGrow[1]));
      const bOut = iscEaseInOut(iscSpan(p, B.bOut[0], B.bOut[1]));
      const iw = insetW * 1.05;
      const ih = iw * 1.25;
      const ix =
        wide.x +
        wide.w -
        iw +
        Math.min(iw * 0.22, W - wide.x - wide.w - 8) +
        (1 - faceK) * (W - wide.x - wide.w + iw * 1.2);
      const iy = wide.y + wide.h * 0.36;
      const bx = iscLerp(ix, tall.x, grow);
      const by = iscLerp(iy, tall.y, grow) - bOut * (tall.y + tall.h + 40);
      const bw = iscLerp(iw, tall.w, grow);
      const bh = iscLerp(ih, tall.h, grow);

      Bp.style.width = `${bw}px`;
      Bp.style.height = `${bh}px`;
      place(
        Bp,
        bx,
        by,
        ` rotate(${((1 - grow) * 3).toFixed(2)}deg) rotateX(${(bOut * 28).toFixed(2)}deg)`,
      );
      Bp.style.visibility = faceK > 0 && bOut < 1 ? 'visible' : 'hidden';

      const zB = iscLerp(2.1, 1.0, grow) + 0.05 * iscSpan(p, B.faceGrow[1], B.bOut[0]);
      cam(bCam, bImg, FACE, bw, bh, zB, iscLerp(0.62, FACE.fx, grow), iscLerp(0.3, FACE.fy, grow));

      // Panel C: rises in, moon rises behind the monolith, camera pushes into crimson disc
      const cIn = iscEaseOut(iscSpan(p, B.cIn[0], B.cIn[1]));
      const pushT = iscSpan(p, B.push[0], B.push[1]);
      const push = pushT * pushT;
      const aim = iscEaseInOut(pushT);

      place(C, wide.x, wide.y + (1 - cIn) * (H - wide.y + 40), ` rotateX(${((1 - cIn) * -18).toFixed(2)}deg)`);
      C.style.visibility = cIn > 0 ? 'visible' : 'hidden';

      const zC = 1.0 + 1.6 * push;
      const cc = cam(
        cCam,
        cImg,
        STEPS,
        wide.w,
        wide.h,
        zC,
        iscLerp(STEPS.fx, DISC.x, aim),
        iscLerp(STEPS.fy, DISC.y, aim),
      );

      // Mobile GPU guard: skip dynamic blur on portrait phones or reduced-motion
      const blur = !portrait && !still ? iscSpan(pushT, 0.25, 1) * 7 : 0;
      cImg.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
      moon.style.filter = cImg.style.filter;

      const rise = iscEaseOut(iscSpan(p, B.moonRise[0], B.moonRise[1]));
      moon.style.width = `${cc.w * MOON.s}px`;
      moon.style.height = `${cc.w * MOON.s}px`;
      place(moon, cc.w * MOON.x, cc.h * MOON.y + (1 - rise) * cc.h * 0.62);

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

      // Crimson disc overlay floods the entire viewport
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
        disc.style.width = `${r * 2}px`;
        disc.style.height = `${r * 2}px`;
        place(disc, cx - r, cy - r);
        disc.style.visibility = 'visible';
      } else {
        disc.style.visibility = 'hidden';
      }

      const oi = iscEaseOut(iscSpan(p, B.outro[0], B.outro[1]));
      outroEl.style.opacity = String(oi);
      outroEl.style.transform = `translate3d(0,${((1 - oi) * 24).toFixed(1)}px,0)`;
      outroEl.style.visibility = oi > 0 ? 'visible' : 'hidden';
      outroEl.style.pointerEvents = oi > 0.5 ? 'auto' : 'none';
      root.style.setProperty('--isc-ink-ui', flood >= 0.72 ? 'var(--isc-cream)' : 'var(--isc-ink)');

      // Typewriter captions
      capRefs.forEach((el, i) => {
        const span = typedRefs[i];
        if (!el || !span) return;
        const [a, b] = B.cap[i];
        let t = iscSpan(p, a, b);
        if (i === 0) t = Math.max(t, iscSpan(intro, 0.55, 1));
        if (i === 2 || i === 3) t = grow >= 1 ? t : 0;

        const text = STORY_CONTENT.captions[i] || '';
        const n = iscTyped(text.length, t);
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
          caret.style.display = !still && t > 0 && t < 1 ? 'inline-block' : 'none';
        }
        el.style.visibility = t > 0 ? 'visible' : 'hidden';
      });

      if (chRef.value) {
        const ch = p < B.aOut[1] ? 'I' : p < B.cIn[0] ? 'II' : 'III';
        if (chRef.value.dataset.ch !== ch) {
          chRef.value.dataset.ch = ch;
          chRef.value.textContent = `Ch. ${ch} / III`;
        }
      }

      if (hintRef.value) {
        hintRef.value.style.opacity = String(
          0.6 * iscSpan(intro, 0.8, 1) * (1 - iscSpan(p, 0.01, 0.05)),
        );
      }

      // Pause rAF loop once intro has completed and scroll damping has settled
      const settled = intro >= 1 && Math.abs(target - p) < 0.0002;
      if (!settled && !disposed) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const wakeLoop = () => {
      if (disposed || rafId) return;
      last = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const onScroll = () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      target = max > 0 ? iscClamp(scroller.scrollTop / max) : 0;
      wakeLoop();
    };

    scroller.scrollTop = 0;
    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    scroller.addEventListener('scroll', onScroll, { passive: true });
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
      ro.disconnect();
      scroller.removeEventListener('scroll', onScroll);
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
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0 var(--isc-g, 24px);
    z-index: 60;
    pointer-events: none;
  }
  .isc-nav-right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 14px;
    pointer-events: auto;
  }
  .isc-brand {
    font-family: var(--font-sans, system-ui, sans-serif);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--isc-ink-ui);
    opacity: 0.65;
    transition: color 0.45s ease;
  }
  .isc-ch {
    font-size: 12px;
    letter-spacing: 0.08em;
    color: var(--isc-ink-ui);
    opacity: 0.78;
    transition: color 0.45s ease;
    white-space: nowrap;
  }
  .isc-esc {
    font-family: var(--font-sans, system-ui, sans-serif);
    font-size: 10px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--isc-ink-ui);
    opacity: 0.55;
    transition: color 0.45s ease;
  }
  .isc-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 16px;
    border: 1.5px solid var(--isc-ink-ui);
    background: var(--isc-ink);
    color: var(--isc-cream);
    font-family: var(--isc-type);
    font-size: 13px;
    border-radius: 2px;
    box-shadow: 3px 3px 0 rgba(11, 10, 9, 0.25);
    cursor: pointer;
    white-space: nowrap;
    transition:
      transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
      box-shadow 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
      border-color 0.45s ease;
  }
  .isc-cta:hover,
  .isc-cta:focus-visible {
    transform: translate(-1px, -1px);
    box-shadow: 5px 5px 0 rgba(11, 10, 9, 0.32);
  }
  .isc-cta:focus-visible {
    outline: 2px solid var(--isc-ochre);
    outline-offset: 3px;
  }
  .isc-close {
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
    border-radius: 50%;
    background: var(--isc-red);
    z-index: 40;
    pointer-events: none;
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
    .isc-caret {
      animation: none;
    }
    .isc-cta,
    .isc-outro-btn,
    .isc-close {
      transition: none;
    }
  }
</style>
