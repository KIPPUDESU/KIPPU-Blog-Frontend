<template>
  <div
    class="grid w-full min-w-0 grid-cols-1 gap-3 p-3 transition-opacity duration-800 ease-in-out sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-1 lg:gap-6 lg:p-8"
    :class="isIre ? 'opacity-100' : 'opacity-0'"
  >
    <!-- 歌单列表 -->
    <SongCard
      v-for="song in songs"
      :key="song.id"
      :song="song"
    />
    <p v-if="!songs || songs.length === 0" class="col-span-full mt-8 text-center text-gray-500">
      未能找到任何歌曲...
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const isIre = ref(false)

onMounted(() => {
  setTimeout(() => {
    isIre.value = true
  },50)
})

const MaxSongCard = 20
const PageNum = ref(0)

const { data: songs, refresh: refreshSongs } =
await useAsyncData(
    `songs-page-${PageNum.value}`,
    () => queryCollection('songs')
    // .order('id', 'DESC')
    .limit(MaxSongCard)
    .skip( PageNum.value * MaxSongCard )
    .all(),
)

watch(PageNum, () => {
    refreshSongs()
    // songColors.value = {}
})

</script>