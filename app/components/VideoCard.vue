<template>
  <article
    class="
      relative grid min-w-0 grid-cols-[minmax(6.25rem,35%)_minmax(0,1fr)] items-start gap-[0.8rem]
      border-b border-rule/65 py-4 last:border-b-0
      @min-[34rem]:grid-cols-1 @min-[34rem]:content-start @min-[34rem]:gap-[0.6rem]
      @min-[34rem]:border-b-0 @min-[34rem]:py-0"
    @pointerenter="DescriptionOn"
    @pointermove="DescriptionOn"
    @pointerleave="MouseLeave"
  >
    <!-- 视频封面 -->
    <img
      :src="video.coverUrl || '/img/egusleep.png'"
      alt=""
      loading="lazy"
      class="aspect-video w-full rounded-(--paper-radius) bg-canvas object-cover
        motion-safe:transition-[border-radius] motion-safe:duration-400 motion-safe:ease-[ease]"
      referrerpolicy="no-referrer"
    />
    <!-- 标题链接铺满卡片，简介可点按展开。 -->
    <div class="min-w-0">
      <h2 class="text-base leading-snug font-semibold wrap-anywhere text-ink">
        <a
          :href="video.url"
          :aria-description="video.description"
          target="_blank"
          rel="noopener noreferrer"
          class="paper-focus underline-offset-4 after:absolute after:inset-0
            hover:text-action-ink hover:underline focus-visible:underline"
        >{{ video.title }}</a>
      </h2>
      <details v-if="video.description" class="mt-0.5 text-sm text-muted-ink desktop-hover:hidden">
        <summary class="paper-focus relative w-fit min-h-9 cursor-pointer content-center py-2 text-xs font-medium text-action-ink">视频简介</summary>
        <p class="relative pb-2 leading-relaxed whitespace-pre-line wrap-anywhere">{{ video.description }}</p>
      </details>
    </div>
    <!-- 桌面悬停时，简介跟随鼠标显示。 -->
    <Teleport to="body">
      <div
        v-if="isDescriptionVisible"
        ref="tooltipRef"
        class="paper-card pointer-events-none fixed z-50 line-clamp-8 max-w-[min(24rem,100vw)]
          bg-paper px-4 py-2 text-sm leading-relaxed wrap-anywhere text-ink"
        :style="{ top: descriptionY + 'px', left: descriptionX + 'px', opacity: isTooltipReady ? 1 : 0 }"
      >{{ video.description }}</div>
    </Teleport>
  </article>
</template>

<script setup lang="ts">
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
