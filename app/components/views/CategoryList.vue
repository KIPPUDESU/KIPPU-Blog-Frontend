<template>
<div class="flex w-full min-w-0 justify-center items-center">
  <div class="w-full py-3 sm:p-5 lg:w-38/40 lg:p-0 lg:@container
    3xl:grid 3xl:grid-cols-[minmax(0,65rem)_minmax(0,1fr)] 3xl:items-start 3xl:gap-x-14 3xl:px-6 3xl:py-8">
    <!-- 手机上的分类一张占一行 -->
    <div
    class="
    transition-all duration-800 ease-in-out
    grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4
    lg:mx-auto lg:flex lg:max-w-[64.5rem] lg:flex-wrap lg:justify-center lg:gap-0
    3xl:grid 3xl:max-w-[65rem] 3xl:grid-cols-3 3xl:gap-10 3xl:only:col-span-full"
    :class="isIre ? 'opacity-100' : 'opacity-0' "
    >
      <div
      v-for="(item, idx) in classify"
      :key="idx"
      class="
      transition-all duration-500 ease-in-out
      flex relative min-w-0 aspect-[3/1] items-center justify-center px-4 py-2 sm:aspect-square sm:p-3
      lg:w-74 lg:h-74 lg:m-6 lg:p-0 lg:@max-[64.5rem]:mx-4 3xl:m-0 3xl:h-auto 3xl:w-full
      group overflow-hidden rounded-(--paper-radius) shadow-(--paper-shadow) flat:shadow-black/0 lg:hover:scale-105">
        <!-- 横卡按每张立绘的脸部位置取景 -->
        <img class="absolute inset-0 object-cover w-full h-full" :class="item.mobileFocus" :src="item.src" alt="">
        <!-- 颜色遮罩 -->
        <div
        class="
        transition-all duration-500 ease-in-out
        absolute inset-0 z-10 backdrop-blur-[2px]
        bg-[linear-gradient(rgb(0_0_0/25%),rgb(0_0_0/65%))]
        desktop-hover:bg-[linear-gradient(transparent_15%,rgb(34_32_48/0.22))]
        group-hover:bg-black/15 group-hover:backdrop-blur-none"
        :class="[ item.overlaycolor ]"></div>
        <!-- x 线条 -->
        <div
        class="
        transition-all duration-500 ease-in-out
        absolute z-20 top-0 left-0
        transform rotate-[atan(1/3)] origin-top-left sm:rotate-45
        bg-gray-300/20 w-[106%] h-[3px] sm:w-120 sm:h-1
        group-hover:w-0"></div>
        <div
        class="
        transition-all duration-500 ease-in-out
        absolute z-20 top-0 right-0
        transform -rotate-[atan(1/3)] origin-top-right sm:-rotate-45
        bg-gray-300/20 w-[106%] h-[3px] sm:w-120 sm:h-1
        group-hover:w-0"></div>
        <!-- 文字 -->
        <div
        class="
        transition-all duration-200 ease-in-out
        relative z-20 flex w-full flex-col gap-1 lg:w-18/20 lg:h-max lg:gap-0
        desktop-hover:absolute desktop-hover:top-32
        justify-center items-center text-center bg-white/0
        lg:delay-300 group-hover:delay-0 lg:group-hover:top-24
        3xl:desktop-hover:top-[calc(50%-1.25rem)] 3xl:group-hover:top-[calc(50%-3.25rem)]
        ">
        <span
        class="
      text-xl font-[650] tracking-[0.12em] text-white text-shadow-[0_1px_4px_rgb(21_26_45/0.8)] sm:text-2xl lg:text-[26px]
        ">{{ item.name }}</span>
          <p
          class="
          transition-all duration-400 ease-in-out
          text-white text-[13px] leading-tight wrap-anywhere max-sm:max-w-[36ch] max-sm:text-balance sm:text-sm lg:text-[16px] lg:leading-normal desktop-hover:text-white/0 lg:delay-300
          text-shadow-[0_1px_4px_rgb(21_26_45/0.8)] desktop-hover:text-shadow-none
          lg:group-hover:text-shadow-[0_1px_4px_rgb(21_26_45/0.8)]
          group-hover:delay-0 lg:group-hover:text-gray-100">
          {{ item.pText }}
          </p>
        </div>
      </div>
    </div>

    <!-- 大屏右侧按分类展示最近文章 -->
    <aside v-if="readingStatus !== 'error' && (readingStatus !== 'success' || readingGroups.length)"
      ref="readingShelf" aria-labelledby="category-reading-title"
      class="hidden min-w-0 border-l border-rule pl-8 3xl:block">
      <h2 id="category-reading-title" class="text-xl font-semibold text-ink">分类选读</h2>
      <section v-for="group in readingGroups" :key="group.name" class="mt-6 border-t border-rule/70 pt-5">
        <h3 class="flex items-center gap-2 text-sm font-semibold text-ink">
          <span aria-hidden="true" class="size-2.5 rounded-full ring-1 ring-black/10" :class="group.color"></span>
          {{ group.name }}
          <span class="ml-auto font-normal tabular-nums text-muted-ink">{{ group.count }} 篇</span>
        </h3>
        <ul class="mt-2">
          <li v-for="post in group.posts" :key="post.path">
            <NuxtLink :to="post.path" class="group flex items-baseline justify-between gap-4 py-2 text-ink paper-focus">
              <span class="min-w-0 leading-snug group-hover:text-action-ink group-hover:underline underline-offset-4">{{ post.title }}</span>
              <time :datetime="post.date" class="shrink-0 font-mono text-xs text-muted-ink">{{ post.date }}</time>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </aside>
  </div>
</div>
</template>

<script setup lang="ts">
const isIre = ref(false)

onMounted(() => {
  setTimeout(() => {
    isIre.value = true
  },50)
})

const classify = ref([
  { name: '技术', src: 'classIMG/1.jpg', overlaycolor: 'bg-rose-300/40', pText:'Deep dives into code, systems, and ideas worth building.'},
  { name: '笔记', src: 'classIMG/2.png', mobileFocus: 'max-sm:object-[center_36%]', overlaycolor: 'bg-sky/50', pText:'Quick scribbles, lasting knowledge—your brain’s bookmarks.'},
  { name: '动画', src: 'classIMG/3.png', mobileFocus: 'max-sm:object-[center_33%]', overlaycolor: 'bg-blue-300/40', pText:'Where sketches breathe and stories come alive on screen.'},
  { name: '随笔', src: 'classIMG/4.png', mobileFocus: 'max-sm:object-[center_10%]', overlaycolor: 'bg-slate-700/40', pText:'Wandering thoughts stitched into poetic reflections. '},
  { name: '分享', src: 'classIMG/5.jpg', mobileFocus: 'max-sm:object-[center_27%]', overlaycolor: 'bg-violet-200/45', pText:'Spontaneous pieces from life, ready to pass around. '},
  { name: '项目', src: 'classIMG/6.jpg', mobileFocus: 'max-sm:object-[center_27%]', overlaycolor: 'bg-sakura/50', pText:'Experiments, journeys, and hands-on ideas in motion. '},
  { name: '面试', src: 'classIMG/7.jpg', mobileFocus: 'max-sm:object-[center_17%]', overlaycolor: 'bg-slate-300/45', pText:'First impressions, tough questions, and lessons earned. '},
  { name: '见闻', src: 'classIMG/8.png', mobileFocus: 'max-sm:object-[center_32%]', overlaycolor: 'bg-stone-300/45', pText:'Moments noticed, places seensnapshots of curiosity. '},
  { name: '杂文', src: 'classIMG/9.jpg', overlaycolor: 'bg-pink-200/50', pText:'Thoughts that stray, but somehow still belong.'},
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
