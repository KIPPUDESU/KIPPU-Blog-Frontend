<template>
  <!-- 歌单 -->
  <div class="
    grid w-full min-w-0 grid-cols-1 gap-3 p-3
    sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-1 lg:gap-6 lg:p-8
    motion-safe:animate-[fade-in_500ms_ease-out]">
    <SongCard v-for="song in songs" :key="song.id" :song="song" />
    <p v-if="!songs?.length" class="col-span-full text-center text-muted-ink">未能找到任何歌曲...</p>
  </div>
</template>

<script setup lang="ts">
const { data: songs } = await useAsyncData('songs-page-0', () => queryCollection('songs').limit(20).all())
</script>
