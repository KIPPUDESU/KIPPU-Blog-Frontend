<template>
  <header
    ref="headerRef"
    class="sticky top-0 z-30 h-12 w-full shadow-md backdrop-blur-lg transition-all duration-600 ease-linear"
    :class="ChengeStore.PlaneOrSolid ? 'bg-gray-100 shadow-black/0' : 'bg-gray-300/20 shadow-black/20'"
  >
    <div class="relative mx-auto flex h-full w-full max-w-site items-center">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute left-1/2 z-30 h-0.5 w-96/100 -translate-x-1/2 rounded-2xl bg-gray-300 transition-all duration-600 ease-linear"
        :class="ChengeStore.PlaneOrSolid ? 'top-12' : '-top-20'"
      ></div>
      <NuxtLink to="/" class="mx-4 flex h-full w-36 items-center sm:w-44 lg:w-60 lg:justify-center lg:px-6">
        <img src="/img/blog-header.svg" alt="KIPPU Blog 首页" class="w-full">
      </NuxtLink>
    </div>
  </header>
</template>


<script setup lang="ts">
import Headroom from 'headroom.js'

// 全局
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()

// 创建一个 ref 来引用 header 元素
const headerRef = ref<HTMLElement | null>(null)

onMounted(() => {
  // onMounted 中的代码保证只在客户端执行
  if (headerRef.value) {
    const headroom = new Headroom(headerRef.value, {
      // 一些配置项

    });
    headroom.init();
  }
})
</script>

<style scoped>
.headroom--unpinned {
  transform: translateY(-100%);
  transition-delay: 0.1s;
}

.headroom--pinned {
  transform: translateY(0);
}
</style>