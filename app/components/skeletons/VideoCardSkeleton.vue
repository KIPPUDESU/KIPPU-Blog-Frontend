<template>
  <div
    aria-hidden="true"
    class="grid grid-cols-[minmax(6.25rem,35%)_minmax(0,1fr)] gap-[0.8rem] py-4
      @min-[34rem]:block @min-[34rem]:py-0"
  >
    <!-- 封面占位和扫光 -->
    <div class="relative aspect-video w-full overflow-hidden rounded-(--paper-radius) bg-gray-200">
      <div class="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent
        motion-safe:animate-[shimmer_1.5s_infinite]"></div>
    </div>
    <!-- 视频标题占位 -->
    <span class="mt-1 block h-3 w-4/5 rounded bg-rule/50"></span>
  </div>
</template>
