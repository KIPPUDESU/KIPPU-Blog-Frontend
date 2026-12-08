<template>
<div
    v-if="totalCount !== null && totalCount > batchSize"
    role="group"
    aria-label="文章列表操作"
    class="w-full pb-1 sm:hidden"
>
    <div aria-hidden="true" class="h-0.5 overflow-hidden rounded-full bg-slate-200">
        <div class="h-full bg-[#91889f] motion-safe:transition-[width] motion-safe:duration-300"
            :style="{ width: `${shownCount / totalCount * 100}%` }"></div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4">
        <div role="status" aria-atomic="true">
            <p class="text-xs font-medium text-slate-600">{{ error ? '加载失败' : '已展开文章' }}</p>
            <p aria-hidden="true" class="mt-0.5 flex items-baseline gap-1.5 text-slate-600 tabular-nums">
                <strong class="text-[1.625rem] leading-none font-semibold tracking-tight text-slate-800">{{ shownCount }}</strong>
                <span class="text-sm">/ {{ totalCount }} 篇</span>
            </p>
            <span class="sr-only">{{ shownCount }} 篇，共 {{ totalCount }} 篇</span>
        </div>
        <button
            v-if="hasNext"
            type="button"
            :aria-disabled="loading"
            class="flex min-h-11 items-center justify-center gap-3 px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 aria-disabled:cursor-wait"
            :class="store.PlaneOrSolid
                ? 'bg-slate-200 text-slate-800 active:bg-slate-300'
                : 'rounded-xl bg-[#4c4864] text-white hover:bg-[#403d55] active:bg-[#343249]'"
            @click="!loading && emit('load-more')"
        >
            {{ loading ? '加载中…' : error ? '重新加载' : `再看 ${nextCount} 篇` }}
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-4">
                <path d="M12 4v15m-6-6 6 6 6-6" />
            </svg>
        </button>
        <button
            v-else
            type="button"
            class="flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            @click="emit('back-to-start')"
        >
            回到列表开头
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-4">
                <path d="M12 20V5m-6 6 6-6 6 6" />
            </svg>
        </button>
    </div>
</div>

<!-- 分页按钮 -->
<nav aria-label="文章分页"
class="
relative hidden w-full max-w-[96rem] justify-center sm:flex">
    <div 
    class="
    transition-all duration-600 ease-in-out
    flex w-full items-center justify-between gap-2 px-6 py-3 lg:gap-6 lg:px-10 lg:py-4"
    >
        <!-- 左 -->
        <div 
        class="
        transition-all duration-500 ease-in-out
        relative flex min-w-0 max-w-56 h-11 justify-self-start sm:flex-1 lg:flex-initial lg:w-56 lg:h-12
        lg:hover:w-54 lg:hover:h-13">
            <button 
            type="button" :disabled="PageNum === 0 || loading" @click="$emit('subPage')"
            class="
            transition-all duration-500 ease-in-out
            flex flex-nowrap w-full h-full
            items-center justify-center 
            text-sm sm:text-base lg:text-[18px] text-pink-700 lg:text-pink-300 font-bold bg-white
            hover:bg-pink-50 hover:ring-pink-300 lg:hover:text-[20px] hover:text-pink-500 hover:shadow-lg
            cursor-pointer disabled:cursor-default max-lg:disabled:opacity-55
            gap-1.5 sm:gap-3 lg:gap-4 lg:hover:gap-6
            ring-2 lg:ring-4 ring-pink-200"
            :class="store.PlaneOrSolid?
            'shadow-none rounded-none' : 
            'shadow-md rounded-lg'">
                <!-- ← ← ← -->
                <svg 
                xmlns="http://www.w3.org/2000/svg" 
                xmlns:xlink="http://www.w3.org/1999/xlink" 
                viewBox="0 0 256 512"
                class="w-2 sm:w-3">
                    <path d="M31.7 239l136-136c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9L127.9 256l96.4 96.4c9.4 9.4 9.4 24.6 0 33.9L201.7 409c-9.4 9.4-24.6 9.4-33.9 0l-136-136c-9.5-9.4-9.5-24.6-.1-34z" fill="currentColor">
                    </path>
                </svg>
            上一页</button>
        </div>
        <div class="flex h-20 w-16 shrink-0 justify-center lg:h-24 lg:w-auto">
            <img class="h-full w-auto object-contain" loading="lazy" width="1373" height="578" src="/img/egutenshi.png" alt="">
        </div>
        <!-- 右 -->
        <div 
        class="
        transition-all duration-500 ease-in-out
        relative flex min-w-0 max-w-56 h-11 justify-self-end sm:flex-1 lg:flex-initial lg:w-56 lg:h-12
        lg:hover:w-54 lg:hover:h-13">
            <button 
            type="button" :disabled="!hasNext || loading" @click="$emit('addPage')"
            class="
            transition-all duration-500 ease-in-out
            flex flex-nowrap w-full h-full
            items-center justify-center 
            text-sm sm:text-base lg:text-[18px] text-pink-700 lg:text-pink-300 font-bold bg-white
            hover:bg-pink-50 hover:ring-pink-300 lg:hover:text-[20px] hover:text-pink-500 hover:shadow-lg
            cursor-pointer disabled:cursor-default max-lg:disabled:opacity-55
            gap-1.5 sm:gap-3 lg:gap-4 lg:hover:gap-6
            ring-2 lg:ring-4 ring-pink-200"
            :class="store.PlaneOrSolid?
            'shadow-none rounded-none' : 
            'shadow-md rounded-lg'">
            {{ error ? '重试下一页' : '下一页' }}
            <!-- → → → -->
                <svg 
                xmlns="http://www.w3.org/2000/svg" 
                xmlns:xlink="http://www.w3.org/1999/xlink" 
                viewBox="0 0 256 512"
                class="w-2 sm:w-3">
                <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4l-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z" fill="currentColor">
                </path></svg>
            </button>
        </div>
    </div>
</nav>
</template>

<script setup lang="ts">
const props = defineProps<{
    PageNum: number
    hasNext: boolean
    shownCount: number
    totalCount: number | null
    batchSize: number
    loading: boolean
    error: boolean
}>()

const emit = defineEmits<{
    subPage: []
    addPage: []
    'load-more': []
    'back-to-start': []
}>()

const store = useTestStore()
const nextCount = computed(() => Math.min(props.batchSize, Math.max(0, (props.totalCount ?? 0) - props.shownCount)))
</script>
