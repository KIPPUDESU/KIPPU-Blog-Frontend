<template>
<div class="page-container w-full">
  <!-- 全页面容器 -->
  <div class="relative bg-white">
    <!-- 首页 Banner 容器 -->
    <HomeBanner />
  </div>

  <!-- 这里做分隔行 -->

  <!-- 分页 -->
  <div 
  class="relative mx-auto flex w-full max-w-site flex-col gap-2 bg-slate-50 sm:gap-4 sm:bg-gray-100 lg:flex-row lg:gap-0">
    <!-- 左侧信息容器 -->
    <LeftInfoPanel @change-class="onChangeClass" />
    <!-- 文章预览卡片 -->
    <section ref="contentPanel" :aria-label="titleMap[defaultComp]" class="relative w-full min-w-0 scroll-mt-14 self-start px-4 pb-5 sm:px-5 lg:flex-1 lg:py-5">
      <!-- 为线条边框容器设定大小 -->
      <div class="relative w-full sm:p-4 lg:p-5">
        <!-- 放边框线条的地方，用 absolute -->
        <div aria-hidden="true" class="pointer-events-none flex h-2 flex-col text-slate-300 sm:absolute sm:inset-0 sm:h-auto">
          <!-- 顶边框 -->
          <div class="flex h-2 w-full flex-row sm:h-[20px]">
            <!-- 左上角 -->
            <div 
            class="
            transition-all duration-600 ease-in-out
            size-2 shrink-0 border-t border-l border-current
            sm:size-[22px] sm:shrink sm:-translate-x-[1.5px] sm:-translate-y-[1.5px]
            sm:border-t-[3.5px] sm:border-l-[3.5px] sm:border-black/20"
            :class="ChengeStore.PlaneOrSolid?
            'rounded-tl-none' : 'rounded-tl-md sm:rounded-tl-xl'">
            </div>
            <!-- 顶横 -->
            <div class="mx-1.5 h-px w-full bg-current sm:mx-6 sm:h-[3px] sm:-translate-y-[1.5px] sm:bg-black/20"></div>
            <!-- 右上圆 -->
            <!-- 容器 -->
            <div class="relative size-1 sm:size-[22px]">
              <div class="absolute top-0 right-0 size-1.5 -translate-y-1/2 rounded-full bg-current sm:size-4 sm:translate-x-1/2 sm:bg-black/20"></div>
            </div>
          </div>
          <!-- 左右边框 -->
          <div class="hidden flex-1 flex-row justify-between sm:flex">
            <!-- 左边竖线 -->
            <div class="flex flex-col w-[3px] inset-y-0 pt-6 gap-6">
              <div class="flex w-[3px] h-full -translate-x-[1.5px] bg-black/20 rounded-b-2xl"></div>
              <div class="w-2 h-2 -translate-x-1 -translate-y-2 bg-black/20 rounded-full"></div>
            </div>
            <!-- 右边 -->
            <div class="flex flex-col w-[3px] inset-y-0 pt-6 gap-6">
              <div class="flex w-[3px] h-full translate-x-[1.5px] bg-black/20 rounded-b-2xl"></div>
              <div class="w-2 h-2 -translate-y-2 bg-black/20 rounded-full"></div>
            </div>      
          </div>
        </div>
        <!-- 叠层跟随当前栏目的内容高度。 -->
        <div
          class="relative rounded-t-xl transition-[padding,box-shadow] duration-600 ease-in-out sm:bg-pink-100"
          :class="ChengeStore.PlaneOrSolid ? 'py-0 shadow-none' : 'sm:py-1 sm:shadow-lg lg:py-4'"
        >
          <div
            class="rounded-t-xl transition-[padding] duration-600 ease-in-out sm:bg-gray-50"
            :class="ChengeStore.PlaneOrSolid ? 'py-0' : 'sm:py-1 lg:py-4'"
          >
            <div
              class="relative min-w-0 overflow-clip transition-[background-color,border-radius] duration-600 ease-in-out"
              :class="ChengeStore.PlaneOrSolid ? 'sm:bg-gray-100' : 'sm:rounded-t-xl sm:bg-white'"
            >
              <component :is="compMap[defaultComp]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  <!-- 下层容器 -->
  <div class="relative mx-auto flex h-max w-full max-w-site bg-gray-100">
    <LowerPane />
  </div>
</div>
</template>

<script setup lang="ts">
import { nextTick, ref, type Component } from 'vue'
// 全局状态管理
import { useTestStore } from '#imports'

// Nuxt 的自动组件导入只对模板中的组件标签有效
// 手动导入所有需要在 <script> 中使用的组件用作映射
import ArticlesList from '~/components/views/ArticlesList.vue'
import CategoryList from '~/components/views/CategoryList.vue'
import Playlists from '~/components/views/Playlists.vue'
import Videos from '~/components/views/Videos.vue'
import TechShares from '~/components/views/TechShares.vue'
import RelatedToMe from '~/components/views/RelatedToMe.vue'

// 把useTestStore存入ChengeStore
const ChengeStore = useTestStore()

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

const defaultComp = ref<string>('ArticlesList')
const contentPanel = ref<HTMLElement | null>(null)

async function onChangeClass(compName: string) {
  if (compName in compMap) {
    if (compName === defaultComp.value) return
    const panel = contentPanel.value
    const wasAboveViewport = panel && panel.getBoundingClientRect().top < 0
    defaultComp.value = compName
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

<style scoped>

</style>
