<template>
  <main class="grid min-h-[calc(100svh-13rem)] place-items-center bg-canvas text-ink
    px-[clamp(1rem,4vw,3rem)] py-[clamp(1.25rem,5vw,4.5rem)]">
    <section aria-labelledby="account-title"
      class="paper-panel grid w-full max-w-[29rem] grid-cols-1 overflow-hidden
        min-[42rem]:max-w-3xl min-[42rem]:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]">
      <!-- 标题和照片 -->
      <div class="grid grid-cols-[minmax(0,1fr)_clamp(5.5rem,27vw,8rem)] items-center gap-4
        border-b border-dashed border-sky bg-action-wash
        bg-[radial-gradient(color-mix(in_srgb,var(--color-sky)_65%,transparent)_0.8px,transparent_0.9px)] bg-size-[.8rem_.8rem]
        px-[clamp(1.1rem,5vw,1.75rem)] py-[1.6rem]
        min-[42rem]:flex min-[42rem]:flex-col min-[42rem]:items-start min-[42rem]:justify-center min-[42rem]:gap-[1.65rem]
        min-[42rem]:border-e min-[42rem]:border-b-0 min-[42rem]:p-[clamp(1.75rem,4vw,3rem)]">
        <!-- 照片和上方的胶带 -->
        <div aria-hidden="true" class="relative col-start-2 row-start-1 w-full max-w-[14.75rem] -rotate-3 self-center
          bg-white p-[.2rem] pb-2 shadow-(--paper-shadow) flat:rotate-0
          min-[42rem]:p-[.35rem] min-[42rem]:pb-[.85rem]">
          <img src="/img/egukek-account.webp" alt="" width="600" height="600"
            class="aspect-[1.15] w-full object-cover object-[center_39%] min-[42rem]:aspect-[1.35]">
          <span class="absolute -top-[.2rem] left-[31%] h-[.65rem] w-[39%] rotate-3 bg-sakura/78
            [clip-path:polygon(0_0,100%_0,98%_26%,100%_48%,98%_72%,100%_100%,0_100%,2%_72%,0_50%,2%_25%)]
            min-[42rem]:-top-[.45rem] min-[42rem]:h-[1.05rem]"></span>
        </div>
        <header class="col-start-1 row-start-1 min-w-0">
          <h1 id="account-title" class="text-[clamp(1.5rem,3vw,2rem)] leading-tight font-[750]">{{ title }}</h1>
          <p class="mt-2 text-sm leading-[1.55] text-muted-ink min-[42rem]:text-[.95rem]">{{ description }}</p>
        </header>
      </div>
      <!-- 表单和登录 / 注册入口 -->
      <div class="min-w-0 self-center px-[clamp(1.1rem,5vw,1.75rem)] pt-[1.4rem] pb-4 min-[42rem]:p-[clamp(1.75rem,4vw,3rem)]">
        <form class="grid gap-5 text-sm font-medium" @submit.prevent="emit('submit')">
          <slot />
          <button type="submit" class="paper-button mt-1 w-full">{{ submitLabel }}</button>
        </form>
        <NuxtLink :to="switchTo" class="paper-link mt-3 inline-flex min-h-11 items-center text-sm">
          {{ switchLabel }}
        </NuxtLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
// 登录和注册共用表单外壳，输入框由页面传入
defineProps<{
  title: string
  description: string
  submitLabel: string
  switchTo: string
  switchLabel: string
}>()

const emit = defineEmits<{ submit: [] }>()
</script>
