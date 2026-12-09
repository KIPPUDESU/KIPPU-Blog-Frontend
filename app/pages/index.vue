<template>
  <div class="page-container w-full">
    <HomeBanner />
    <div class="mx-auto flex w-full max-w-site flex-col lg:flex-row">
      <LeftInfoPanel :active-item-name="defaultComp" @change-class="onChangeClass" />
      <section ref="contentPanel" aria-labelledby="chapter-title" class="relative w-full min-w-0 scroll-mt-14 self-start px-4 pb-5 sm:px-5 lg:flex-1 lg:py-5">
        <div class="chapter-frame relative w-full sm:min-h-56 sm:p-4 lg:p-5">
          <div class="pointer-events-none grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-1.5 pb-2 text-slate-300 sm:absolute sm:inset-0 sm:flex sm:flex-col sm:items-stretch sm:gap-0 sm:pb-0">
            <!-- 顶边框 -->
            <div class="contents sm:flex sm:h-5 sm:w-full">
              <!-- 左上角 -->
              <div
              class="
              motion-safe:transition-[border-radius] duration-600 ease-in-out
              hidden h-[22px] w-5 shrink-0 -translate-x-[1.5px] -translate-y-[1.5px]
              border-t-[3.5px] border-l-[3.5px] border-black/20 sm:block"
              :class="theme.PlaneOrSolid?
              'rounded-tl-none' : 'rounded-tl-xl'">
              </div>
              <!-- 顶横 -->
              <div class="col-start-2 row-start-1 h-px min-w-0 flex-1 bg-current sm:mx-6 sm:h-[3px] sm:-translate-y-1/2 sm:bg-black/20"></div>
              <!-- 圆点独立悬在两根轴线的交点，桌面两端各留 36px。 -->
              <div class="relative col-start-3 row-start-1 size-1 shrink-0 translate-y-1/2 sm:size-5 sm:translate-y-0">
                <div class="absolute top-0 right-0 size-1.5 -translate-y-1/2 rounded-full bg-current sm:size-4 sm:translate-x-1/2 sm:bg-black/20"></div>
              </div>
            </div>
            <!-- 左右边框 -->
            <div class="contents sm:flex sm:flex-1 sm:justify-between">
              <!-- 桌面把栏目名嵌在左竖线里，手机沿顶线横排。 -->
              <div class="contents sm:flex sm:w-[3px] sm:-translate-x-[1.5px] sm:flex-col sm:items-center sm:pt-6">
                <div class="hidden w-full rounded-b-2xl bg-black/20 sm:block sm:h-1/18 sm:max-h-16"></div>
                <h2 id="chapter-title" lang="ja"
                  class="col-start-1 row-start-1 whitespace-nowrap text-xs leading-none font-normal text-muted-ink sm:mt-2 sm:mb-4 sm:text-xl sm:leading-none sm:text-black/20 sm:[writing-mode:vertical-rl]">
                  {{ titleMap[defaultComp] }}
                </h2>
                <div class="hidden w-full flex-1 rounded-2xl bg-black/20 sm:block"></div>
                <div class="mt-6 hidden size-2 shrink-0 -translate-y-2 rounded-full bg-black/20 sm:block"></div>
              </div>
              <!-- 右边 -->
              <div class="hidden w-[3px] flex-col gap-6 pt-6 sm:flex">
                <div class="w-[3px] flex-1 translate-x-[1.5px] bg-black/20 rounded-b-2xl"></div>
                <div class="size-2 shrink-0 -translate-x-px -translate-y-2 bg-black/20 rounded-full"></div>
              </div>
            </div>
          </div>
          <!-- 叠层跟随当前栏目的内容高度。 -->
          <div
            class="relative rounded-t-xl motion-safe:transition-[padding,box-shadow] duration-600 ease-in-out sm:bg-pink-100"
            :class="theme.PlaneOrSolid ? 'py-0 shadow-none' : 'sm:py-1 sm:shadow-lg lg:py-4'"
          >
            <div
              class="rounded-t-xl motion-safe:transition-[padding] duration-600 ease-in-out sm:bg-gray-50"
              :class="theme.PlaneOrSolid ? 'py-0' : 'sm:py-1 lg:py-4'"
            >
              <div
                class="relative min-w-0 overflow-clip motion-safe:transition-[background-color,border-radius] duration-600 ease-in-out"
                :class="theme.PlaneOrSolid ? 'sm:bg-gray-100' : 'sm:rounded-t-xl sm:bg-white'"
              >
                <component :is="compMap[defaultComp]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    <div class="relative mx-auto flex w-full max-w-site">
      <LowerPane />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, type Component } from 'vue'

// Nuxt 的自动组件导入只对模板中的组件标签有效
// 手动导入所有需要在 <script> 中使用的组件用作映射
import ArticlesList from '~/components/views/ArticlesList.vue'
import CategoryList from '~/components/views/CategoryList.vue'
import Playlists from '~/components/views/Playlists.vue'
import Videos from '~/components/views/Videos.vue'
import TechShares from '~/components/views/TechShares.vue'
import RelatedToMe from '~/components/views/RelatedToMe.vue'

// 写一个映射,Vue 3 中，Component 通常是指 Vue 组件的类型
// 记录表（Record）
const compMap: Record<string, Component> = {
  ArticlesList: ArticlesList,
  CategoryList: CategoryList,
  Playlists: Playlists,
  Videos: Videos,
  TechShares: TechShares,
  RelatedToMe: RelatedToMe,
}

const titleMap: Record<string, string> = {
  ArticlesList: '記事一覧',
  CategoryList: '分類わけ',
  Playlists: '音楽選び',
  Videos: '映像選び',
  TechShares: '技術共有',
  RelatedToMe: '私と関連',
}

const theme = useTestStore()
const defaultComp = ref<string>('ArticlesList')
const contentPanel = ref<HTMLElement | null>(null)

// 从详情页后退时恢复这个历史条目中的栏目，导航选中项与内容使用同一份状态。
onMounted(() => {
  const saved = window.history.state?.homeSection
  if (typeof saved === 'string' && Object.hasOwn(compMap, saved)) defaultComp.value = saved
})

async function onChangeClass(compName: string) {
  if (compName in compMap) {
    if (compName === defaultComp.value) return
    const panel = contentPanel.value
    const wasAboveViewport = panel && panel.getBoundingClientRect().top < 0
    defaultComp.value = compName
    window.history.replaceState({ ...window.history.state, homeSection: compName }, '')
    if (wasAboveViewport) {
      await nextTick()
      panel.scrollIntoView({ block: 'start' })
    }
  }
  else {
    console.warn(`[onChangeClass] Unknown component: "${compName}" Wt F**K did u just pass in?`)
  }
}
</script>
