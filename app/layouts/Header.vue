<template>
  <header
    ref="headerRef"
    class="
      sticky top-0 z-30 h-12 w-full bg-gray-300/20 shadow-md shadow-black/20 backdrop-blur-lg
      flat:bg-canvas flat:shadow-none motion-safe:transition-[translate,background-color,box-shadow] duration-600 ease-in-out
      [&.headroom--unpinned]:-translate-y-full [&.headroom--unpinned]:delay-100
      [&.headroom--pinned]:translate-y-0
    "
  >
    <div class="relative mx-auto flex h-full w-full max-w-site items-center">
      <!-- 平面模式的分隔线 -->
      <span aria-hidden="true" class="
        pointer-events-none absolute top-full left-1/2 h-0.5 w-[96%] -translate-x-1/2 -translate-y-32
        rounded-full bg-gray-300 flat:translate-y-0 motion-safe:transition-transform duration-600 ease-in-out
      "></span>
      <NuxtLink to="/" class="paper-focus mx-4 flex h-full w-36 items-center sm:w-44 lg:w-60 lg:justify-center lg:px-6">
        <img src="/img/blog-header.svg" alt="KIPPU Blog 首页" class="w-full">
      </NuxtLink>
    </div>
  </header>
</template>


<script setup lang="ts">
import Headroom from 'headroom.js'

const headerRef = ref<HTMLElement | null>(null)
let headroom: Headroom | undefined

onMounted(() => {
  if (!headerRef.value) return
  headroom = new Headroom(headerRef.value)
  headroom.init()
})
onBeforeUnmount(() => headroom?.destroy())
</script>
