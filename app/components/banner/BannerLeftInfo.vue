<template>
  <!-- 左侧标题和中割线，整组从上面落下来 -->
  <div class="target-window @container pointer-events-none absolute inset-0 z-2 overflow-clip" :aria-hidden="!store.PlaneOrSolid">
    <div class="target flex h-full flex-col justify-end pb-0.5 font-bold leading-[1.2] text-black/60
                max-sm:translate-y-[calc((var(--title-entry)-1)*100%)]
                sm:-translate-y-full sm:flat:translate-y-0 sm:justify-center sm:pb-0
                sm:motion-safe:transition-transform sm:motion-safe:duration-600 sm:motion-safe:ease-in-out">
      <p lang="ja"
         class="max-sm:mb-1 max-sm:w-fit max-sm:border-b max-sm:border-rule max-sm:pb-0.5
                max-sm:text-[clamp(.75rem,7cqi,.875rem)] max-sm:text-muted-ink
                sm:w-[min(100%,40vw,45rem)] sm:border-b-4 sm:border-black/50 sm:text-[clamp(1.875rem,11cqi,4.5rem)]">ターゲット は</p>
      <p class="tracking-[-.025em] max-sm:text-[clamp(1rem,9cqi,1.3rem)] max-sm:text-ink
                sm:text-[clamp(1.5rem,10cqi,5.25rem)]">Full Stack Developer</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const store = useTestStore()
</script>
