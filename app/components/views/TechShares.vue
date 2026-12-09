<template>
  <div class="repo-grid grid w-full min-w-0 grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-1 lg:gap-6 lg:p-8">
    <!-- 仓库卡片 -->
    <ShareCard v-for="share in shares" :key="share.id" :share="share" />
    <p v-if="!shares?.length" class="col-span-full mt-8 text-center text-gray-500">未能找到任何分享...</p>
  </div>
</template>

<script setup lang="ts">
const { data: shares } = await useAsyncData('shares-page-0', () =>
  queryCollection('shares').limit(20).all(),
)
</script>
