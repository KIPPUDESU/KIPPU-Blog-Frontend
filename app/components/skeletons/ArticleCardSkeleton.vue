<template>
  <div class="relative flex items-center gap-3.5 min-w-0 py-3.5 overflow-hidden sm:flex-col sm:items-stretch sm:gap-3 sm:rounded-lg sm:p-3 sm:ring-2 sm:ring-gray-200 lg:block lg:mx-4 lg:mt-6 lg:w-58 lg:h-72 lg:p-1 3xl:rounded-xl 3xl:p-0 3xl:ring-1">
    
    <!-- 骨架 -->
    <div class="w-[clamp(5rem,25vw,7rem)] aspect-[4/3] shrink-0 rounded-md sm:w-full sm:aspect-[25/18] lg:w-50 lg:h-36 lg:mx-auto lg:mt-4 3xl:m-0 3xl:h-auto 3xl:w-full 3xl:aspect-[16/9] 3xl:rounded-none bg-gray-200"></div> <!-- Image -->
    <div class="grid min-w-0 flex-1 grid-cols-[auto_1fr] items-baseline gap-2.5 sm:block lg:px-2 lg:mt-2 3xl:m-0 3xl:grid 3xl:items-center 3xl:gap-x-3 3xl:gap-y-3 3xl:px-5 3xl:py-4">
        <div class="col-span-2 h-5 w-full sm:mt-2 3xl:mt-0 3xl:h-12 rounded-md bg-gray-200"></div> <!-- Title -->
        <div class="h-3 w-7 sm:h-4 sm:w-1/2 sm:mt-3 3xl:mt-0 3xl:w-9 rounded-md bg-gray-200"></div> <!-- Classify -->
        <div class="h-3 w-16 sm:w-1/3 sm:mt-2 3xl:mt-0 3xl:w-20 rounded-md bg-gray-200"></div> <!-- Date -->
    </div>


    <!-- 微光 -->
    <div class="absolute top-0 left-0 w-full h-full 
                bg-gradient-to-r from-transparent via-white/50 to-transparent 
                animate-[shimmer_1.5s_infinite]">
    </div>
  </div>
</template>

<script setup lang="ts">
// 这是一个纯展示性组件，不需要脚本逻辑。
</script>

<style>
/* 使渐变光效从左到右移动。 */
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}
</style>
