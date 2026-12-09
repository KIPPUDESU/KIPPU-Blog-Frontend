<template>
  <!-- 同一首歌在列表和详情页按各自的显示宽度加载封面。 -->
  <img
    v-if="cover" ref="image"
    :src="cover" :srcset="sources" :sizes="sources ? sizes : undefined" :loading="loading"
    alt="" class="shrink-0 rounded-(--paper-radius) object-cover"
    @load="ready" @error="onError"
  >
</template>

<script setup lang="ts">
const props = defineProps<{ src?: string, sizes: string, loading?: 'lazy' | 'eager' }>()
const emit = defineEmits<{ ready: [url: string] }>()
const fallback = '/img/egusleep.png'
const image = useTemplateRef<HTMLImageElement>('image')
const cover = ref('')
const useOriginalSize = ref(false)

watch(() => props.src, src => {
  cover.value = src?.trim() || fallback
  useOriginalSize.value = false
}, { immediate: true })

const sources = computed(() => {
  // 原有网易云地址包含 130px 的缩略图尺寸，支持按实际显示宽度加载。
  if (useOriginalSize.value || !/^https:\/\/p\d+\.music\.126\.net\/.+\?param=130y130$/.test(cover.value)) return
  return [130, 260, 520].map(size => `${cover.value.replace(/130y130$/, `${size}y${size}`)} ${size}w`).join(', ')
})

function ready() {
  if (image.value) emit('ready', image.value.src)
}

function onError() {
  if (sources.value && image.value?.currentSrc !== image.value?.src) {
    useOriginalSize.value = true
    return
  }
  if (cover.value === fallback) {
    cover.value = ''
    emit('ready', '')
  } else {
    cover.value = fallback
  }
}

onMounted(() => {
  // SSR 直达时，缓存图片可能在 Vue 接管之前就已加载或失败。
  if (image.value?.complete) {
    if (image.value.naturalWidth) ready()
    else onError()
  }
})
</script>
