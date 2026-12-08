<template>
    <div
    class="relative flex min-w-0 flex-col overflow-hidden bg-gray-50 shadow-lg
           transition-all duration-500 ease-in-out hover:scale-101 hover:shadow-xl"
    :class="ChengeStore.PlaneOrSolid ?
      'rounded-none shadow-black/0' : 'rounded-lg shadow-black/20'"
    @pointerenter="DescriptionOn"
    @pointermove="DescriptionOn"
    @pointerleave="MouseLeave">
        <a
          :href="video.url"
          :aria-description="video.description"
          target="_blank"
          rel="noopener noreferrer"
          class="flex min-h-22 flex-1 items-stretch lg:min-h-32
                 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500">
          <div class="relative w-1/3 shrink-0 overflow-hidden lg:w-5/14">
            <img
              :src="video.coverUrl || '/img/egusleep.png'"
              alt=""
              class="absolute inset-0 h-full w-full object-cover scale-110"
              referrerpolicy="no-referrer"
            />
          </div>
          <h2 class="min-w-0 self-center p-3 text-base leading-snug font-semibold wrap-anywhere text-gray-800
                     lg:px-4 lg:pt-0 lg:pb-4 lg:text-lg">
            {{ video.title }}
          </h2>
        </a>
        <details v-if="video.description" class="video-description border-t border-gray-200 px-3 text-sm text-gray-600">
          <summary class="content-center min-h-11 cursor-pointer">视频简介</summary>
          <p class="pb-3 whitespace-pre-line wrap-anywhere">{{ video.description }}</p>
        </details>

        <Teleport to="body">
            <div
                ref="tooltipRef"
                v-if="isDescriptionVisible"
                class="
                fixed z-50 px-4 pt-1 rounded-xl shadow-lg text-md text-gray-800 
                pointer-events-none max-w-[min(24rem,100vw)] wrap-anywhere line-clamp-8
                transition-opacity duration-100 
                bg-white/60 backdrop-blur-lg border border-white/30"
                :style="{ top: descriptionY + 'px', left: descriptionX + 'px', opacity: isTooltipReady ? 1 : 0 }"
            >
                {{ video.description }}
            </div>
        </Teleport>
    </div>
</template>

<script setup lang="ts">
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()

interface Video {
  id: string;
  title: string;
  description: string;
  coverUrl?: string;
  url?: string;
}

const props = defineProps<{
    video: Video
}>()

// 与标签元素绑定
const tooltipRef = ref<HTMLElement | null>(null)
// 控制简介盒子是否在DOM中
const isDescriptionVisible = ref(false)
// 控制简介盒子是否可见 (用于防止初次渲染闪烁)
const isTooltipReady = ref(false)
// 简介盒子的X坐标
const descriptionX = ref(0)
// 简介盒子的Y坐标
const descriptionY = ref(0)

// 鼠标离开时，隐藏并重置状态
const MouseLeave = () => {
    isDescriptionVisible.value = false;
    isTooltipReady.value = false;
}

// 移步操作，更新简介盒子的位置
const DescriptionOn = async (event: PointerEvent) => {
  if (!props.video.description || event.pointerType !== 'mouse'
      || !window.matchMedia('(width >= 64rem) and (hover: hover)').matches) {
    MouseLeave()
    return
  }
  // 加载简介盒子
  isDescriptionVisible.value = true;
  // 等待DOM更新
  await nextTick();

  const tooltipEl = tooltipRef.value;
  if (!tooltipEl) return;

  // 窗口大小和盒子大小
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const tooltipWidth = tooltipEl.offsetWidth;
  const tooltipHeight = tooltipEl.offsetHeight;
  const offset = 15; // 鼠标指针与提示框的间距

  // 鼠标在窗口的坐标加鼠标位移
  let newX = event.clientX + offset;
  let newY = event.clientY + offset;

  // 防溢出计算，如果提示框在鼠标右侧会超出屏幕宽度
  if (newX + tooltipWidth > viewportWidth) {
    // 就把它放到鼠标左侧
    newX = event.clientX - tooltipWidth - offset;
  }

  // 如果提示框在鼠标下方会超出屏幕高度
  if (newY + tooltipHeight > viewportHeight) {
    // 就把它放到鼠标上方
    newY = event.clientY - tooltipHeight - offset;
  }

  descriptionX.value = Math.max(0, newX);
  descriptionY.value = Math.max(0, newY);

  // 位置计算完毕，通过透明度设为可见
  isTooltipReady.value = true;
}
</script>

<style scoped>
@media (width >= 64rem) and (hover: hover) {
  .video-description {
    display: none;
  }
}
</style>
