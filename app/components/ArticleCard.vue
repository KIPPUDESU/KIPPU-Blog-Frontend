<template>
  <!-- 手机横排封面和标题，笔记本沿用定宽卡片 -->
  <component
    :is="card ? NuxtLink : 'div'"
    :to="card?.path"
    :aria-hidden="card ? undefined : true"
    :class="card
      ? 'group paper-focus sm:hover:bg-rose-wash sm:flat:hover:bg-blue-50 lg:motion-safe:hover:[transform:translateY(-3px)]'
      : 'relative overflow-hidden'"
    class="flex min-w-0 items-center gap-3.5 py-3.5 text-ink
      sm:flex-col sm:items-stretch sm:gap-3 sm:rounded-(--paper-radius) sm:border sm:border-(--paper-edge) sm:bg-paper sm:p-3 sm:[box-shadow:var(--paper-shadow)]
      sm:flat:border-gray-200 sm:flat:bg-transparent
      lg:max-3xl:mx-4 lg:max-3xl:mt-6 lg:max-3xl:h-72 lg:max-3xl:w-58 lg:max-3xl:gap-0 lg:max-3xl:px-[15px] lg:max-3xl:pt-[19px] lg:max-3xl:pb-4
      lg:max-3xl:[box-shadow:0_0_0_1px_var(--paper-edge),var(--paper-shadow)] lg:max-3xl:flat:[box-shadow:0_0_0_1px_var(--color-gray-200)]
      3xl:gap-0 3xl:overflow-hidden 3xl:p-0
      motion-safe:[transition:transform_300ms_ease,background-color_500ms,border-color_500ms,box-shadow_500ms,border-radius_500ms]"
  >
    <!-- 封面 -->
    <div :class="{ 'bg-rule/65': !card }"
      class="aspect-[4/3] w-[clamp(5rem,25vw,7rem)] shrink-0 overflow-hidden rounded-(--paper-radius)
        sm:aspect-[25/18] sm:w-full sm:rounded-[calc(var(--paper-radius)*0.65)]
        lg:max-3xl:h-36 lg:max-3xl:outline-2 lg:max-3xl:outline-(--paper-edge) lg:max-3xl:flat:outline-gray-200
        3xl:aspect-video 3xl:rounded-none motion-safe:[transition:border-radius_500ms,outline-color_500ms]">
      <img v-if="card" :src="card.image" alt="" class="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105">
    </div>
    <!-- 标题、分类和日期 -->
    <div class="flex min-w-0 flex-1 flex-col gap-2 sm:justify-between lg:max-3xl:pt-2.5 3xl:gap-3 3xl:px-5 3xl:py-4">
      <template v-if="card">
        <h3 class="text-base leading-snug font-semibold wrap-anywhere group-hover:text-action-ink
            lg:max-3xl:line-clamp-3 lg:max-3xl:text-[1.125rem] 3xl:text-xl">{{ card.title }}</h3>
        <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs text-muted-ink lg:max-3xl:flex-col lg:max-3xl:gap-0.5">
          <span>{{ card.classify }}</span>
          <time :datetime="card.date" class="border-s-2 border-s-sky ps-[0.55rem] whitespace-nowrap text-action-ink tabular-nums lg:max-3xl:[border:0] lg:max-3xl:ps-0">{{ card.date }}</time>
        </div>
      </template>
      <!-- 加载时在原位置显示标题、日期占位 -->
      <template v-else>
        <div class="h-5 w-5/6 rounded bg-rule/65"></div>
        <div class="h-3 w-2/5 rounded bg-rule/50"></div>
      </template>
    </div>
    <!-- 骨架的微光 -->
    <div v-if="!card" class="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent motion-safe:animate-[shimmer_1.5s_infinite]"></div>
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

defineProps<{
  card?: { title: string, date: string, image: string, classify: string, path: string }
}>()
</script>
