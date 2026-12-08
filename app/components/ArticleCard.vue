<template>
<NuxtLink :to="card.path" 
class="
transition-all duration-600 ease-in-out
min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400
lg:w-58 lg:h-72 lg:mt-6 lg:mx-4 lg:hover:scale-104 3xl:hover:scale-100 3xl:hover:-translate-y-1 ">
    <!-- 纯展示组件，只接收 props -->
    <!-- 外壳 -->
    <div 
    class="
    transition-all duration-500 ease-in-out
    flex items-center gap-3.5 w-full h-full py-3.5
    sm:flex-col sm:items-stretch sm:gap-3 sm:p-3 sm:ring-2
    lg:items-center lg:gap-0 lg:p-0 3xl:items-stretch 3xl:overflow-hidden 3xl:ring-1"
    :class="PlaneOrSolid ? 
    'bg-blue-50/0 hover:bg-blue-50 ring-gray-200' :
    'bg-pink-100/0 hover:bg-pink-100/40 ring-pink-200/50 sm:shadow-sm sm:shadow-black/20 sm:hover:shadow-pink-500/80 sm:rounded-lg 3xl:rounded-xl 3xl:hover:shadow-md 3xl:hover:shadow-pink-200/60'">
        <!-- 图片容器 -->
        <div 
            class="
            transition-all duration-500 ease-in-out group
            flex justify-center items-center overflow-hidden
            w-[clamp(5rem,25vw,7rem)] aspect-[4/3] shrink-0 ring-gray-200
            sm:w-full sm:aspect-[25/18] sm:ring-2
            lg:w-50 lg:h-36 lg:mx-4 lg:mt-5
            3xl:m-0 3xl:h-auto 3xl:w-full 3xl:aspect-[16/9] 3xl:rounded-none 3xl:ring-0"
            :class="PlaneOrSolid 
            ? 'rounded-none ring-gray-200' 
            : 'rounded-lg ring-pink-200/50'"
            >
            <img 
            class="
            transition-all duration-500 ease-in-out
            w-full max-lg:h-full max-lg:object-cover scale-105 group-hover:scale-110 3xl:h-full 3xl:object-cover 3xl:scale-100 3xl:group-hover:scale-105"
            :src="card.image" 
            alt="文章封面">
        </div>
        <!-- 文字 -->
        <div class="
        flex flex-1 min-w-0 flex-col gap-2 sm:gap-1 lg:flex-none lg:w-52 lg:h-26 lg:px-2 lg:mt-2 lg:justify-between lg:gap-0
        3xl:m-0 3xl:h-auto 3xl:w-full 3xl:flex-1 3xl:gap-3 3xl:px-5 3xl:py-4">
            <h2 class="w-full text-base leading-snug font-bold wrap-anywhere max-sm:text-balance text-gray-900/90 lg:h-22/40 lg:text-[18px] lg:leading-normal 3xl:h-auto 3xl:text-xl 3xl:leading-snug">{{ card.title }}</h2>
            <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 sm:contents 3xl:flex 3xl:gap-x-3">
                <span class="wrap-anywhere max-sm:text-xs font-medium text-slate-600 sm:mt-auto sm:text-[13px] sm:font-bold sm:text-gray-600/90 lg:mt-0 lg:flex lg:h-6 lg:items-center lg:text-[14px] 3xl:h-auto 3xl:font-medium">{{ card.classify }}</span>
                <time :datetime="card.date" class="text-xs text-slate-500 max-sm:border-l max-sm:border-slate-300 max-sm:pl-2.5 max-sm:whitespace-nowrap max-sm:tabular-nums sm:text-blue-600/80 lg:text-blue-300 lg:max-3xl:leading-normal 3xl:border-l 3xl:border-gray-300 3xl:pl-3 3xl:text-slate-500 3xl:tabular-nums">{{ card.date }}</time>
            </div>
        </div>
    </div>
</NuxtLink>
</template>

<script setup lang="ts">
// 定义接口
interface Card {
    title: string
    date: string
    image: string
    classify: string
    path: string
}

// 接收被父组件从 content 结构的数据
const props = defineProps<{
    // 自定义接口
    card: Card
    PlaneOrSolid: boolean
}>()
</script>
