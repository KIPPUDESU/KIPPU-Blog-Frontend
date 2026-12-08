<template>
  <div
    class="min-w-0 w-full pl-4 pr-2 font-bold text-black/60 transition-all duration-600 ease-in-out sm:pl-8 lg:mt-4 lg:h-full lg:pl-14 xl:pl-18 2xl:mt-0 2xl:pl-0"
    :class="ChengeStore.PlaneOrSolid ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'"
    :aria-hidden="!ChengeStore.PlaneOrSolid"
  >
    <p class="text-[clamp(1rem,4.3vw,4.5rem)] leading-tight whitespace-nowrap lg:text-[clamp(2rem,6vw,4.5rem)]">ターゲット は</p>
    <div class="my-1 h-0.5 w-full max-w-180 rounded-md bg-black/50 sm:h-1 lg:my-0 lg:w-[min(100%,40vw)]"></div>
    <p class="text-[clamp(1.25rem,4.8vw,5.25rem)] leading-tight lg:whitespace-nowrap lg:text-[clamp(2.25rem,4.5vw,5.25rem)] 2xl:text-[clamp(2.25rem,5vw,5.25rem)]">Full Stack Developer</p>
  </div>
</template>

<script setup lang="ts">
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()
</script>
