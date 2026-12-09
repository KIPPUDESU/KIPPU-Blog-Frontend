<script setup lang="ts">
useSeoMeta({
  title: 'KIPPU-Blog:（＞ ＜）こちらは切符です'
})

import { ref } from 'vue'

const nuxtApp = useNuxtApp()
const isLoading = ref(true)
const theme = useTestStore()
useHead(() => ({ htmlAttrs: { 'data-surface': theme.PlaneOrSolid ? 'flat' : 'solid' } }))

nuxtApp.hook('page:start', () => {
  isLoading.value = true;
})

nuxtApp.hook('page:finish', () => {
  // 在加载动画遮罩存在时，启动滚动，补全 app/router.options.ts 中被禁用的默认滚动行为
  // 延迟一点时间关闭，确保动画至少播放一小段时间   
      setTimeout(() => {
        window.scrollTo(0, 0);
        isLoading.value = false;
      }, 2000);
    })
</script>


<template>
  <div>
    <!-- 加载遮罩的淡入淡出 -->
    <Transition
      enter-active-class="transition-opacity duration-500 ease-[ease-in-out]"
      leave-active-class="transition-opacity duration-500 ease-[ease-in-out]"
      enter-from-class="opacity-0" leave-to-class="opacity-0">
      <TransitionCover v-show="isLoading" />
    </Transition>
    <NuxtLayout>
     <NuxtPage />
    </NuxtLayout>
  </div>
</template>
