<template>
  <nav :aria-label="label" class="flex w-full items-center justify-between gap-2 py-3 sm:px-6 lg:gap-6 lg:px-10 lg:py-4">
    <!-- 上一页 -->
    <button
      type="button" class="paper-button whitespace-nowrap
        sm:max-w-56 sm:flex-1 sm:[&:enabled:not(:hover,:active)]:bg-paper
        lg:h-12 lg:flex-[0_1_14rem] lg:gap-4 lg:border-2 lg:text-[1.125rem]
        lg:enabled:hover:h-13 lg:enabled:hover:basis-54 lg:enabled:hover:gap-6 lg:enabled:hover:text-[1.25rem]
        lg:motion-safe:transition-all lg:motion-safe:duration-500 lg:motion-safe:ease-[ease-in-out]"
      :disabled="first || loading" @click="emit('previous')"
    >
      <svg aria-hidden="true" viewBox="0 0 256 512" class="h-4 w-2 fill-current sm:h-5 sm:w-3">
        <path d="M31.7 239l136-136c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9L127.9 256l96.4 96.4c9.4 9.4 9.4 24.6 0 33.9L201.7 409c-9.4 9.4-24.6 9.4-33.9 0l-136-136c-9.5-9.4-9.5-24.6-.1-34z" />
      </svg>
      上一页
    </button>
    <!-- 分页插画 -->
    <img :src="image" alt="" loading="lazy" class="h-12 w-[clamp(4rem,22vw,7rem)] min-w-0 object-contain sm:h-20 sm:w-16 lg:h-24 lg:w-auto">
    <!-- 下一页 -->
    <button
      type="button" class="paper-button whitespace-nowrap
        sm:max-w-56 sm:flex-1 sm:[&:enabled:not(:hover,:active)]:bg-paper
        lg:h-12 lg:flex-[0_1_14rem] lg:gap-4 lg:border-2 lg:text-[1.125rem]
        lg:enabled:hover:h-13 lg:enabled:hover:basis-54 lg:enabled:hover:gap-6 lg:enabled:hover:text-[1.25rem]
        lg:motion-safe:transition-all lg:motion-safe:duration-500 lg:motion-safe:ease-[ease-in-out]"
      :disabled="!hasNext || loading" @click="emit('next')"
    >
      {{ error ? '重试下一页' : '下一页' }}
      <svg aria-hidden="true" viewBox="0 0 256 512" class="h-4 w-2 fill-current sm:h-5 sm:w-3">
        <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4l-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z" />
      </svg>
    </button>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  image: string
  first: boolean
  hasNext: boolean
  loading?: boolean
  error?: boolean
}>()
const emit = defineEmits<{ previous: [], next: [] }>()
</script>
