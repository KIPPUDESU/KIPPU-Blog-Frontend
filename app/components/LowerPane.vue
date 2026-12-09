<template>
  <!-- 下层容器 -->
  <div class="
    relative bottom-0 my-4 flex w-full min-w-0 items-center justify-center px-[clamp(0.75rem,3vw,2.5rem)] max-sm:px-4
    lg:overflow-x-clip desktop-hover:h-116 desktop-hover:px-10 desktop-hover:perspective-1000
    desktop-hover:2xl:h-140">
    <!-- 技术栈纸面 -->
    <div 
      class="flex w-full min-w-0 rounded-2xl shadow-lg sm:shadow-black/20 flat:rounded-none flat:shadow-none desktop-hover:h-9/10
             max-sm:overflow-clip max-sm:rounded-t-2xl max-sm:rounded-b-lg max-sm:border
             max-sm:border-[color-mix(in_srgb,var(--color-rule)_75%,var(--color-action-ink))] max-sm:shadow-(--panel-shadow)
             max-sm:flat:rounded-none max-sm:flat:border-rule max-sm:flat:shadow-none
             max-sm:motion-safe:transition-[border-color,border-radius,box-shadow] max-sm:duration-600"
    >
      <!-- 手机上条带压住立绘下沿，技术牌从下方接连经过 -->
      <div class="
        grid h-full w-full grid-cols-2 justify-between overflow-hidden bg-white sm:rounded-[inherit]
        max-sm:isolate max-sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] max-sm:[--inset:clamp(.875rem,4.4vw,1.35rem)]
        max-sm:bg-[radial-gradient(ellipse_at_right_top,var(--color-action-wash),white_72%)]
        desktop-hover:flex desktop-hover:overflow-visible desktop-hover:rounded-none desktop-hover:bg-transparent
        desktop-hover:[clip-path:inset(0_0_0_-2rem)]">
        <!-- 左侧卡片 -->
        <div class="
          group contents rounded-l-2xl bg-white shadow-[4px_0_10px_rgba(0,0,0,0.2)]
          flat:rounded-l-none flat:shadow-[4px_0_10px_transparent] transition-all duration-600 ease-in-out
          desktop-hover:relative desktop-hover:flex desktop-hover:h-full desktop-hover:w-70">
          <!-- 介绍句 -->
          <div class="
            col-span-full row-start-3 w-full max-sm:contents min-[36rem]:col-span-1
            desktop-hover:absolute desktop-hover:bottom-0 desktop-hover:left-0 desktop-hover:h-1/4
            desktop-hover:px-2 desktop-hover:py-5">
            <!-- 标签 -->
            <div 
            class="
              flex w-full flex-wrap items-center gap-1 bg-muted-ink px-4 py-[0.35rem]
              transition-all duration-600 ease-in-out group-hover:bg-action-ink
              max-sm:z-1 max-sm:col-span-full max-sm:row-start-3 max-sm:gap-x-[clamp(.375rem,2.5vw,.875rem)] max-sm:ps-(--inset) max-sm:pe-1 max-sm:py-0
              max-sm:min-h-8 max-sm:text-white
              sm:max-md:py-0 sm:max-md:ps-2 sm:max-md:pe-1
              desktop-hover:absolute desktop-hover:-top-4 desktop-hover:left-0
              desktop-hover:h-8 desktop-hover:flex-nowrap desktop-hover:px-2 desktop-hover:py-0">
              <span class="inline-flex items-center gap-1">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class="size-4 text-white max-sm:size-3.5">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm3.3 14.71L11 12.41V7h2v4.59l3.71 3.71l-1.42 1.41z"/>
                </svg>
                <span class="text-[14px] font-medium text-white max-sm:text-[clamp(.71875rem,3.3vw,.875rem)]">Dev-All the time</span>
              </span>
              <span class="inline-flex items-center gap-1">
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" class="size-4 text-white max-sm:size-3.5">
                  <path d="M7.541 3.948a3.25 3.25 0 0 0-4.595-.012a3.25 3.25 0 0 0 .012 4.595l4.707 4.708a.5.5 0 0 0 .707 0l4.683-4.68a3.25 3.25 0 0 0-.012-4.594a3.252 3.252 0 0 0-4.601-.012l-.447.448l-.454-.453z"/>
                </svg>
                <span class="text-[14px] font-medium text-white max-sm:text-[clamp(.71875rem,3.3vw,.875rem)]">Interest-based</span>
              </span>
              <button type="button" aria-controls="stack-track" :aria-label="stackPaused ? '继续滚动技术牌' : '暂停滚动技术牌'"
                      class="ms-auto grid min-h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-sm text-white/90
                             hover:text-white focus-visible:outline-2 focus-visible:outline-white motion-reduce:hidden desktop-hover:hidden"
                      @click="stackPaused = !stackPaused">
                <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor" class="size-3.5">
                  <path v-if="stackPaused" d="M4 2.5v11l9-5.5z"/>
                  <path v-else d="M3.5 2.5H7v11H3.5zm5.5 0h3.5v11H9z"/>
                </svg>
              </button>
            </div>
            <!-- 介绍句 -->
            <p class="px-4 py-2 text-[1rem] font-medium text-muted-ink desktop-hover:p-0 desktop-hover:text-[18px]
                      max-sm:col-span-full max-sm:row-start-4 max-sm:px-(--inset) max-sm:py-2.5
                      max-sm:text-[clamp(.8125rem,3.4vw,.9375rem)] max-sm:leading-snug">
              <span class="inline-block">Tech stack ignites innovation</span> <br class="max-sm:hidden"><span class="inline-block">at the slightest whisper</span>
            </p>
          </div>
          <!-- 悬浮透明层 -->
          <div class="
            contents transition-all duration-600 ease-in-out
            desktop-hover:absolute desktop-hover:block desktop-hover:h-full desktop-hover:w-full desktop-hover:hover:w-380">
              <!-- 主题句 -->
              <div role="heading" aria-level="2" aria-label="Technology Stack"
              class="
                col-start-1 row-start-1 flex w-full flex-col self-end pt-4 pl-4
                text-[clamp(1.5rem,4.8vw,2.5rem)] leading-[1.15] font-bold text-ink
                transition-all duration-600 ease-in-out group-hover:text-action-ink
                max-sm:z-1 max-sm:ps-(--inset) max-sm:pt-(--inset) max-sm:text-[clamp(1.6rem,7.4vw,2.375rem)]
                max-sm:leading-none max-sm:tracking-[-.045em] max-sm:group-hover:text-ink
                desktop-hover:h-1/3 desktop-hover:px-2 desktop-hover:pt-1 desktop-hover:text-[40px] desktop-hover:leading-normal
              ">
                <!-- 上面那行字 -->
                <span>Technology</span>
                <!-- 下面一行字加上箭头 -->
                <div class="flex flex-row items-center gap-2">
                  <span>Stack</span>
                  <!-- 箭头 -->
                  <div 
                  aria-hidden="true" class="relative size-8 overflow-hidden desktop-hover:size-12">
                    <div 
                    class="
                    transition-all duration-600 ease-in-out
                    absolute -left-full flex h-full w-16 text-ink desktop-hover:w-24
                    group-hover:left-0 group-hover:text-action-ink
                    ">
                    <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    xmlns:xlink="http://www.w3.org/1999/xlink" 
                    viewBox="0 0 24 24"
                    class="size-8 desktop-hover:size-12">
                      <path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42c.39.39 1.02.39 1.41 0l6.59-6.59a.996.996 0 0 0 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41L16.17 11H5c-.55 0-1 .45-1 1s.45 1 1 1z" fill="currentColor">
                      </path>
                    </svg>
                    <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    xmlns:xlink="http://www.w3.org/1999/xlink" 
                    viewBox="0 0 24 24"
                    class="size-8 desktop-hover:size-12">
                      <path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42c.39.39 1.02.39 1.41 0l6.59-6.59a.996.996 0 0 0 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41L16.17 11H5c-.55 0-1 .45-1 1s.45 1 1 1z" fill="currentColor">
                      </path>
                    </svg>
                    </div>
                  </div>
                </div>
              </div>

                <!-- 隐藏字 -->
                <div class="
                  col-start-1 row-start-2 z-0 px-4 pt-[0.6rem] pb-4 text-[0.875rem] font-bold text-muted-ink
                  max-sm:self-start max-sm:ps-(--inset) max-sm:pe-1 max-sm:leading-snug
                  transition-all duration-600 ease-in-out desktop-hover:absolute desktop-hover:top-5/12
                  desktop-hover:left-2 desktop-hover:p-0 desktop-hover:text-[20px] desktop-hover:text-inherit
                  desktop-hover:group-hover:top-4/12 desktop-hover:group-hover:text-[32px]">
                  <p>You’ve finally <br>
                    noticed me</p>
                </div>
              <!-- 技术卡片轨道 -->
              <div id="stack-track" tabindex="0" role="region" aria-label="Technology Stack" class="
                group/track stack-track paper-focus scrollbar-hide @container col-span-full row-start-4 z-40 min-w-0
                overflow-clip bg-[#eff6ff] focus-visible:-outline-offset-2 [--overlap:clamp(.625rem,2vw,.875rem)]
                max-sm:row-start-5 max-sm:border-t max-sm:border-sky/55 max-sm:bg-action-wash
                max-sm:flat:border-rule max-sm:flat:bg-paper
                transition-all duration-600 ease-in-out
                desktop-hover:absolute desktop-hover:top-3/10 desktop-hover:left-0 desktop-hover:h-1/2 desktop-hover:w-90
                desktop-hover:[container-type:normal] desktop-hover:overflow-visible desktop-hover:bg-transparent
                desktop-hover:group-hover:top-0 desktop-hover:group-hover:left-70 desktop-hover:group-hover:h-full
                desktop-hover:group-hover:w-288 desktop-hover:group-hover:overflow-hidden
                desktop-hover:focus-visible:top-0 desktop-hover:focus-visible:left-70 desktop-hover:focus-visible:z-50
                desktop-hover:focus-visible:h-full desktop-hover:focus-visible:w-[min(72rem,calc(100vw-22.5rem))]
                desktop-hover:focus-visible:overflow-x-auto desktop-hover:focus-visible:overscroll-x-contain
                desktop-hover:focus-visible:bg-[#eff6ff]">
                <!-- 动画容器 -->
                <div 
                :style="{ '--desktop-width': ShellWidth, '--stack-play-state': stackPaused ? 'paused' : 'running' }"
                class="
                  animate-marquee flex h-full w-max items-center transition-all duration-600 ease-in-out
                  [--stack-offset:calc(-1*var(--overlap)-1rem)] compact-layout:motion-reduce:w-full
                  desktop-hover:[--stack-offset:0px] desktop-hover:[--marquee-width:var(--desktop-width)] desktop-hover:w-auto desktop-hover:backface-hidden
                  desktop-hover:group-hover:w-max desktop-hover:group-focus-visible/track:w-max">
                  <!-- 第二组卡片接住第一组，循环滚动时首尾相接。 -->
                  <div
                    v-for="copy in 2"
                    :key="copy"
                    :aria-hidden="copy === 2 ? true : undefined"
                    class="
                      flex w-max shrink-0 sm:py-3.5
                      compact-layout:motion-reduce:grid compact-layout:motion-reduce:w-full
                      compact-layout:motion-reduce:grid-cols-[repeat(auto-fit,minmax(4.5rem,1fr))]
                      compact-layout:motion-reduce:justify-items-center compact-layout:motion-reduce:gap-2 compact-layout:motion-reduce:px-3
                      sm:compact-layout:motion-reduce:py-3
                      compact-layout:motion-reduce:aria-hidden:hidden
                      transition-all duration-600 ease-in-out
                      desktop-hover:block desktop-hover:w-(--marquee-width) desktop-hover:p-0 desktop-hover:aria-hidden:block
                      desktop-hover:group-hover:relative desktop-hover:group-hover:h-full
                      desktop-hover:group-focus-visible/track:flex desktop-hover:group-focus-visible/track:h-full
                      desktop-hover:group-focus-visible/track:w-auto desktop-hover:group-focus-visible/track:items-center
                      desktop-hover:group-focus-visible/track:gap-4 desktop-hover:group-focus-visible/track:px-4
                      desktop-hover:group-focus-visible/track:aria-hidden:hidden">
                    <div
                      v-for="card in cards"
                      :key="card.src"
                      class="
                        z-50 -me-(--overlap) flex aspect-[4/5] w-[max(11cqi,clamp(4.5rem,13vw,7rem))] shrink-0 items-center justify-center
                        rounded-lg bg-white shadow-[0_2px_6px_rgb(0_0_0/0.1)] transition-all duration-600 ease-in-out
                        transform-none group-hover:bg-white/80 group-hover:rotate-0
                        max-sm:motion-reduce:transition-none
                        compact-layout:motion-reduce:me-0 compact-layout:motion-reduce:w-full compact-layout:motion-reduce:max-w-24
                        compact-layout:rotate-0
                        desktop-hover:absolute desktop-hover:top-1 desktop-hover:me-0 desktop-hover:h-32 desktop-hover:w-24 desktop-hover:aspect-auto
                        desktop-hover:transform-gpu desktop-hover:backface-hidden desktop-hover:shadow-lg
                        desktop-hover:group-hover:top-4/20 desktop-hover:group-hover:h-14/24 desktop-hover:group-hover:w-38
                        desktop-hover:group-hover:rotate-x-0 desktop-hover:group-hover:rotate-y-0
                        desktop-hover:group-focus-visible/track:static desktop-hover:group-focus-visible/track:w-38
                        desktop-hover:group-focus-visible/track:h-3/5 desktop-hover:group-focus-visible/track:transform-none
                        desktop-hover:group-focus-visible/track:rotate-0"
                      :class="[card.shadowClass, card.initClass, card.leftClass, card.hoverClass]">
                      <img :src="card.src" :alt="card.name" />
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>
        <!-- 插图 -->
        <div 
          class="
            relative col-start-2 row-span-2 row-start-1 flex min-h-32 flex-1 justify-center overflow-hidden bg-action-wash
            max-sm:row-[1/3] max-sm:-ms-4 max-sm:min-h-[clamp(9.5rem,37vw,11.5rem)] max-sm:bg-transparent
            max-sm:mask-[linear-gradient(to_right,transparent,black_5%)]
            transition-all duration-600 ease-in-out sm:row-[1/4]
            desktop-hover:h-full desktop-hover:min-h-0 desktop-hover:rounded-2xl desktop-hover:flat:rounded-none"
        >
            <!-- 近景给眼睛和发顶留位置，条带在肩膀下收边 -->
            <picture class="contents">
              <source media="(width < 64rem), (hover: none)" srcset="/img/egubule-mobile.webp" width="1000" height="651">
              <img class="absolute inset-0 z-0 size-full object-contain compact-layout:object-cover compact-layout:object-[55%_35%]
                          compact-layout:lg:mx-auto compact-layout:lg:w-auto compact-layout:lg:object-contain
                          compact-layout:lg:mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]
                          desktop-hover:inset-auto desktop-hover:-top-30 desktop-hover:h-auto desktop-hover:w-10/12 desktop-hover:2xl:w-6/12"
                   src="/img/egubule.png" width="1594" height="1773" alt="" loading="lazy">
            </picture>
            <!-- 桌面展开时技术牌从人物后面经过 -->
            <picture class="contents">
              <source media="(width < 64rem), (hover: none)" srcset="/img/egubule-mobile.webp" width="1000" height="651">
              <img class="absolute inset-0 z-40 size-full object-contain compact-layout:hidden
                          desktop-hover:inset-auto desktop-hover:-top-30 desktop-hover:h-auto desktop-hover:w-10/12 desktop-hover:2xl:w-6/12"
                   src="/img/egubuleindex.png" width="1594" height="1773" alt="" loading="lazy">
            </picture>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const stackPaused = ref(false)

// 卡片数据
const cards = ref([
  {
    name: 'HTML',
    src: '/img/html.png',
    shadowClass: 'desktop-hover:shadow-black/20 desktop-hover:group-hover:shadow-black/0',
    initClass: '-rotate-y-8 rotate-x-8 -rotate-6',
    leftClass: 'left-[-0.5rem]',
    hoverClass: 'group-hover:left-[0.25rem]',
  },
  {
    name: 'CSS',
    src: '/img/CSS3.png',
    shadowClass: 'desktop-hover:shadow-black/20 desktop-hover:group-hover:shadow-black/0',
    initClass: '-rotate-y-4 -rotate-x-4 rotate-4',
    leftClass: 'left-[2rem]',
    hoverClass: 'group-hover:left-[8rem]',
  },
  {
    name: 'JavaScript',
    src: '/img/JavaScript.png',
    shadowClass: 'desktop-hover:shadow-black/20 desktop-hover:group-hover:shadow-black/0',
    initClass: '-rotate-y-20 -rotate-x-8 -rotate-4',
    leftClass: 'left-[4.5rem]',
    hoverClass: 'group-hover:left-[15.75rem]',
  },
  {
    name: 'TypeScript',
    src: '/img/typescript.png',
    shadowClass: 'desktop-hover:shadow-black/20 desktop-hover:group-hover:shadow-black/0',
    initClass: 'rotate-y-8 rotate-x-4 rotate-4',
    leftClass: 'left-[7rem]',
    hoverClass: 'group-hover:left-[23.5rem]',
  },
  {
    name: 'Vue',
    src: '/img/Vue.png',
    shadowClass: 'desktop-hover:shadow-black/20 desktop-hover:group-hover:shadow-black/0',
    initClass: '-rotate-y-8 rotate-x-8 -rotate-2',
    leftClass: 'left-[9.5rem]',
    hoverClass: 'group-hover:left-[31.25rem]',
  },
  {
    name: 'Nuxt',
    src: '/img/Nuxt.png',
    shadowClass: 'desktop-hover:shadow-black/20 desktop-hover:group-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[39rem]',
  },
  {
    name: 'Tailwind CSS',
    src: '/img/tailwindcss_.png',
    shadowClass: 'desktop-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[46.75rem]',
  },
  {
    name: 'Naive UI',
    src: '/img/naiveui.png',
    shadowClass: 'desktop-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[54.5rem]',
  },
  {
    name: 'pnpm',
    src: '/img/pnpm.png',
    shadowClass: 'desktop-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[62.25rem]',
  },
  {
    name: 'Node.js',
    src: '/img/Node.js.png',
    shadowClass: 'desktop-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[70rem]',
  },
  {
    name: 'SQLite',
    src: '/img/sqlite.png',
    shadowClass: 'desktop-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[77.75rem]',
  },
  {
    name: 'Git',
    src: '/img/git.png',
    shadowClass: 'desktop-hover:shadow-black/0',
    initClass: 'rotate-y-4 -rotate-x-18 rotate-6',
    leftClass: 'left-[12rem]',
    hoverClass: 'group-hover:left-[85.5rem]',
  },
])

const cardW = 38
const cardKasane = 7
const margin = 1

// 从类名字符串中提取出卡片在 hover 状态下的 left 偏移值
function hoverClassLeft(left: string) {
  const hoverLeft = left.match(/group-hover:left-\[(.+)rem\]/)
  // 确保 hoverLeft 和 hoverLeft[1] 都存在
  if (hoverLeft && hoverLeft[1]) {
    return parseFloat(hoverLeft[1])
  }
  return 0
}

// 计算套壳的 w
const ShellWidth = computed(() => {
  const lastCard = cards.value[cards.value.length - 1]
  if (!lastCard) {
    // 如果数组是空的，lastCard 就是 undefined
    return '0rem'
   }
  const lastLeft = hoverClassLeft(lastCard.hoverClass)
  return `${(lastLeft * 4 + cardW - ( cardKasane + margin )) / 4}rem`
}
)
</script>

<style scoped>
@keyframes marquee {
  from { transform: translateX(var(--stack-offset)); }
  to { transform: translateX(calc(var(--stack-offset) - var(--marquee-width, 50%))); }
}

/* 两组牌各占一半，Git 和下一张 HTML 也压住同样宽的牌边 */
@media (prefers-reduced-motion: no-preference) and ((width < 64rem) or (hover: none)) {
  .animate-marquee { animation: marquee 22s linear infinite var(--stack-play-state); }
  .stack-track:focus-visible .animate-marquee { animation-play-state: paused; }
}

@media (min-width: 64rem) and (hover: hover) {
  .group:hover .animate-marquee {
    animation: marquee 6s linear 600ms infinite;
  }

  /* 键盘聚焦后停止滚动，方向键即可逐项浏览。 */
  .stack-track:focus-visible .animate-marquee { animation: none; }
}
</style>
