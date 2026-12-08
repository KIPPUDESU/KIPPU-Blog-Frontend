<template>
  <div
    class="grid w-full min-w-0 grid-cols-1 gap-3 p-3 transition-opacity duration-800 ease-in-out sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-1 lg:gap-6 lg:p-8"
    :class="isIre ? 'opacity-100' : 'opacity-0'"
  >
    <!-- 分享列表 -->
    <ShareCard
      v-for="share in shares"
      :key="share.id"
      :share="share"
    />
    <p v-if="!shares || shares.length === 0" class="col-span-full mt-8 text-center text-gray-500">
      未能找到任何分享...
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const isIre = ref(false)

onMounted(() => {
  setTimeout(() => {
    isIre.value = true
  },50)
})

const MaxShareCard = 20
const PageNum = ref(0)

const { data: shares, refresh: refreshShares } = 
await useAsyncData(
    `shares-page-${PageNum.value}`,
    () => queryCollection('shares')
    .limit(MaxShareCard)
    .skip( PageNum.value * MaxShareCard )
    .all()
)

watch(PageNum, () => {
    refreshShares()
})
</script>

