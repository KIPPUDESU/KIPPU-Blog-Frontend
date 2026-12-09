<template>
  <main v-if="song" class="grid min-h-[calc(100svh-13rem)] place-items-center px-4 py-8 text-ink sm:py-12">
    <article class="paper-panel w-full max-w-3xl px-5 py-6 sm:p-8">
      <header class="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
        <!-- 歌曲封面 -->
        <SongCover :src="song.image" sizes="(max-width: 639px) 164px, 192px"
          class="size-41 self-center sm:size-48" />
        <!-- 歌名、歌手和曲风 -->
        <div class="min-w-0 flex-1">
          <h1 class="text-2xl leading-tight font-bold wrap-anywhere sm:text-4xl">{{ song.title }}</h1>
          <dl class="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 border-t border-rule pt-4 text-sm sm:text-base">
            <dt class="text-muted-ink">歌手</dt>
            <dd class="wrap-anywhere">{{ song.vocalist }}</dd>
            <template v-if="song.classify">
              <dt class="text-muted-ink">曲风</dt>
              <dd class="wrap-anywhere">{{ song.classify }}</dd>
            </template>
          </dl>
        </div>
      </header>
      <ContentRenderer v-if="song.body.value.length" :value="song" class="prose mt-6 max-w-none border-t border-rule pt-6 wrap-anywhere" />
    </article>
  </main>
</template>

<script setup lang="ts">
definePageMeta({
  path: '/songs/:slug(.*)+',
  alias: '/Song/:slug(.*)+',
  key: route => route.path,
})

const route = useRoute()
const slug = [route.params.slug].flat().join('/')
// 部分非拉丁文件名的自动 path 只有 /songs，卡片会使用保留原文的 stem。
const { data: song, error } = await useAsyncData(`song:${slug}`, () =>
  queryCollection('songs').orWhere(query =>
    query.where('path', '=', `/songs/${slug}`).where('stem', '=', `songs/${slug}`),
  ).first(),
)
if (error.value) throw error.value
if (!song.value) throw createError({ statusCode: 404, statusMessage: 'Song not found', fatal: true })

useSeoMeta({ title: () => song.value?.title })
</script>
