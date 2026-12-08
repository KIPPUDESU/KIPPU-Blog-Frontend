<template>
  <div class="profile-ticket w-full text-slate-700" :class="{ 'is-flat': store.PlaneOrSolid }">
    <div class="ticket-paper" aria-hidden="true"></div>
    <div class="ticket-body">
      <div class="ticket-heading flex items-center justify-between gap-3">
        <div class="ticket-illustration sm:hidden">
          <BannerLeftInfo class="max-sm:px-0" />
        </div>
        <h1>
          <button
            type="button"
            class="wordmark block min-h-11 cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            aria-label="KIPPU，切换显示模式"
            :aria-pressed="store.PlaneOrSolid"
            @pointermove="moveGlow"
            @click="store.KippuChenge"
          >KIPPU</button>
        </h1>
        <button
          type="button"
          class="ticket-number min-h-11 cursor-pointer rounded-sm font-mono tabular-nums hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          popovertarget="ticket-number-note"
          aria-label="40606-01，票号的由来"
        >40606-01</button>
      </div>

      <aside id="ticket-number-note" popover="auto" aria-labelledby="ticket-note-title" class="ticket-note" lang="zh-CN">
        <div class="flex items-center justify-between gap-2">
          <h2 id="ticket-note-title" class="font-semibold text-slate-800">博客启程那天的第一张车票</h2>
          <button type="button" class="min-h-11 min-w-11 cursor-pointer text-xs text-slate-600 hover:underline" popovertarget="ticket-number-note" popovertargetaction="hide">收起</button>
        </div>
        <dl class="ticket-digits">
          <dt>4</dt>
          <dd>JR マルス纸票的校验位。606 除以 7，余数是 4。</dd>
          <dt>0606</dt>
          <dd>2025 年 6 月 6 日，这个博客有了<a class="whitespace-nowrap underline underline-offset-2" href="https://github.com/KIPPUDESU/KIPPU-Blog-Frontend/commit/147b0f0cd7ee4141f713f0cac1b032cda5a5bf42">第一次提交</a>。</dd>
          <dt>-01</dt>
          <dd>这次出票的第一张。</dd>
        </dl>
      </aside>

      <div class="ticket-route">
        <dl>
          <dt lang="ja">出発</dt>
          <dd>Frontend Dev</dd>
        </dl>
        <span class="route-line" aria-hidden="true"></span>
        <dl>
          <dt lang="ja">行先</dt>
          <dd>Full Stack Developer</dd>
        </dl>
      </div>
      <p class="disciplines">
        <span class="whitespace-nowrap">
          <strong class="font-semibold text-slate-800">Frontend Dev</strong> <span class="font-mono text-indigo-500">[&gt; &gt;]</span> Backend Dev</span>&nbsp;/
        <span class="whitespace-nowrap">Graphic Designer / Writing</span>
      </p>
      <p class="first-commit">
        <time datetime="2005-11-16" class="whitespace-nowrap font-medium text-slate-600">16 November 2005</time>
        — My first commit, the day I became me
      </p>
    </div>

    <div class="ticket-contact">
      <div class="contact-row">
        <a class="contact-link" href="mailto:KIPPUDESU@OUTLOOK.COM?subject=Hello%20Kippu">
          <span class="contact-caption">If okay.. mail me, maybe? 💌 :</span>
          <span class="contact-value">KIPPUDESU@OUTLOOK.COM <span aria-hidden="true">↗</span></span>
        </a>
        <a class="contact-link github-link" href="https://github.com/KIPPUDESU" target="_blank" rel="noopener noreferrer">
          <span class="contact-caption">GitHub</span>
          <span class="contact-value">@KIPPUDESU <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTestStore } from '#imports'

const store = useTestStore()

function moveGlow(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const wordmark = event.currentTarget as HTMLElement
  const bounds = wordmark.getBoundingClientRect()
  wordmark.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
  wordmark.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
}
</script>

<style scoped>
.profile-ticket {
  container-type: inline-size;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  isolation: isolate;
  --notch: 0.4rem;
}

/* 两段票纸跟随正文和票根的实际高度，整张纸连同投影一起淡出。 */
.ticket-paper {
  grid-area: 1 / 1 / 3 / 2;
  display: grid;
  grid-template-rows: subgrid;
  z-index: -1;
  pointer-events: none;
  filter: drop-shadow(0 1px 1px rgb(54 62 95 / 0.15)) drop-shadow(0 7px 14px rgb(54 62 95 / 0.08));
}
.ticket-paper::before, .ticket-paper::after {
  content: '';
  mask:
    radial-gradient(circle at left var(--edge), transparent var(--notch), black calc(var(--notch) + 1px)) left / 51% 100% no-repeat,
    radial-gradient(circle at right var(--edge), transparent var(--notch), black calc(var(--notch) + 1px)) right / 51% 100% no-repeat;
}
.ticket-paper::before {
  --edge: bottom;
  border-radius: 0.875rem 0.875rem 0 0;
  background: linear-gradient(116deg, #fbfdff 30%, #f4f4fc 78%, #faf0f7);
}
.ticket-paper::after {
  --edge: top;
  border-radius: 0 0 0.875rem 0.875rem;
  background: #f5f6fc;
}
.ticket-body, .ticket-contact { padding-inline: clamp(1rem, 5cqi, 2.5rem); }
.ticket-body {
  grid-area: 1 / 1;
  padding-block: clamp(1rem, 3.8cqi, 1.875rem);
}
.ticket-contact { grid-area: 2 / 1; }

.wordmark {
  color: #303447;
  font-size: clamp(2.75rem, 12cqi, 5.75rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.045em;
}

.ticket-number {
  anchor-name: --profile-ticket-number;
  color: #5c6880;
  font-size: clamp(0.8125rem, 2.4cqi, 1.0625rem);
  letter-spacing: 0.08em;
  text-underline-offset: 0.3em;
}
.ticket-note {
  position: fixed;
  inset: 0;
  width: min(22rem, calc(100vw - 3.5rem));
  height: fit-content;
  max-height: calc(100dvh - 2rem);
  margin: auto;
  overflow: auto;
  padding: 0.4rem 1rem 1rem;
  border: 1px solid #d2d7e5;
  border-radius: 0.65rem;
  background: #fcfbff;
  color: #49546b;
  box-shadow: 0 5px 20px rgb(54 62 95 / 0.14);
}
@supports (top: anchor(bottom)) and (position-try-fallbacks: flip-block) {
  .ticket-note {
    position-anchor: --profile-ticket-number;
    inset: auto;
    top: anchor(bottom);
    right: anchor(right);
    margin: 0.25rem 0;
    position-try-fallbacks: flip-block, --center-ticket-note;
  }
  @position-try --center-ticket-note {
    inset: 0;
    margin: auto;
  }
}
.ticket-digits {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.5rem 0.875rem;
  border-top: 1px dashed #bbc4d6;
  padding-top: 0.7rem;
  font-size: 0.875rem;
  line-height: 1.6;
}
.ticket-digits dt { font-family: var(--font-mono); color: #485782; }

.ticket-route {
  display: grid;
  grid-template-columns: auto minmax(1rem, 1fr) auto;
  align-items: end;
  gap: clamp(0.55rem, 2cqi, 1.1rem);
  margin-top: clamp(1rem, 3.3cqi, 1.6rem);
}
.ticket-route dt {
  color: #64708a;
  font-size: clamp(0.6875rem, 2cqi, 0.8125rem);
  font-weight: 600;
  letter-spacing: 0.12em;
}
.ticket-route dd {
  margin-top: 0.18em;
  color: #39425a;
  font-size: clamp(1rem, 3.8cqi, 1.75rem);
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.15;
}
@container (width < 20rem) {
  .ticket-route { gap: 0.35rem; }
  .ticket-route dd { font-size: 0.9375rem; }
}
.route-line {
  position: relative;
  height: 2px;
  margin-bottom: clamp(0.5rem, 2cqi, 1rem);
  background: linear-gradient(to right, #899ac9, #c39aac);
}
.route-line::before, .route-line::after {
  position: absolute;
  top: 50%;
  width: 0.5rem;
  height: 0.5rem;
  border: 2px solid #899ac9;
  border-radius: 50%;
  background: #fbfaff;
  content: '';
  transform: translateY(-50%);
}
.route-line::before { left: 0; }
.route-line::after { right: 0; border-color: #b47f97; }

.disciplines, .first-commit {
  margin-top: clamp(0.5rem, 1.5cqi, 0.75rem);
  color: #576279;
  line-height: 1.45;
}
.disciplines { font-size: clamp(0.8125rem, 2.7cqi, 1.0625rem); }
.first-commit { font-size: clamp(0.75rem, 2cqi, 0.9375rem); text-wrap: pretty; }

.contact-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  column-gap: 0.6rem;
  border-top: 1px dashed #acb5ce;
  padding-block: clamp(0.4rem, 1.8cqi, 0.875rem);
}
.contact-row::before {
  content: '';
  position: absolute;
  inset: -1px 0 auto;
  border-top: 1px solid #acb5ce;
  opacity: 0;
  pointer-events: none;
}
.contact-link {
  display: flex;
  min-height: 2.75rem;
  flex-direction: column;
  justify-content: center;
  gap: 0.16rem;
  border-radius: 0.2rem;
  color: #49578b;
}
.contact-link:focus-visible { outline: 2px solid #5873b1; outline-offset: 2px; }
.contact-link:hover .contact-value { text-decoration: underline; text-underline-offset: 0.24em; }
.contact-caption { font-size: clamp(0.625rem, 1.85cqi, 0.8125rem); color: #5c6880; }
.contact-value {
  font-family: var(--font-mono);
  font-size: clamp(0.6875rem, 2.2cqi, 0.9375rem);
  font-weight: 550;
  white-space: nowrap;
}
.github-link { padding-inline-start: clamp(0.55rem, 3cqi, 1.5rem); border-inline-start: 1px solid #d5dae7; }

.is-flat .ticket-paper { opacity: 0; }
.is-flat .contact-row::before { opacity: 1; }
.is-flat .contact-link { color: #475569; }

@media (width < 40rem) {
  .ticket-body { padding-top: 0.5rem; }
  .ticket-heading {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 1fr auto 1fr;
    gap: 0 0.75rem;
    min-height: clamp(6.75rem, 33cqi, 10rem);
  }
  .ticket-heading h1 { grid-area: 2 / 2 / 4; align-self: start; }
  .ticket-number { grid-area: 1 / 2; align-self: end; justify-self: end; }
  .ticket-illustration {
    position: relative;
    grid-area: 1 / 1 / 4 / 2;
    align-self: stretch;
    display: grid;
    align-items: center;
    overflow: hidden;
  }
  .ticket-illustration::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url('/img/eguegugang.png') left 8% / auto 178% no-repeat;
    mask-image: linear-gradient(black 84%, transparent);
  }
  .is-flat .ticket-illustration::before { opacity: 0; }
  .ticket-route { margin-top: 0.4rem; }

  @container (width < 21rem) {
    .ticket-route { grid-template-columns: auto minmax(2rem, 1fr) minmax(0, max-content); }
    .ticket-route dl {
      display: grid;
      grid-row: 1 / 3;
      grid-template-rows: subgrid;
      align-self: stretch;
      align-items: start;
    }
    .ticket-route dl:last-child { grid-column: 3; }
    .route-line {
      grid-area: 2 / 2;
      align-self: start;
      margin-block: 0.7rem 0;
    }
  }
}

@media (prefers-reduced-motion: no-preference) {
  .ticket-paper, .ticket-illustration::before, .contact-row::before { transition: opacity 600ms var(--ease-in-out); }
  .contact-link { transition: color 600ms var(--ease-in-out); }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .wordmark:hover {
    background: radial-gradient(circle 6rem at var(--pointer-x, 50%) var(--pointer-y, 50%), #8588b9, #303447);
    background-clip: text;
    color: transparent;
  }
}
</style>
