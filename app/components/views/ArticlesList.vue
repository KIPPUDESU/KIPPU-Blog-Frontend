<template>
<div
ref="listRef"
tabindex="-1"
class="
flex w-full min-w-0 scroll-mt-14 flex-col items-center outline-none">
    <!-- 翻页动画容器 -->
    <Transition :name="isNextPage ? 'fade-left' : 'fade-right'" mode="out-in">
        <div
        ref="gridRef"
        :key="initialLoading ? 'skeleton' : isPhone ? 0 : currentPage"
        class="
        transition-all duration-800 ease-in-out
        grid w-full grid-cols-1 max-sm:divide-y max-sm:divide-slate-200/80 sm:grid-cols-3 sm:gap-4 sm:p-5
        lg:flex lg:flex-wrap lg:justify-center lg:gap-0 lg:p-0 lg:pb-3
        3xl:max-w-[96rem] 3xl:gap-y-6 3xl:px-4 3xl:py-6
        3xl:*:mx-3 3xl:*:mt-0 3xl:*:w-[calc(25%_-_1.5rem)] 3xl:*:h-auto
        "
        :class="isIre ? 'opacity-100' : 'opacity-0' "
        >
            <template v-if="initialLoading">
                <ArticleCardSkeleton v-for="i in pageSize" :key="i" />
            </template>
            <div v-else-if="initialError" class="col-span-full py-5 text-center text-sm text-slate-600">
                <p>文章暂时未能加载。</p>
                <button type="button" class="min-h-11 cursor-pointer px-4 font-medium text-blue-700 underline underline-offset-4" @click="refreshArchive()">重新加载</button>
            </div>
            <p v-else-if="!articles.length" class="col-span-full py-5 text-center text-sm text-slate-600">暂无文章</p>
            <template v-else>
                <ArticleCard
                v-for="article in articles"
                :key="article.id"
                :card="{
                date: article.date,
                image: article.image || '/img/egudown.png',
                title: article.title,
                classify: article.classify || '未分类',
                path: article.path,
                }"
                :PlaneOrSolid="theme.PlaneOrSolid"
                />
            </template>
        </div>
    </Transition>
    <ArticlePaginator
      v-if="archive && articles.length"
      :PageNum="currentPage"
      :has-next="hasNext"
      :shown-count="loadedArticles.length"
      :total-count="totalCount"
      :batch-size="pageSize"
      :loading="loadingPage"
      :error="pageError"
      @subPage="showPage(currentPage - 1)"
      @addPage="showPage(currentPage + 1)"
      @load-more="showPage(Math.ceil(loadedArticles.length / pageSize), true)"
      @back-to-start="backToStart"
    />
</div>
</template>

<script setup lang="ts">
const theme = useTestStore()
const listRef = useTemplateRef<HTMLElement>('listRef')
const gridRef = useTemplateRef<HTMLElement>('gridRef')
const isIre = ref(false)
const isNextPage = ref(true)
const isPhone = ref(false)
const pageSize = 12

let phoneQuery: MediaQueryList | undefined
function updateViewport() {
    isPhone.value = phoneQuery?.matches ?? false
}

onMounted(() => {
    isIre.value = true
    phoneQuery = window.matchMedia('(width < 40rem)')
    updateViewport()
    phoneQuery.addEventListener('change', updateViewport)
})
onBeforeUnmount(() => phoneQuery?.removeEventListener('change', updateViewport))

function fetchArticlePage(page: number) {
    return queryCollection('blog')
        .order('date', 'DESC')
        .order('path', 'ASC')
        .select('id', 'path', 'title', 'date', 'image', 'classify')
        .skip(page * pageSize)
        .limit(pageSize)
        .all()
}

const { data: archive, status, error: initialError, refresh: refreshArchive } = useAsyncData('article-archive', async () => {
    const [firstPage, total] = await Promise.all([fetchArticlePage(0), queryCollection('blog').count()])
    return { firstPage, total }
})
const initialLoading = computed(() => !archive.value && (status.value === 'idle' || status.value === 'pending'))

const currentPage = ref(0)
const loadingPage = ref(false)
const pageError = ref(false)
const reachedEnd = ref(false)
const extraArticles = shallowRef<Awaited<ReturnType<typeof fetchArticlePage>>>([])
const loadedArticles = computed(() => [...(archive.value?.firstPage ?? []), ...extraArticles.value])
const totalCount = computed(() => {
    if (!archive.value) return null
    if (reachedEnd.value || archive.value.firstPage.length < pageSize) return loadedArticles.value.length
    return archive.value.total
})
const articles = computed(() => {
    if (isPhone.value) return loadedArticles.value
    const start = currentPage.value * pageSize
    return loadedArticles.value.slice(start, start + pageSize)
})
const hasNext = computed(() => {
    const shown = isPhone.value ? loadedArticles.value.length : (currentPage.value + 1) * pageSize
    return shown < (totalCount.value ?? 0)
})

function backToStart() {
    listRef.value?.focus({ preventScroll: true })
    listRef.value?.scrollIntoView({ block: 'start' })
}

async function showPage(page: number, append = false) {
    const offset = page * pageSize
    if (loadingPage.value || page < 0 || offset >= (totalCount.value ?? 0)) return

    const origin = document.activeElement
    pageError.value = false
    if (offset >= loadedArticles.value.length) {
        loadingPage.value = true
        try {
            const batch = await fetchArticlePage(page)
            extraArticles.value = [...extraArticles.value, ...batch]
            reachedEnd.value = batch.length < pageSize
            if (!batch.length) return
        } catch {
            pageError.value = true
            return
        } finally {
            loadingPage.value = false
        }
    }

    isNextPage.value = page > currentPage.value
    currentPage.value = page
    if (!append) {
        backToStart()
        return
    }

    // 键盘用户可以从新出现的第一篇继续阅读，原文章保持在原处。
    await nextTick()
    if (isPhone.value && origin instanceof HTMLButtonElement &&
        (document.activeElement === origin || document.activeElement === document.body)) {
        gridRef.value?.querySelectorAll<HTMLElement>(':scope > a')[offset]?.focus({ preventScroll: true })
    }
}
</script>

<style scoped>
.fade-left-enter-active,
.fade-left-leave-active {
  transition: opacity 0.3s ease-out, transform 0.3s ease-out;
}

.fade-left-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-left-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-right-enter-active,
.fade-right-leave-active {
  transition: opacity 0.3s ease-out, transform 0.3s ease-out;
}

.fade-right-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-right-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>

