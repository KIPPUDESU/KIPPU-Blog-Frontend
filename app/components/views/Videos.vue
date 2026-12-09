<template>
  <div ref="listRef" tabindex="-1" class="w-full min-w-0 scroll-mt-14 outline-none">
    <!-- 视频列表按内容区的宽度排成一至三列。 -->
    <div class="@container sm:p-5 lg:p-8">
      <Transition
        mode="out-in"
        enter-active-class="transition-[opacity,transform] duration-300 ease-[ease-out]"
        leave-active-class="transition-[opacity,transform] duration-300 ease-[ease-out]"
        :enter-from-class="isNextPage ? 'opacity-0 [transform:translateX(20px)]' : 'opacity-0 [transform:translateX(-20px)]'"
        :leave-to-class="isNextPage ? 'opacity-0 [transform:translateX(-20px)]' : 'opacity-0 [transform:translateX(20px)]'"
      >
        <div :key="PageNum" class="grid min-w-0 @min-[34rem]:grid-cols-2 @min-[34rem]:gap-x-5 @min-[34rem]:gap-y-7 @min-[62rem]:grid-cols-3">
          <!-- 加载时先按封面比例占位。 -->
          <template v-if="isVideosLoading">
            <VideoCardSkeleton v-for="n in MaxVideoCard" :key="`skel-${n}`" />
          </template>
          <template v-else>
            <VideoCard v-for="video in Videos" :key="video.id" :video="video" />
            <p v-if="!Videos.length" class="col-span-full py-8 text-center text-muted-ink">未能找到任何视频...</p>
          </template>
        </div>
      </Transition>
    </div>
    <!-- 分页按钮 -->
    <VideoPaginator
      :PageNum="PageNum"
      :has-next="!!haveNextPage?.length"
      @subPage="subPage"
      @addPage="addPage"
    />
  </div>
</template>

<script setup lang="ts">
interface Video {
  id: string;
  title: string;
  description: string;
  coverUrl: string | undefined;
  url: string;
}


// 动画
const listRef = ref<HTMLElement | null>(null)
const isNextPage = ref<boolean>(true)
const MaxVideoCard = 12
const PageNum = ref(0)

// 视频数据获取
const { data: videos, pending: isVideosLoading } =
// 去掉阻塞式加载确保加载动画可以显示
useAsyncData(
    `videos-page-${PageNum.value}`,
    async () => {
        const originalVideos = await queryCollection('videos')
            .limit(MaxVideoCard)
            .skip(PageNum.value * MaxVideoCard)
            .all()

        // 处理查询结果
        if (!originalVideos || originalVideos.length === 0) {
            return [];
        }
        // 得到一个 Promise 数组，交给 Promise.all 并行
        const videoDetails = await Promise.all(
          // 遍历原始视频列表：有 bvid 的发起 $fetch 请求，无 bvid 的返回 null
            originalVideos.map(video => video.bvid ? $fetch(`/api/bilibili/${video.bvid}`) : Promise.resolve(null))
        )

        // 返回最终处理好的数据
        return videoDetails.filter(Boolean);
    },
    // 页面变化重新执行上面的整个 async
    { watch: [PageNum] } 
)

// 过滤掉 null 值并显式说明处理后的数据一定是 Video
const Videos = computed(() => {
  if (!videos.value) return []
  return videos.value.filter((video): video is Video => !!video)
})

// 检测本页过后是否依旧有视频存在
const { data: haveNextPage, refresh: refreshHaveNextPage } =
await useAsyncData(
    `videos-haveNext-${PageNum.value}`,
    () => queryCollection('videos')
    .skip( (PageNum.value + 1 ) * MaxVideoCard )
    .limit(1)
    .select('title')
    .all(),
)

// 加减方法
function subPage() {
    if ( PageNum.value > 0 ) {
        PageNum.value--
        isNextPage.value = false
    }
}
function addPage() {
    // 数组长度大于零才启用
    if ( haveNextPage.value && haveNextPage.value.length > 0 ) {
        PageNum.value++
        isNextPage.value = true
    }
}

watch(PageNum, () => {
    listRef.value?.focus({ preventScroll: true })
    listRef.value?.scrollIntoView({ block: 'start' })
    refreshHaveNextPage()
})
</script>
