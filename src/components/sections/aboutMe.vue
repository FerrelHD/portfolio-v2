<template>
  <section
    id="about"
    class="shrink-0 w-full md:w-screen min-h-[100svh] md:h-dvh flex flex-col justify-between select-none
           bg-[#faf9f6] text-[#22201e] relative overflow-x-hidden overflow-y-auto
           pt-20 pb-8 px-6 md:pt-10 md:pb-7 md:pl-24 md:pr-12 font-sans"
  >
    <!-- Top Row: CHAPTER I on Left, QUICK INTRO on Right -->
    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8">
      <!-- Chapter Heading in Instrument Serif -->
      <div class="overflow-hidden">
        <h2
          ref="chapterTitle"
          class="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-[#22201e] uppercase leading-none"
        >
          CHAPTER I
        </h2>
      </div>

      <!-- Quick Intro Block (Top Right) -->
      <div class="max-w-[360px] md:max-w-[560px] lg:max-w-[660px] text-left md:pt-1">
        <span class="block font-sans text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.2em] text-[#22201e]/65 mb-2 font-medium">
          QUICK INTRO
        </span>
        <!-- Mobile Natural Fluid Flow -->
        <p class="font-sans text-[15px] sm:text-lg leading-[145%] text-[#22201e]/90 font-normal text-left block md:hidden">
          <span class="block overflow-hidden">
            <span class="intro-line-mobile block">
              Hi, I'm Ferrel — a software engineer and creative technologist focused on crafting fluid web interfaces, real-time data visualisations, and interactive digital experiences.
            </span>
          </span>
        </p>
        <!-- Desktop Multi-Line Mask Stagger -->
        <p class="font-sans text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[26px] leading-[135%] text-[#22201e]/90 font-normal text-left hidden md:block">
          <span class="block overflow-hidden">
            <span class="intro-line block">
              Hi, I'm Ferrel — a software engineer and creative
            </span>
          </span>
          <span class="block overflow-hidden">
            <span class="intro-line block">
              technologist focused on crafting fluid web interfaces,
            </span>
          </span>
          <span class="block overflow-hidden">
            <span class="intro-line block">
              real-time data visualisations, and interactive digital
            </span>
          </span>
          <span class="block overflow-hidden">
            <span class="intro-line block">
              experiences.
            </span>
          </span>
        </p>
      </div>
    </div>

    <!-- Middle Section: Quote in Center, Portrait Photo Right -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end my-auto py-1">
      <!-- Quote Center — Line Mask Reveal -->
      <div class="md:col-start-4 md:col-span-4 lg:col-start-5 lg:col-span-3 self-center">
        <blockquote class="font-sans text-xs sm:text-sm md:text-[13px] lg:text-sm xl:text-[15px] text-[#22201e]/80 font-medium leading-[1.4] tracking-[0.04em] uppercase">
          <span class="block overflow-hidden">
            <span class="quote-line block">
              "CODE WITH PRECISION,
            </span>
          </span>
          <span class="block overflow-hidden">
            <span class="quote-line block">
              DESIGN FOR PEOPLE."
            </span>
          </span>
        </blockquote>
      </div>

      <!-- Passport-style B&W Portrait Photo on Right — responsive to viewport height -->
      <div class="md:col-start-8 md:col-span-5 lg:col-start-8 lg:col-span-5 flex justify-start md:justify-end">
        <div
          ref="photoEl"
          class="group/photo relative w-40 sm:w-60 md:w-72 lg:w-80 xl:w-[420px] max-h-[38vh] sm:max-h-[48vh] lg:max-h-[52vh] aspect-[3/4] bg-[#22201e]/5 overflow-hidden shadow-md hover:shadow-2xl border border-black/5 hover:border-black/15 transition-all duration-700 ease-out rounded-sm"
        >
          <img
            ref="photoImgEl"
            :src="ferrelPortrait"
            alt="Ferrel Rashad Akeyla — Full-Stack Developer & Creative Engineer Portrait"
            class="size-full object-cover object-top grayscale contrast-[115%] brightness-95 transition-all duration-700 ease-out group-hover/photo:grayscale-0 group-hover/photo:contrast-[105%] group-hover/photo:scale-105"
            loading="lazy"
            decoding="async"
            width="420"
            height="560"
          />
          <!-- Subtle editorial corner crosshairs / viewfinder accent on hover -->
          <div class="pointer-events-none absolute inset-2.5 border border-white/25 opacity-0 transition-opacity duration-500 group-hover/photo:opacity-100"></div>
        </div>
      </div>
    </div>

    <!-- Bottom Row: Beyond Engineering Note (Bottom Left) & Interactive Story Trigger (Bottom Right) -->
    <div class="flex items-end justify-between gap-4 flex-wrap">
      <div class="max-w-[340px] md:max-w-[480px] lg:max-w-[560px]">
        <div class="overflow-hidden">
          <p
            ref="bottomNoteEl"
            class="font-sans text-sm sm:text-base md:text-lg leading-[140%] text-[#22201e]/80 font-normal text-left"
          >
            Beyond engineering: 3D modeling, game environments, and interactive graphics.
          </p>
        </div>
      </div>

      <div class="overflow-hidden">
        <button
          ref="storyTriggerEl"
          type="button"
          @click="emit('openStory')"
          class="group inline-flex items-center gap-3 min-h-[44px] px-4 py-2 rounded-full border border-[#22201e]/20 hover:border-[#22201e] bg-[#22201e]/[0.03] hover:bg-[#22201e] text-[#22201e] hover:text-[#faf9f6] transition-all duration-300 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#22201e]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6]"
        >
          <span class="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65 group-hover:opacity-80">
            COMIC · 3 CH
          </span>
          <span class="font-sans text-xs sm:text-sm font-medium tracking-wide">
            Read My Story
          </span>
          <span
            aria-hidden="true"
            class="font-serif italic text-base leading-none transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { onMounted, ref } from 'vue';
  import gsap from 'gsap';
  import { ferrelPortrait } from '@/assets/images';
  import { prefersReducedMotion } from '@/utils/motion';

  const emit = defineEmits<{
    (e: 'openStory'): void;
  }>();

  const chapterTitle = ref<HTMLElement | null>(null);
  const photoEl = ref<HTMLElement | null>(null);
  const photoImgEl = ref<HTMLElement | null>(null);
  const bottomNoteEl = ref<HTMLElement | null>(null);
  const storyTriggerEl = ref<HTMLElement | null>(null);

  // Method to trigger masked reveal animation when slide enters view
  const revealSlide = () => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (chapterTitle.value) {
      tl.to(chapterTitle.value, { yPercent: 0, duration: 1.1 }, 0);
    }

    // 1. Quick Intro Split-Line Stagger Reveal
    const introLines = document.querySelectorAll('#about .intro-line, #about .intro-line-mobile');
    if (introLines.length) {
      tl.to(
        introLines,
        {
          yPercent: 0,
          duration: 1.0,
          stagger: 0.08,
          ease: 'power3.out',
        },
        0.1,
      );
    }

    // 2. Quote Split-Line Stagger Reveal
    const quoteLines = document.querySelectorAll('#about .quote-line');
    if (quoteLines.length) {
      tl.to(
        quoteLines,
        {
          yPercent: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: 'power3.out',
        },
        0.2,
      );
    }

    if (photoEl.value) {
      tl.fromTo(
        photoEl.value,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
        0.2,
      );
    }
    if (photoImgEl.value) {
      tl.fromTo(
        photoImgEl.value,
        { scale: 1.25, yPercent: -8 },
        { scale: 1.0, yPercent: 0, duration: 1.25, ease: 'power3.out' },
        0.2,
      );
    }
    if (bottomNoteEl.value) {
      tl.to(bottomNoteEl.value, { yPercent: 0, duration: 1.0 }, 0.25);
    }
    if (storyTriggerEl.value) {
      tl.to(storyTriggerEl.value, { yPercent: 0, duration: 1.0 }, 0.3);
    }
  };

  defineExpose({
    revealSlide,
  });

  onMounted(() => {
    if (prefersReducedMotion()) return;
    // Set initial hidden state
    if (chapterTitle.value) gsap.set(chapterTitle.value, { yPercent: 105 });
    if (bottomNoteEl.value) gsap.set(bottomNoteEl.value, { yPercent: 105 });
    if (storyTriggerEl.value) gsap.set(storyTriggerEl.value, { yPercent: 105 });
    if (photoEl.value) gsap.set(photoEl.value, { y: 35, opacity: 0 });
    if (photoImgEl.value) gsap.set(photoImgEl.value, { scale: 1.25, yPercent: -8 });

    const introLines = document.querySelectorAll('#about .intro-line, #about .intro-line-mobile');
    const quoteLines = document.querySelectorAll('#about .quote-line');
    if (introLines.length) gsap.set(introLines, { yPercent: 105 });
    if (quoteLines.length) gsap.set(quoteLines, { yPercent: 105 });
  });
</script>
