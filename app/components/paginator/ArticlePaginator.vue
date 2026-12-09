<template>
<!-- 手机显示已展开的篇数，点按钮继续追加 -->
<div
    v-if="totalCount !== null && totalCount > batchSize"
    role="group"
    aria-label="文章列表操作"
    class="w-full pb-1 sm:hidden"
>
    <div aria-hidden="true" class="h-0.5 overflow-hidden rounded-full bg-rule/65">
        <div class="h-full bg-sakura motion-safe:transition-[width] motion-safe:duration-300"
            :style="{ width: `${shownCount / totalCount * 100}%` }"></div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4">
        <div role="status" aria-atomic="true">
            <p class="text-xs font-medium text-muted-ink">{{ error ? '加载失败' : '已展开文章' }}</p>
            <p aria-hidden="true" class="mt-0.5 flex items-baseline gap-1.5 text-muted-ink tabular-nums">
                <strong class="text-[1.625rem] leading-none font-semibold tracking-tight text-ink">{{ shownCount }}</strong>
                <span class="text-sm">/ {{ totalCount }} 篇</span>
            </p>
            <span class="sr-only">{{ shownCount }} 篇，共 {{ totalCount }} 篇</span>
        </div>
        <button
            v-if="hasNext"
            type="button"
            :aria-disabled="loading"
            class="paper-button gap-3 text-sm aria-disabled:cursor-wait"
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
            class="paper-link flex min-h-11 items-center gap-2 px-2 text-sm font-medium"
            @click="emit('back-to-start')"
        >
            回到列表开头
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-4">
                <path d="M12 20V5m-6 6 6-6 6 6" />
            </svg>
        </button>
    </div>
</div>

<IllustratedPagination
    class="hidden max-w-[96rem] sm:flex"
    label="文章分页" image="/img/egutenshi.png"
    :first="PageNum === 0" :has-next="hasNext" :loading="loading" :error="error"
    @previous="emit('subPage')" @next="emit('addPage')"
/>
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

const nextCount = computed(() => Math.min(props.batchSize, Math.max(0, (props.totalCount ?? 0) - props.shownCount)))
</script>
