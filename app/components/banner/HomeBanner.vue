<template>
  <div class="home-banner relative w-full lg:h-94 2xl:h-[clamp(23.5rem,25vw,32rem)]">
    <!-- 延伸 Header -->
    <HeaderAdd />
    <div class="relative overflow-hidden bg-slate-50 sm:bg-gray-200/30 lg:h-full">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 z-20 hidden transition-shadow duration-600 ease-in-out sm:block"
        :class="ChengeStore.PlaneOrSolid ? 'shadow-none' : 'shadow-[inset_0_-5px_6px_rgba(0,0,0,0.2)]'"
      ></div>
      <img
        class="absolute z-10 hidden max-w-none origin-top-left transition-all duration-600 ease-linear sm:-left-4 sm:block sm:w-[68%] lg:w-262 2xl:left-[calc(var(--art-gutter)-1rem)] 2xl:w-[clamp(65.5rem,62vw,75rem)]"
        :class="ChengeStore.PlaneOrSolid ? '-top-full opacity-0 lg:-top-280 lg:opacity-100 2xl:top-0 2xl:-translate-y-full' : '-top-[17vw] sm:-top-[10vw] lg:-top-54 2xl:top-0 2xl:-translate-y-[16.5%]'"
        src="/img/eguegugang.png"
        alt=""
      />
      <div class="relative z-20 grid px-4 pt-4 pb-2 sm:flex sm:min-h-72 sm:items-center sm:py-3 sm:pr-5 sm:pl-0 lg:absolute lg:inset-0 lg:min-h-0 lg:py-0 lg:pr-10 2xl:mx-auto 2xl:max-w-site 2xl:px-10">
        <div class="hidden min-w-0 items-center sm:flex sm:flex-1 lg:h-full lg:items-start lg:pt-22 2xl:h-auto 2xl:items-center 2xl:pt-0">
          <BannerLeftInfo />
        </div>
        <div class="relative w-full justify-self-center sm:w-[54%] sm:shrink-0 lg:w-[min(47%,42rem)] 2xl:w-[clamp(42rem,38vw,48rem)]">
          <BannerRightInfo />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()
</script>

<style scoped>
/* 超宽屏继续沿用插画的局部取景。 */
.home-banner {
  --art-gutter: max(0px, calc((100vw - 140rem) / 2));
}
</style>
