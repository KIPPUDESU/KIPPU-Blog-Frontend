<template>
  <NuxtLink
    :to="songHref"
    class="
      paper-focus relative flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-(--paper-radius) p-3
      text-[color:var(--song-ink,var(--color-ink))] shadow-[0_6px_14px_-5px_rgb(31_41_55_/_0.24)] flat:shadow-none
      max-lg:before:absolute max-lg:before:inset-0 max-lg:before:bg-linear-to-r/srgb
      max-lg:before:from-white/10 max-lg:before:via-white/70 max-lg:before:to-white/90
      lg:min-h-32 lg:gap-4 lg:p-4
      motion-safe:transition-[scale,border-radius,box-shadow] motion-safe:duration-400 motion-safe:ease-[ease] motion-safe:hover:scale-101"
    :class="color ? 'bg-paper' : 'bg-gray-200'"
    :style="songStyle"
  >
    <!-- 加载封面主色时的扫光 -->
    <div
      v-if="!color" aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent
        motion-safe:animate-[shimmer_1.5s_infinite]"
    ></div>

    <!-- 封面图片 -->
    <SongCover
      :src="song.image" loading="lazy"
      sizes="(max-width: 639px) 68px, (max-width: 1023px) 80px, 96px"
      class="relative size-17 sm:size-20 lg:size-24"
      @ready="sampleCover"
    />

    <!-- 歌曲信息 -->
    <div class="relative min-w-0 flex-1 wrap-anywhere max-lg:text-gray-800">
      <h2 class="text-base leading-snug font-semibold sm:text-lg lg:text-xl">{{ song.title }}</h2>
      <p class="mt-1 text-sm leading-snug opacity-88 lg:text-base">歌手: {{ song.vocalist }}</p>
      <p v-if="song.classify" class="mt-1 text-xs leading-snug opacity-78 lg:text-sm">曲风: {{ song.classify }}</p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
interface Song {
  title: string
  vocalist: string
  image?: string
  classify?: string
  path: string
  stem: string
}

const props = defineProps<{ song: Song }>()
const songHref = computed(() => props.song.path === '/songs'
  ? `/songs/${encodeURIComponent(props.song.stem.slice('songs/'.length))}`
  : props.song.path)

const color = ref('')
let sampledUrl: string | undefined
watch(() => props.song.image, () => {
  color.value = ''
  sampledUrl = undefined
})

async function sampleCover(url: string) {
  if (url === sampledUrl) return
  sampledUrl = url
  let nextColor = '#808080'
  if (url) {
    try {
      const result = await $fetch<{ color?: string }>('/api/get-color', { query: { imageUrl: url } })
      if (result.color && /^#[0-9a-f]{6}$/i.test(result.color)) nextColor = result.color
    } catch {
      // 取色服务不可用时，使用原设计的灰色渐变。
    }
  }
  if (sampledUrl === url) color.value = nextColor
}

const songStyle = computed(() => {
  if (!color.value) return
  const rgb = [1, 3, 5].map(i => Number.parseInt(color.value.slice(i, i + 2), 16))
  const shade = rgb.map(channel => Math.max(0, channel - 60))
  // 按文字区域的亮度选取深浅字色，封面主色及原版 135° 渐变不受影响。
  const weights = [0.2126, 0.7152, 0.0722]
  const luminance = rgb.reduce((sum, channel, i) => {
    const value = (0.85 * (channel * 0.75 + shade[i]! * 0.25) + 0.15 * 255) / 255
    return sum + weights[i]! * (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  }, 0)
  return {
    backgroundImage: `linear-gradient(135deg, ${color.value}d9, rgb(${shade.join(' ')} / 85%))`,
    '--song-ink': luminance < 0.19 ? 'white' : 'var(--color-gray-900)',
  }
})
</script>
