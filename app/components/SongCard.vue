<template>
    <NuxtLink :to="song.path"
    class="
    transition-all duration-500 ease-in-out
    flex relative items-center gap-3 p-3 w-full min-w-0 lg:h-32 lg:gap-4 lg:p-4
    max-lg:before:absolute max-lg:before:inset-0 max-lg:before:bg-linear-to-r max-lg:before:from-white/10 max-lg:before:via-white/70 max-lg:before:to-white/90
    hover:scale-101 cursor-pointer
    shadow-lg hover:shadow-xl overflow-hidden"
     :style="{ background: !isColorLoading ? getGradientBackground(song.id) : '' }"
     :class="[
        isColorLoading ? 'bg-gray-200' : '',
        ChengeStore.PlaneOrSolid ? 
        'rounded-none shadow-black/0' : 'rounded-lg shadow-black/20' 
     ]">
        <!-- Shimmer Layer -->
        <div v-if="isColorLoading" class="absolute top-0 left-0 w-full h-full
                    bg-gradient-to-r from-transparent via-white/50 to-transparent
                    animate-[shimmer_1.5s_infinite]">
        </div>

        <!-- 封面图片 -->
        <img
          :src="song.image?.trim() || fallbackCover"
          alt=""
          class="relative size-17 shrink-0 object-cover rounded-lg sm:size-20 lg:size-auto lg:h-full"
          @load="fetchDominantColor($event, song)"
          @error="useFallbackCover"
          />
        <!-- 歌曲信息 -->
        <div class="relative flex min-w-0 flex-col flex-grow wrap-anywhere">
          <h2 
          class="text-base leading-snug sm:text-lg lg:text-xl font-semibold text-gray-800">
            {{ song.title }}
          </h2>
          <p 
          class="text-sm text-gray-700 mt-1 lg:text-base lg:text-gray-600">
            歌手: {{ song.vocalist }}
          </p>
          <p 
          v-if="song.classify" 
          class="text-xs text-gray-600 mt-1 lg:text-sm lg:text-gray-400">
            曲风: {{ song.classify }}
          </p>
        </div>
    </NuxtLink>
</template>


<script setup lang="ts">
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()
const fallbackCover = '/img/egusleep.png'

interface Song {
  id: string;
  title: string;
  vocalist: string;
  image?: string;
  classify?: string;
  path: string;
}

const props = defineProps<{
    song: Song
}>()

// 判断颜色是否正在加载
const isColorLoading = computed(() => !songColors.value[props.song.id]);

// 使用一个响应式对象来存储每首歌的颜色, 键是 song.id
const songColors = ref<Record<string, string>>({})

function useFallbackCover(event: Event) {
  const image = event.target as HTMLImageElement
  if (image.getAttribute('src') !== fallbackCover) {
    image.src = fallbackCover
  } else {
    songColors.value[props.song.id] = '#808080'
  }
}

// 函数：当图片加载完成时触发，调用 API 获取颜色
async function fetchDominantColor(event: Event, song: any) {
  const imageUrl = (event.target as HTMLImageElement).src
 
  if (imageUrl && !songColors.value[song.id]) {
    try {
      const response = await $fetch(`/api/get-color?imageUrl=${encodeURIComponent(imageUrl)}`)
      
      if (response && 'color' in response && typeof response.color === 'string') {
        songColors.value[song.id] = response.color
      } else {
        songColors.value[song.id] = '#808080'
      }
    } catch (error) {
      console.error('Failed to fetch dominant color:', error)
      songColors.value[song.id] = '#808080'
    }
  }
}

// 函数：根据歌曲 ID 获取渐变背景样式
function getGradientBackground(songId: string): string {
  const key = songId || 'default'
  const color = songColors.value[key] || '#808080'
  const endColor = adjustColor(color, -60)
  const alpha = 0.85 
  const alphaHex = Math.round(alpha * 255).toString(16).padStart(2, '0')
  return `linear-gradient(135deg, ${color}${alphaHex}, ${endColor}${alphaHex})`
}

// 辅助函数：微调颜色
function adjustColor(color: string, amount: number): string {
  let usePound = false
  if (color[0] === '#') {
    color = color.slice(1)
    usePound = true
   }
   if(/[^0-9a-f]/i.test(color)) return '#808080';
   const num = parseInt(color, 16)
   if(isNaN(num)) return '#808080';
   let r = (num >> 16) + amount
   if (r > 255) r = 255
   else if (r < 0) r = 0
   let b = ((num >> 8) & 0x00FF) + amount
   if (b > 255) b = 255
   else if (b < 0) b = 0
   let g = (num & 0x0000FF) + amount
   if (g > 255) g = 255
   else if (g < 0) g = 0
   const result = (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0')
   return (usePound ? '#' : '') + result
 }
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