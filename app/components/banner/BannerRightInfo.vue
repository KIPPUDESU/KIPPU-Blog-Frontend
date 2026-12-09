<template>
  <div class="profile-ticket @container relative isolate z-2 grid w-full grid-cols-[minmax(0,1fr)] text-ink
              [--notch:.4rem] sm:[--notch:.48rem] [--ticket-pad:clamp(1rem,5cqi,2.6rem)]
              [--flat-align:calc(100cqi-var(--ticket-pad)-var(--ticket-pad)-100%)]
              [--ticket-tear:0] flat:[--ticket-tear:1] motion-safe:transition-[--ticket-tear] motion-safe:duration-600
              motion-safe:ease-[ease-in-out]">
    <!-- 票身和票根，两侧缺口对齐分割线 -->
    <div aria-hidden="true"
         class="ticket-paper pointer-events-none -z-1 col-start-1 row-start-1 row-span-2 grid grid-rows-subgrid
                opacity-(--paper-opacity)
                [filter:drop-shadow(0_1px_1px_rgb(54_62_95/.15))_drop-shadow(0_7px_14px_rgb(54_62_95/.08))]
                before:rounded-t-[.875rem] before:bg-[linear-gradient(116deg,#fbfdff_30%,#f4f4fc_78%,#faf0f7)]
                before:[--edge:bottom]
                after:rounded-b-[.875rem] after:bg-[#f5f6fc] after:[--edge:top]
                sm:[filter:drop-shadow(0_1px_1px_rgb(46_54_74/.13))_drop-shadow(0_5px_9px_rgb(72_63_72/.09))]
                sm:before:rounded-t-2xl sm:before:border sm:before:border-b-0 sm:before:border-(--paper-edge)
                sm:before:bg-paper sm:before:bg-none
                sm:after:rounded-b-2xl sm:after:border sm:after:border-t-0 sm:after:border-(--paper-edge)
                sm:after:bg-rose-wash"></div>

    <!-- 票头，手机端左边放插画，右边放票号和名字 -->
    <div class="ticket-body col-start-1 row-start-1 px-(--ticket-pad) pt-2 pb-[clamp(1rem,3.8cqi,1.875rem)] max-sm:flat:py-1
                sm:pt-[clamp(1rem,4.1cqi,2.2rem)] sm:pb-[clamp(1rem,3.6cqi,1.65rem)]
                max-sm:motion-safe:transition-[padding] max-sm:motion-safe:duration-600 max-sm:motion-safe:ease-in-out">
      <!-- 票号和名字各占一行，撕开时两行一起收紧 -->
      <div class="ticket-heading relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3
                  [--heading-row:clamp(3.375rem,16.5cqi,5rem)] max-sm:flat:[--heading-row:2.75rem]
                  grid-rows-[repeat(2,minmax(min-content,var(--heading-row)))]
                  max-sm:motion-safe:transition-[grid-template-rows] max-sm:motion-safe:duration-600 max-sm:motion-safe:ease-in-out
                  sm:flex sm:min-h-0 sm:items-start sm:justify-between sm:gap-[.8rem]">
        <div aria-hidden="true"
             class="ticket-illustration relative col-start-1 row-start-1 row-span-2 self-stretch overflow-clip sm:hidden
                    after:absolute after:inset-0 after:bg-[url('/img/eguegugang-mobile.webp')] after:bg-position-[left_8%]
                    after:bg-size-[auto_178%] after:bg-no-repeat
                    after:mask-[linear-gradient(black_84%,transparent)] after:translate-y-[calc(-101%*var(--ticket-lift))]"></div>
        <div class="mobile-target pointer-events-none relative col-start-1 row-start-1 row-span-2 self-stretch overflow-clip sm:hidden">
          <BannerLeftInfo />
        </div>
        <!-- 点击 KIPPU 切换模式，点击票号查看由来 -->
        <h1 class="col-start-2 row-start-2 self-start sm:origin-top-right
                   sm:flat:translate-x-(--flat-align) sm:flat:translate-y-10 sm:flat:scale-[1.12]
                   motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-in-out">
          <button type="button" aria-label="KIPPU，切换显示模式" :aria-pressed="store.PlaneOrSolid"
                  class="wordmark relative block min-h-11 cursor-pointer rounded-sm text-left
                         leading-[.95] font-extrabold tracking-[-.045em] text-[#303447] max-sm:flat:text-ink
                         max-sm:motion-safe:transition-colors max-sm:motion-safe:duration-600 max-sm:motion-safe:ease-in-out
                         sm:text-[clamp(2.75rem,12.3cqi,6rem)] sm:leading-[.94] sm:text-ink
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-ink"
                  @pointermove="moveGlow" @click="store.KippuChenge">KIPPU</button>
        </h1>
        <button type="button" aria-label="40606-01，票号的由来" popovertarget="ticket-number-note"
                class="ticket-number relative col-start-2 row-start-1 min-h-11 cursor-pointer place-self-end rounded-sm
                       font-mono tabular-nums
                       [anchor-name:--profile-ticket-number] text-[clamp(.8125rem,2.4cqi,1.0625rem)] tracking-[.08em]
                       text-[#5c6880] underline-offset-[.3em]
                       max-sm:flat:text-xs max-sm:flat:text-muted-ink sm:-mt-[.45rem] sm:self-start
                       max-sm:motion-safe:transition-[font-size,color] max-sm:motion-safe:duration-600 max-sm:motion-safe:ease-in-out
                       sm:text-[clamp(.8125rem,2.3cqi,1.1rem)] sm:tracking-[.075em] sm:text-muted-ink
                       hover:underline focus-visible:outline-2 focus-visible:outline-offset-2
                       focus-visible:outline-action-ink">40606-01</button>
      </div>

      <!-- 票号的由来 -->
      <aside id="ticket-number-note" popover="auto" aria-labelledby="ticket-note-title" lang="zh-CN"
             class="ticket-note fixed inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[min(22rem,calc(100vw-2rem))]
                    overflow-auto
                    rounded-(--paper-radius) border border-(--paper-edge) bg-paper px-4 pt-[.4rem] pb-4 text-muted-ink
                    shadow-(--panel-shadow)
                    [position-anchor:--profile-ticket-number] [position-try-fallbacks:flip-block,--center-ticket-note]
                    supports-[position-try-fallbacks:flip-block]:inset-auto
                    supports-[position-try-fallbacks:flip-block]:top-[anchor(bottom)]
                    supports-[position-try-fallbacks:flip-block]:right-[anchor(right)]
                    supports-[position-try-fallbacks:flip-block]:mx-0 supports-[position-try-fallbacks:flip-block]:my-1">
        <div class="flex items-center justify-between gap-2">
          <h2 id="ticket-note-title" class="font-semibold text-ink">博客启程那天的第一张车票</h2>
          <button type="button" popovertarget="ticket-number-note" popovertargetaction="hide"
                  class="min-h-11 min-w-11 cursor-pointer text-xs text-action-ink hover:underline
                         focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2
                         focus-visible:outline-action-ink">收起</button>
        </div>
        <dl class="ticket-digits grid grid-cols-[max-content_1fr] gap-x-3.5 gap-y-2 border-t border-dashed border-sakura
                   pt-[.7rem] text-sm leading-[1.6]
                   [&>dt]:font-mono [&>dt]:text-action-ink">
          <dt>4</dt><dd>JR マルス纸票的校验位。606 除以 7，余数是 4。</dd>
          <dt>0606</dt>
          <dd>2025 年 6 月 6 日，这个博客有了<a class="whitespace-nowrap text-action-ink underline underline-offset-2
                                             focus-visible:outline-2 focus-visible:outline-offset-2
                                             focus-visible:outline-action-ink" href="https://github.com/KIPPUDESU/KIPPU-Blog-Frontend/commit/147b0f0cd7ee4141f713f0cac1b032cda5a5bf42">第一次提交</a>。</dd>
          <dt>-01</dt><dd>这次出票的第一张。</dd>
        </dl>
      </aside>

      <!-- 出发和到达，平面模式收起这一行 -->
      <div :aria-hidden="store.PlaneOrSolid"
           class="route-space mt-[.4rem] grid grid-rows-[1fr] flat:pointer-events-none sm:flat:opacity-0
                  max-sm:opacity-[clamp(0,1-8*var(--ticket-tear),1)] max-sm:flat:my-0 max-sm:flat:grid-rows-[0fr]
                  sm:mt-[clamp(1rem,4.2cqi,2rem)] sm:mb-[clamp(.7rem,2.8cqi,1.25rem)]
                  motion-safe:transition-[grid-template-rows,margin] sm:motion-safe:transition-opacity motion-safe:duration-600
                  motion-safe:ease-in-out">
        <div class="ticket-route grid min-h-0 grid-cols-[auto_minmax(1rem,1fr)_auto] items-end
                    gap-[clamp(.55rem,2cqi,1.1rem)] sm:overflow-clip
                    sm:grid-cols-[auto_minmax(1.25rem,1fr)_minmax(0,auto)] sm:gap-[clamp(.5rem,2.1cqi,1.25rem)]
                    @max-[21rem]:grid-cols-[auto_minmax(2rem,1fr)_minmax(0,max-content)] @max-[21rem]:gap-x-[.35rem]
                    sm:@max-[21rem]:grid-cols-[auto_minmax(1.25rem,1fr)_minmax(0,max-content)] sm:@max-[21rem]:gap-x-[.4rem]">
          <template v-for="(stop, index) in stops" :key="stop.label">
            <span v-if="index" aria-hidden="true"
                  class="route-line relative mb-[clamp(.5rem,2cqi,1rem)] h-0.5 self-end
                         bg-[linear-gradient(to_right,#899ac9,#c39aac)]
                         before:absolute before:top-1/2 before:left-0 before:size-2 before:-translate-y-1/2
                         before:rounded-full before:border-2 before:border-[#899ac9] before:bg-[#fbfaff]
                         after:absolute after:top-1/2 after:right-0 after:size-2 after:-translate-y-1/2 after:rounded-full
                         after:border-2 after:border-[#b47f97] after:bg-[#fbfaff]
                         sm:mb-[clamp(.44rem,1.8cqi,.85rem)] sm:bg-action-ink sm:bg-none sm:before:border-action-ink
                         sm:before:bg-paper
                         sm:after:right-px sm:after:size-[.55rem] sm:after:rotate-45 sm:after:rounded-none sm:after:border-0
                         sm:after:border-t-2 sm:after:border-r-2 sm:after:border-action-ink sm:after:bg-transparent
                         @max-[21rem]:col-start-2 @max-[21rem]:row-start-2 @max-[21rem]:mt-[.7rem] @max-[21rem]:mb-0
                         @max-[21rem]:self-start
                         sm:@max-[21rem]:mt-[.62rem] sm:@max-[21rem]:mb-0"></span>
            <dl class="@max-[21rem]:row-start-1 @max-[21rem]:row-span-2 @max-[21rem]:grid @max-[21rem]:grid-rows-subgrid
                       @max-[21rem]:items-start @max-[21rem]:self-stretch @max-[21rem]:last:col-start-3">
              <dt lang="ja" class="w-fit rounded-[.2rem] text-[clamp(.6875rem,2cqi,.8125rem)] leading-normal font-semibold
                                   tracking-[.12em] text-[#64708a]
                                  sm:bg-action-wash sm:px-[.38rem] sm:py-[.07rem] sm:text-[clamp(.6875rem,1.9cqi,.8125rem)]
                                  sm:leading-[1.45] sm:font-[650] sm:text-action-ink">{{ stop.label }}</dt>
              <dd class="mt-[.18em] text-[clamp(1rem,3.8cqi,1.75rem)] leading-[1.15] font-[650] tracking-tight
                         text-[#39425a]
                         sm:mt-[.32em] sm:text-[clamp(.95rem,3.9cqi,1.8rem)] sm:leading-[1.13] sm:font-bold
                         sm:tracking-[-.035em] sm:text-ink
                         @max-[21rem]:text-[.9375rem] sm:@max-[21rem]:mt-[.2rem] sm:@max-[21rem]:text-sm">{{ stop.name }}</dd>
            </dl>
          </template>
        </div>
      </div>

      <!-- 简介和出生日期 -->
      <p class="disciplines mt-[clamp(.5rem,1.5cqi,.75rem)] w-fit max-w-full text-[clamp(.8125rem,2.7cqi,1.0625rem)]
                leading-[1.45] text-[#576279]
                max-sm:flat:mt-3 max-sm:flat:text-ink sm:mt-0 sm:text-[clamp(.8125rem,2.5cqi,1rem)] sm:leading-normal
                sm:text-muted-ink
                sm:flat:translate-x-(--flat-align) sm:flat:-translate-y-[.7rem]
                motion-safe:transition-[translate,margin-top,color] motion-safe:duration-600 motion-safe:ease-in-out">
        <span class="whitespace-nowrap">
          <strong class="font-semibold text-slate-800 flat:text-ink sm:text-ink">Frontend Dev</strong> <span class="font-mono text-indigo-500 max-sm:flat:text-muted-ink sm:text-action-ink">[&gt; &gt;]</span> Backend Dev</span>&nbsp;/
        <span class="whitespace-nowrap">Graphic Designer / Writing</span>
      </p>
      <p class="first-commit mt-[clamp(.5rem,1.5cqi,.75rem)] w-fit max-w-full text-[clamp(.75rem,2cqi,.9375rem)]
                leading-[1.45] text-pretty text-[#576279]
                max-sm:flat:mt-1 max-sm:flat:text-muted-ink sm:mt-1 sm:leading-normal sm:text-muted-ink
                sm:flat:translate-x-(--flat-align) sm:flat:-translate-y-[.7rem]
                motion-safe:transition-[translate,margin-top,color] motion-safe:duration-600 motion-safe:ease-in-out">
        <time datetime="2005-11-16" class="whitespace-nowrap font-medium text-slate-600 sm:text-muted-ink">16 November 2005</time>
        — My first commit, the day I became me
      </p>
    </div>

    <!-- 票根上的邮箱和 GitHub -->
    <div class="ticket-contact col-start-1 row-start-2 px-(--ticket-pad) [--flat-offset:0rem] sm:[--flat-offset:-.7rem]">
      <div class="contact-row relative flex flex-wrap items-center justify-between gap-x-[.65rem] border-t
                  border-transparent py-[clamp(.4rem,1.8cqi,.875rem)]
                  after:pointer-events-none after:absolute after:inset-x-0 after:-top-px after:border-t after:border-dashed
                  after:border-[#acb5ce] after:opacity-(--paper-opacity)
                  max-sm:flat:mt-2 max-sm:flat:border-rule max-sm:flat:py-1
                  max-sm:motion-safe:transition-[margin-top,padding,border-color] max-sm:motion-safe:duration-600 max-sm:motion-safe:ease-in-out
                  sm:flex-nowrap sm:gap-0 sm:py-[clamp(.38rem,1.6cqi,.8rem)] sm:before:flex-[var(--settle)_1_0px]
                  sm:after:border-[color-mix(in_srgb,var(--color-rose-ink)_35%,white)]">
        <a v-for="contact in contacts" :key="contact.href" :href="contact.href" :target="contact.target" :rel="contact.target ? 'noopener noreferrer' : undefined"
           class="contact-link group flex min-h-11 flex-col justify-center gap-[.16rem] rounded-[.2rem] text-[#49578b]
                  flat:text-muted-ink sm:gap-[.14rem] sm:text-action-ink sm:flat:text-muted-ink
                  last:border-s last:border-[#d5dae7] last:ps-[clamp(.55rem,3cqi,1.5rem)] flat:last:border-transparent
                  sm:last:ms-auto sm:last:border-(--paper-edge) sm:last:ps-[clamp(.55rem,2.5cqi,1.25rem)]
                  sm:flat:last:border-transparent
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-ink
                  motion-safe:transition-colors motion-safe:duration-600 motion-safe:ease-in-out">
          <span class="contact-caption text-[clamp(.625rem,1.85cqi,.8125rem)] text-[#5c6880] max-sm:flat:text-muted-ink
                       sm:text-[clamp(.6875rem,1.7cqi,.8125rem)] sm:text-muted-ink">{{ contact.label }}</span>
          <span class="contact-value font-mono text-[clamp(.6875rem,2.2cqi,.9375rem)] font-[550] whitespace-nowrap
                       group-hover:underline group-hover:underline-offset-[.24em]
                       sm:text-[clamp(.6875rem,2.15cqi,.9375rem)] sm:font-semibold">{{ contact.value }} <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const store = useTestStore()

const stops = [
  { label: '出発', name: 'Frontend Dev' },
  { label: '行先', name: 'Full Stack Developer' },
]

const contacts = [
  { label: 'If okay.. mail me, maybe? 💌 :', value: 'KIPPUDESU@OUTLOOK.COM', href: 'mailto:KIPPUDESU@OUTLOOK.COM?subject=Hello%20Kippu', target: undefined },
  { label: 'GitHub', value: '@KIPPUDESU', href: 'https://github.com/KIPPUDESU', target: '_blank' },
]

function moveGlow(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const wordmark = event.currentTarget as HTMLElement
  const bounds = wordmark.getBoundingClientRect()
  wordmark.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
  wordmark.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
}
</script>

<style scoped>
@property --ticket-tear {
  syntax: '<number>';
  inherits: true;
  initial-value: 0;
}

/* 从右缺口揭起，左缺口随后松开；同一进度同时驱动纸齿、投影与油墨。 */
.ticket-paper, .ticket-contact {
  --peel: min(1, calc(2 * var(--ticket-tear)));
  --pull: clamp(0, calc(4 * var(--ticket-tear) - 1), 1);
  --settle: max(0, calc(2 * var(--ticket-tear) - 1));
  --paper-opacity: clamp(0, calc(2.5 - 4 * var(--ticket-tear)), 1);
  --tear-angle: atan2(clamp(0.625rem, 2.1cqi, 1rem), 100cqi);
  --tear-drop: clamp(0.25rem, 0.9cqi, 0.5rem);
}
@media (width < 40rem) {
  /* 先提起插画、收好名字，再让左边的标题落进空出来的位置 */
  .ticket-heading {
    --ticket-lift: min(1, calc(2 * var(--ticket-tear)));
    --title-entry: max(0, calc(2 * var(--ticket-tear) - 1));
  }
  .wordmark {
    --name-size: clamp(2.75rem, 12cqi, 5.75rem);
    --flat-name-size: clamp(2.4rem, 10cqi, 3.5rem);
    font-size: calc(var(--name-size) + (var(--flat-name-size) - var(--name-size)) * var(--ticket-lift));
  }
  .ticket-paper, .ticket-contact { --tear-angle: atan2(0.625rem, 100cqi); --tear-drop: 0.25rem; }
}
.ticket-paper::before, .ticket-paper::after {
  mask:
    radial-gradient(circle at 50% var(--edge), transparent 0, black calc(1.5px * var(--peel))) 50% / 0.5rem 100% repeat-x,
    radial-gradient(circle at left var(--edge), transparent var(--notch), black calc(var(--notch) + 1px)) left / 51% 100% no-repeat,
    radial-gradient(circle at right var(--edge), transparent var(--notch), black calc(var(--notch) + 1px)) right / 51% 100% no-repeat;
  mask-composite: intersect, add;
}
.ticket-paper::after {
  background-image: linear-gradient(to bottom, rgb(117 76 96 / calc(var(--peel) * 0.12)), transparent 0.5rem);
  transform-origin: var(--notch) top;
  transform: translateY(calc(var(--tear-drop) * var(--pull))) rotate(calc(var(--tear-angle) * var(--peel)));
}
.ticket-contact {
  transform-origin: var(--notch) top;
  transform: translateY(calc(var(--tear-drop) * (var(--pull) - var(--settle)) + var(--flat-offset) * var(--settle)))
    rotate(calc(var(--tear-angle) * (var(--peel) - var(--settle))));
}

/* 锚点上下都放不下时，浏览器把票号小注退回视口中央。 */
@position-try --center-ticket-note {
  inset: 0;
  margin: auto;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .wordmark:hover {
    background: radial-gradient(circle 4rem at var(--pointer-x, 50%) var(--pointer-y, 50%), var(--color-rose-ink), var(--color-ink));
    background-clip: text;
    color: transparent;
  }
}
</style>
