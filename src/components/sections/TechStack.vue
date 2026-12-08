<template>
  <section
    id="tech-stack"
    @pointermove="handlePointerMove"
    class="shrink-0 w-full md:w-screen min-h-[100svh] md:h-dvh flex flex-col justify-between select-none
           bg-[#faf9f6] text-[#22201e] relative overflow-x-hidden overflow-y-auto
           pt-20 pb-8 px-4 sm:px-6 md:pt-6 md:pb-5 md:pl-20 md:pr-6 lg:pt-8 lg:pb-6 lg:pl-24 lg:pr-10 xl:pt-10 xl:pb-8 xl:pr-12 font-sans"
  >
    <!-- Top Editorial Header Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 shrink-0">
      <div class="overflow-hidden">
        <h2
          ref="chapterTitleRef"
          class="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-[#22201e] uppercase leading-none"
        >
          CHAPTER IV
        </h2>
      </div>

      <!-- Single Minimal Action Link (Matches Works / Activity Button Style) -->
      <div
        ref="controlsBarRef"
        class="flex items-center"
      >
        <button
          v-if="equippedIds.length > 0"
          type="button"
          @click="clearStack"
          class="inline-flex items-center min-h-[44px] md:min-h-0 text-xs md:text-sm font-medium uppercase tracking-wider text-[#22201e]/70 hover:text-[#22201e] border-b border-transparent hover:border-black/60 transition-colors cursor-pointer select-none"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- Main Split Stage: Plinth-first on mobile & tablet, 2-col split on lg+ -->
    <div class="my-auto py-3 md:py-2 lg:py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 md:gap-5 lg:gap-8 xl:gap-10 items-center w-full max-w-[1220px] mx-auto">
      <!-- Left Column: Grouped Editorial Text Index (Borderless, No Cards) -->
      <div ref="poolColRef" class="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-4 min-w-0 w-full">
        <div class="divide-y divide-[#22201e]/10 border-y border-[#22201e]/10">
          <div
            v-for="group in techGroups"
            :key="group.id"
            class="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
          >
            <span class="sm:col-span-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#22201e]/50">
              {{ group.label }}
            </span>

            <div class="sm:col-span-8 flex flex-wrap items-center gap-x-5 gap-y-1.5 sm:gap-y-2">
              <button
                v-for="mod in group.modules"
                :key="mod.id"
                type="button"
                @click="handleToggleEquip(mod, $event)"
                @mouseenter="hoveredModule = mod"
                @mouseleave="hoveredModule = null"
                @focus="hoveredModule = mod"
                @blur="hoveredModule = null"
                :aria-pressed="isEquipped(mod.id)"
                :aria-label="
                  isEquipped(mod.id)
                    ? `Remove ${mod.name} from stack`
                    : `Add ${mod.name} (${mod.role}) to stack`
                "
                class="tech-module-wrapper group inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 py-1 bg-transparent border-0 border-b transition-colors duration-200 cursor-pointer touch-manipulation select-none"
                :class="
                  isEquipped(mod.id)
                    ? 'border-[#22201e] text-[#22201e] font-medium'
                    : 'border-transparent text-[#22201e]/55 hover:text-[#22201e] hover:border-[#22201e]/50 font-normal'
                "
              >
                <svg
                  v-if="TECH_ICON_PATHS[mod.id]"
                  :viewBox="TECH_ICON_PATHS[mod.id].viewBox"
                  fill="currentColor"
                  class="size-3.5 shrink-0 transition-opacity"
                  :class="isEquipped(mod.id) ? 'opacity-90' : 'opacity-60 group-hover:opacity-100'"
                  aria-hidden="true"
                >
                  <path v-for="(d, i) in TECH_ICON_PATHS[mod.id].paths" :key="i" :d="d" />
                </svg>
                <span class="font-sans text-sm sm:text-[15px] tracking-tight leading-none">
                  {{ mod.name }}
                </span>
                <span
                  class="font-mono text-[10px] leading-none transition-opacity"
                  :class="
                    isEquipped(mod.id)
                      ? 'text-[#22201e]/45 group-hover:text-[#22201e]'
                      : 'text-[#22201e]/30 opacity-0 group-hover:opacity-100'
                  "
                  aria-hidden="true"
                >
                  {{ isEquipped(mod.id) ? '×' : '+' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Contextual Inspector Line -->
        <div class="text-xs min-h-[24px] truncate">
          <template v-if="hoveredModule">
            <span class="font-medium text-[#22201e]">{{ hoveredModule.name }}</span>
            <span class="text-[#22201e]/35 mx-1.5">—</span>
            <span class="text-[#22201e]/65">{{ hoveredModule.role }}</span>
            <span class="text-[#22201e]/35 mx-1.5">·</span>
            <span class="font-mono text-[11px] text-[#22201e]/55">
              {{ hoveredModule.projects.join(', ') }}
            </span>
          </template>
          <template v-else>
            <span class="hidden sm:inline text-[#22201e]/50">
              Click any tool to toggle it on the plinth.
            </span>
            <span class="sm:hidden text-[#22201e]/50">
              Tap any tool to toggle it on the plinth above.
            </span>
          </template>
        </div>
      </div>

      <!-- Plinth Column: Editorial Architectural Plinth & Stacked Modules -->
      <div
        ref="plinthColRef"
        class="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center justify-end min-w-0 w-full"
      >
        <div
          ref="plinthContainerRef"
          class="relative rounded-lg shadow-[0_14px_32px_rgba(34,32,30,0.12)]"
          :style="{
            width: `${plinthWidth}px`,
            marginTop: `${towerHeight}px`,
          }"
        >
          <!-- Stacked Equipped Modules -->
          <div
            class="absolute left-0 w-full h-0 z-20"
            :style="{ bottom: `calc(100% - ${gridMetrics.bevelOverlap}px)` }"
          >
            <div
              v-for="item in packed.positioned"
              :key="item.module.id"
              class="absolute"
              :style="{
                bottom: `${item.rowIndex * gridMetrics.rowHeight}px`,
                left: `${item.colIndex * gridMetrics.studWidth}px`,
                zIndex: item.rowIndex * 10,
              }"
            >
              <TechModuleBlock
                :module="item.module"
                :isEquipped="true"
                :metrics="gridMetrics"
                :hiddenStuds="
                  getHiddenModuleStuds(
                    packed.grid,
                    item.rowIndex,
                    item.colIndex,
                    item.module.studs,
                    animatingBlocks
                  )
                "
                :pointerX="pointerX"
                :pointerY="pointerY"
                :isAnimating="!!animatingBlocks[item.module.id]"
                :startRect="animatingBlocks[item.module.id] || null"
                @toggle="handleToggleEquip"
                @hover="hoveredModule = $event"
                @animationComplete="clearAnimating(item.module.id)"
              />
            </div>
          </div>

            <!-- Editorial Plinth Base Block (6 Columns) -->
            <div class="relative z-10 w-full">
              <!-- Top Bevel with 6 Base Pins -->
              <div
                class="relative w-full rounded-t-[4px]"
                :style="{
                  height: `${gridMetrics.topBevelHeight}px`,
                  background: 'linear-gradient(to bottom, #3a3632, #2b2824)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 2px rgba(0,0,0,0.35)',
                }"
              >
                <div class="absolute bottom-full left-0 flex w-full">
                  <template v-for="colIdx in STACK_GRID.COLS" :key="colIdx">
                    <div
                      v-if="hiddenBaseStuds.includes(colIdx - 1)"
                      class="flex-1"
                    ></div>
                    <div
                      v-else
                      class="relative flex flex-1 items-end justify-center"
                      :style="{ transform: `translateY(${gridMetrics.pinOffsetY}px)` }"
                    >
                      <div
                        class="absolute -bottom-[2px] left-1/2 z-0 w-[70%] -translate-x-1/2 rounded-[50%]"
                        :style="{
                          height: `${Math.max(6, Math.round(gridMetrics.pinHeight * 0.67))}px`,
                          background: 'radial-gradient(ellipse, rgba(0,0,0,0.45) 0%, transparent 72%)',
                        }"
                      ></div>
                      <div class="relative z-10 w-[68%] max-w-[38px]">
                        <div
                          class="relative w-full overflow-hidden"
                          :style="{
                            height: `${gridMetrics.pinHeight}px`,
                            borderRadius: '50% / 22%',
                            background: 'linear-gradient(90deg, #1b1815 0%, #3a3632 35%, #524c46 50%, #3a3632 65%, #1b1815 100%)',
                          }"
                        ></div>
                        <div
                          class="absolute left-0 flex w-full items-center justify-center rounded-[50%]"
                          :style="{
                            top: `${-gridMetrics.pinHeight / 2}px`,
                            height: `${gridMetrics.pinHeight}px`,
                            background: 'linear-gradient(135deg, #696159 0%, #443f3a 55%, #2b2824 100%)',
                            borderTop: '1px solid rgba(250, 249, 246, 0.25)',
                            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.22), 0 1px 1px rgba(0,0,0,0.35)',
                          }"
                        ></div>
                      </div>
                    </div>
                  </template>
                </div>
              </div>

              <!-- Plinth Body -->
              <div
                class="relative w-full overflow-hidden border-x border-black/20"
                :class="gridMetrics.isCompact || gridMetrics.isNarrow ? 'px-3.5 py-2.5 sm:px-4 sm:py-3' : 'px-5 py-4'"
                style="background: linear-gradient(180deg, #282523 0%, #22201e 60%, #1a1816 100%);"
              >
                <div class="flex items-center justify-between gap-3">
                  <div class="min-w-0">
                    <span class="block font-sans text-[9px] uppercase tracking-[0.22em] text-[#faf9f6]/45">
                      STACK PROFILE
                    </span>
                    <h3 class="mt-1 truncate font-serif text-lg sm:text-xl text-[#faf9f6] tracking-tight">
                      {{ stackProfile.title }}
                    </h3>
                  </div>
                  <span class="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#faf9f6]/60 tabular-nums">
                    {{ equippedModules.length }}/{{ TECH_MODULES.length }}
                  </span>
                </div>
                <p class="mt-2 font-sans text-[11px] sm:text-[11.5px] leading-relaxed text-[#faf9f6]/65">
                  {{ stackProfile.summary }}
                </p>
              </div>

              <!-- Plinth Bottom Lip -->
              <div
                class="relative w-full rounded-b-[4px]"
                :style="{
                  height: `${gridMetrics.bottomLipHeight + 1}px`,
                  background: '#141210',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.45)',
                }"
              ></div>
            </div>
        </div>
      </div>
    </div>

    <!-- Bottom Editorial Footer Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#22201e]/10 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#22201e]/45 shrink-0">
      <span>STACK ARCHITECTURE</span>
      <span class="hidden sm:inline">Click equipped block to remove</span>
      <span class="sm:hidden">Tap equipped block to remove</span>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue';
  import { useElementSize, useWindowSize } from '@vueuse/core';
  import gsap from 'gsap';
  import {
    TECH_CATEGORIES,
    TECH_MODULES,
    type TechModule,
  } from '@/data/techStack';
  import {
    STACK_GRID,
    computeGridMetrics,
    deriveStackProfile,
    getHiddenBaseStuds,
    getHiddenModuleStuds,
    packStackModules,
  } from '@/utils/techStackGrid';
  import { TECH_ICON_PATHS } from '@/utils/techStackTheme';
  import { prefersReducedMotion } from '@/utils/motion';
  import TechModuleBlock from '@/components/ui/TechModuleBlock.vue';

  const equippedIds = ref<string[]>(['vue', 'typescript', 'tailwind', 'gsap']);
  const animatingBlocks = ref<Record<string, DOMRect>>({});
  const hoveredModule = ref<TechModule | null>(null);

  const techGroups = TECH_CATEGORIES.filter((cat) => cat.id !== 'all').map((cat) => ({
    id: cat.id,
    label: cat.label,
    modules: TECH_MODULES.filter((mod) => mod.category === cat.id),
  }));

  const isEquipped = (id: string) => equippedIds.value.includes(id);

  const pointerX = ref(50);
  const pointerY = ref(50);

  const chapterTitleRef = ref<HTMLElement | null>(null);
  const controlsBarRef = ref<HTMLElement | null>(null);
  const poolColRef = ref<HTMLElement | null>(null);
  const plinthColRef = ref<HTMLElement | null>(null);
  const plinthContainerRef = ref<HTMLElement | null>(null);

  const handlePointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch' || typeof window === 'undefined') return;
    pointerX.value = Math.round((e.clientX / window.innerWidth) * 100);
    pointerY.value = Math.round((e.clientY / window.innerHeight) * 100);
  };

  const equippedModules = computed(() =>
    equippedIds.value
      .map((id) => TECH_MODULES.find((m) => m.id === id))
      .filter((m): m is TechModule => Boolean(m))
  );

  const packed = computed(() => packStackModules(equippedModules.value));

  const hiddenBaseStuds = computed(() =>
    getHiddenBaseStuds(packed.value.grid, animatingBlocks.value)
  );

  const { width, height } = useWindowSize();
  const { width: plinthColWidth } = useElementSize(plinthColRef);

  const gridMetrics = computed(() =>
    computeGridMetrics(
      width.value || 1280,
      height.value || 800,
      packed.value.maxRow,
      plinthColWidth.value || undefined
    )
  );

  const plinthWidth = computed(() => gridMetrics.value.cols * gridMetrics.value.studWidth);

  const towerHeight = computed(() =>
    packed.value.maxRow >= 0
      ? (packed.value.maxRow + 1) * gridMetrics.value.rowHeight + gridMetrics.value.bevelOverlap
      : 0
  );

  const stackProfile = computed(() => deriveStackProfile(equippedModules.value));

  const clearAnimating = (id: string) => {
    if (!animatingBlocks.value[id]) return;
    const next = { ...animatingBlocks.value };
    delete next[id];
    animatingBlocks.value = next;
  };

  const triggerPlinthImpact = () => {
    if (!plinthContainerRef.value || prefersReducedMotion()) return;
    gsap.fromTo(
      plinthContainerRef.value,
      { y: 0 },
      { y: 6, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }
    );
  };

  const handleToggleEquip = (mod: TechModule, event: MouseEvent) => {
    hoveredModule.value = mod;

    if (equippedIds.value.includes(mod.id)) {
      clearAnimating(mod.id);
      equippedIds.value = equippedIds.value.filter((x) => x !== mod.id);
      return;
    }

    if (animatingBlocks.value[mod.id]) return;

    const target = event.currentTarget as HTMLElement | null;
    const wrapper = (target?.closest('.tech-module-wrapper') ?? target) as HTMLElement | null;
    if (wrapper) {
      const startRect = wrapper.getBoundingClientRect();
      animatingBlocks.value = { ...animatingBlocks.value, [mod.id]: startRect };
    }

    equippedIds.value = [...equippedIds.value, mod.id];
    setTimeout(triggerPlinthImpact, 760);
  };

  const clearStack = () => {
    animatingBlocks.value = {};
    equippedIds.value = [];
  };

  const revealSlide = () => {
    if (prefersReducedMotion()) return;

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        gsap.set([chapterTitleRef.value, controlsBarRef.value, poolColRef.value, plinthColRef.value], {
          clearProps: 'transform',
        });
      },
    });
    if (chapterTitleRef.value) {
      tl.to(chapterTitleRef.value, { yPercent: 0, duration: 1.0 }, 0);
    }
    if (controlsBarRef.value) {
      tl.to(controlsBarRef.value, { y: 0, opacity: 1, duration: 0.85 }, 0.1);
    }
    if (poolColRef.value) {
      tl.to(poolColRef.value, { y: 0, opacity: 1, duration: 0.9 }, 0.15);
    }
    if (plinthColRef.value) {
      tl.to(plinthColRef.value, { y: 0, opacity: 1, duration: 0.95 }, 0.22);
    }
  };

  defineExpose({ revealSlide });

  onMounted(() => {
    if (!prefersReducedMotion()) {
      if (chapterTitleRef.value) gsap.set(chapterTitleRef.value, { yPercent: 105 });
      if (controlsBarRef.value) gsap.set(controlsBarRef.value, { y: 12, opacity: 0 });
      if (poolColRef.value) gsap.set(poolColRef.value, { y: 18, opacity: 0 });
      if (plinthColRef.value) gsap.set(plinthColRef.value, { y: 22, opacity: 0 });
    }
  });
</script>
