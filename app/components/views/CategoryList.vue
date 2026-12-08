<template>
<div class="flex w-full min-w-0 justify-center items-center">
  <div class="w-full p-3 sm:p-5 lg:w-38/40 lg:p-0 lg:@container
    3xl:grid 3xl:grid-cols-[minmax(0,65rem)_minmax(0,1fr)] 3xl:items-start 3xl:gap-x-14 3xl:px-6 3xl:py-8">
    <div
    class="
    transition-all duration-800 ease-in-out
    grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4
    lg:mx-auto lg:flex lg:max-w-[64.5rem] lg:flex-wrap lg:justify-center lg:gap-0
    3xl:grid 3xl:max-w-[65rem] 3xl:grid-cols-3 3xl:gap-10 3xl:only:col-span-full"
    :class="isIre ? 'opacity-100' : 'opacity-0' "
    >
      <div
      v-for="(item, idx) in classify"
      :key="idx"
      class="
      transition-all duration-500 ease-in-out
      flex relative min-w-0 aspect-square items-center justify-center p-2 sm:p-3
      lg:w-74 lg:h-74 lg:m-6 lg:p-0 lg:@max-[64.5rem]:mx-4 3xl:m-0 3xl:h-auto 3xl:w-full
      shadow-lg lg:hover:scale-110 overflow-hidden group"
      :class="ChengeStore.PlaneOrSolid?
      'shadow-black/0 rounded-none' : 'shadow-black/20 rounded-lg' ">
        <!-- 图片 -->
        <img class="absolute inset-0 object-cover w-full h-full" :src="item.src" alt="">
        <!-- 颜色遮罩 -->
        <div
        class="
        transition-all duration-500 ease-in-out
        category-overlay absolute z-10 inset-0 backdrop-blur-[2px]
        group-hover:bg-black/20 group-hover:backdrop-blur-none"
        :class="[ item.overlaycolor ]"></div>
        <!-- x 线条 -->
        <div
        class="
        transition-all duration-500 ease-in-out
        absolute z-20 top-0 left-0
        transform rotate-45 origin-top-left
        bg-gray-300/20 w-120 h-[4px]
        group-hover:w-0"></div>
        <div
        class="
        transition-all duration-500 ease-in-out
        absolute z-20 top-0 right-0
        transform -rotate-45 origin-top-right
        bg-gray-300/20 w-120 h-[4px]
        group-hover:w-0"></div>
        <!-- 文字 -->
        <div
        class="
        transition-all duration-200 ease-in-out
        category-caption relative z-20 flex w-full flex-col gap-1 lg:absolute lg:w-18/20 lg:h-max lg:top-32 lg:gap-0
        justify-center items-center text-center bg-white/0
        lg:delay-300 group-hover:delay-0 lg:group-hover:top-24
        3xl:top-[calc(50%-1.25rem)] 3xl:group-hover:top-[calc(50%-3.25rem)]
        ">
        <span
        class="
      text-white text-xl sm:text-2xl lg:text-[26px]
        ">{{ item.name }}</span>
          <p
          class="
          transition-all duration-400 ease-in-out
          text-white text-[13px] leading-tight wrap-anywhere sm:text-sm lg:text-[16px] lg:leading-normal lg:text-white/0 lg:delay-300
          group-hover:delay-0 group-hover:text-gray-100">
          {{ item.pText }}
          </p>
        </div>
      </div>
    </div>

    <aside v-if="readingStatus !== 'error' && (readingStatus !== 'success' || readingGroups.length)"
      ref="readingShelf" aria-labelledby="category-reading-title"
      class="hidden min-w-0 border-l border-slate-300/70 pl-8 3xl:block">
      <h2 id="category-reading-title" class="text-xl font-semibold text-slate-800">分类选读</h2>
      <section v-for="group in readingGroups" :key="group.name" class="mt-6 border-t border-slate-200 pt-5">
        <h3 class="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <span aria-hidden="true" class="size-2.5 rounded-full ring-1 ring-black/10" :class="group.color"></span>
          {{ group.name }}
          <span class="ml-auto font-normal tabular-nums text-slate-500">{{ group.count }} 篇</span>
        </h3>
        <ul class="mt-2">
          <li v-for="post in group.posts" :key="post.path">
            <NuxtLink :to="post.path" class="group flex items-baseline justify-between gap-4 py-2 text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">
              <span class="min-w-0 leading-snug group-hover:text-blue-700 group-hover:underline underline-offset-4">{{ post.title }}</span>
              <time :datetime="post.date" class="shrink-0 font-mono text-xs text-slate-500">{{ post.date }}</time>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </aside>
  </div>
</div>
</template>

<script setup lang="ts">
// 全局状态管理
import { useTestStore } from '#imports'

// 把useTestStore存入ChengeStore
const ChengeStore = useTestStore()
const isIre = ref(false)

onMounted(() => {
  setTimeout(() => {
    isIre.value = true
  },50)
})

const classify = ref([
  { name: '技术', src: 'classIMG/1.jpg', overlaycolor: 'bg-fuchsia-400/50', pText:'Deep dives into code, systems, and ideas worth building.'},
  { name: '笔记', src: 'classIMG/2.png', overlaycolor: 'bg-blue-200/50', pText:'Quick scribbles, lasting knowledge—your brain’s bookmarks.'},
  { name: '动画', src: 'classIMG/3.png', overlaycolor: 'bg-cyan-300/50', pText:'Where sketches breathe and stories come alive on screen.'},
  { name: '随笔', src: 'classIMG/4.png', overlaycolor: 'bg-gray-800/50', pText:'Wandering thoughts stitched into poetic reflections. '},
  { name: '分享', src: 'classIMG/5.jpg', overlaycolor: 'bg-purple-400/50', pText:'Spontaneous pieces from life, ready to pass around. '},
  { name: '项目', src: 'classIMG/6.jpg', overlaycolor: 'bg-red-400/50', pText:'Experiments, journeys, and hands-on ideas in motion. '},
  { name: '面试', src: 'classIMG/7.jpg', overlaycolor: 'bg-gray-100/50', pText:'First impressions, tough questions, and lessons earned. '},
  { name: '见闻', src: 'classIMG/8.png', overlaycolor: 'bg-stone-400/50', pText:'Moments noticed, places seensnapshots of curiosity. '},
  { name: '杂文', src: 'classIMG/9.jpg', overlaycolor: 'bg-pink-300/50', pText:'Thoughts that stray, but somehow still belong.'},
])

const readingShelf = useTemplateRef<HTMLElement>('readingShelf')
const { data: readingGroups, status: readingStatus, execute: loadReading } = useAsyncData(
  'category-reading',
  async () => {
    const posts = await queryCollection('blog')
      .where('classify', 'IN', classify.value.map(category => category.name))
      .order('date', 'DESC').order('path', 'ASC')
      .select('path', 'title', 'date', 'classify').all()

    return classify.value.map(category => {
      const matches = posts.filter(post => post.classify === category.name)
      return { name: category.name, color: category.overlaycolor, count: matches.length, posts: matches.slice(0, 2) }
    }).filter(group => group.count > 0)
  },
  { immediate: false, default: () => [] },
)

// 选读栏只在大屏显示，首次进入视口时再读取文章。
let readingObserver: IntersectionObserver | undefined
onMounted(() => {
  if (!readingShelf.value) return
  readingObserver = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      readingObserver?.disconnect()
      void loadReading()
    }
  })
  readingObserver.observe(readingShelf.value)
})
onBeforeUnmount(() => readingObserver?.disconnect())
</script>
<style scoped>
@media (width < 64rem), (hover: none) {
  .category-overlay {
    background-image: linear-gradient(to top, rgb(0 0 0 / 65%), rgb(0 0 0 / 25%));
  }

  .category-caption {
    position: relative;
    top: auto;
  }

  .category-caption p {
    color: white;
  }
}
</style>
