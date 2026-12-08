<template>
  <main 
  class="
  bg-gray-100 py-4 lg:py-6">
    <!-- 页面容器 -->
    <div class="mx-auto w-[calc(100%-1.5rem)] max-w-[66rem] sm:w-9/10 lg:w-7/10">
      <div
        class="shadow-black/20 overflow-hidden"
        :class="ChengeStore.PlaneOrSolid ? 'rounded-none shadow-none bg-pink-100' : 'rounded-2xl shadow-lg bg-pink-50'">
        <header class="relative flex min-h-52 w-full flex-col justify-end overflow-hidden sm:min-h-64 lg:min-h-92 lg:justify-start">
          <img :src="page?.image" alt="" class="absolute inset-0 h-full w-full object-cover">
          <div aria-hidden="true" class="absolute inset-0 bg-linear-to-t from-black/75 via-black/40 to-black/15 lg:bg-none lg:bg-black/40
            shadow-[inset_0_-5px_6px_rgba(0,0,0,0.1)]"></div>
          <div class="relative flex flex-col gap-2 px-5 py-6 sm:px-8 sm:py-8 lg:px-14 lg:pt-36">
            <!-- 文章标题 -->
            <h1 class="text-2xl leading-tight font-bold text-balance wrap-anywhere text-white sm:text-3xl lg:text-[40px]">{{ page?.title }}</h1>
            <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 lg:gap-6">
              <!-- 发布日期 -->
              <div class="flex items-center gap-1.5 lg:gap-2">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 24 24"
                class="w-5 shrink-0 text-gray-200 lg:w-6 lg:text-gray-300">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" fill="currentColor">
                  </path>
                </svg>
                <span class="text-sm text-gray-200 sm:text-base lg:text-[20px] lg:text-gray-300">
                  发布日期：{{ page?.date }}</span>
              </div>
              <!-- 阅读时长 -->
              <div class="flex items-center gap-1.5 lg:gap-2">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 24 24"
                class="w-5 shrink-0 text-gray-200 lg:w-6 lg:text-gray-300">
                <path d="M22 5.72l-4.6-3.86l-1.29 1.53l4.6 3.86L22 5.72zM7.88 3.39L6.6 1.86L2 5.71l1.29 1.53l4.59-3.85zM12.5 8H11v6l4.75 2.85l.75-1.23l-4-2.37V8zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9a9 9 0 0 0 0-18zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7s7 3.13 7 7s-3.13 7-7 7z" fill="currentColor">
                </path></svg>
                <span class="text-sm text-gray-200 sm:text-base lg:text-[20px] lg:text-gray-300">
                  阅读时长：{{  page?.readingTime }} 分钟</span>
              </div>
            </div>
          </div>
        </header>
        <!-- markdown -->
        <div class="px-5 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
          <article v-if="page"
          class="prose max-w-none wrap-anywhere prose-a:no-underline">
            <ContentRenderer :value="page" />
          </article>
          <p v-else>页面不存在或正在加载…</p>
        </div>
      </div>
    </div>
    <button 
      ref="scrollTopButton"
      class="
        fixed left-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 sm:left-6 sm:bottom-6
        bg-pink-300 hover:bg-pink-200 text-white 
        rounded-full p-3 shadow-lg 
        transition-all duration-200"
      style="box-shadow: 0 4px 24px rgba(236,72,153,0.2);"
      @click="scrollToTop"
      aria-label="回到顶部">
      <!-- 上箭头SVG图标 -->
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path d="M12 5v14M12 5l-7 7M12 5l7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  </main>
</template>

<script setup lang="ts">
import Headroom from 'headroom.js'
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()

const route = useRoute()
const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection('blog').path(route.path).first()
})

const copyIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="currentColor"></path></svg>`;
const copiedIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19L21 7l-1.41-1.41L9 16.17z" fill="currentColor"></path></svg>`;

// 封装
function addCopyButtons() {
  // 调用 nextTick 等待DOM更新完成。
  // 因为 <ContentRenderer> 渲染内容是异步，直接调用可能 dom 不存在
  nextTick(() => {
    // 查找带有 .prose 类的元素存入文章
    const article = document.querySelector('.prose');
    if (!article) return

    // 查找所有 <pre> 标签存入代码块
    const codeBlocks = article.querySelectorAll('pre');

    // 对里面的每一个元素，都执行一遍
    codeBlocks.forEach(block => {
      // 哨兵防止重复添加按钮
      if (block.querySelector('.Copy-Button')) {
        return;
      }

      const codeText = block.querySelector('code');
      if (!codeText) return;

      // 代码复制按钮
      const button = document.createElement('button');
      button.innerHTML = copyIconSVG;
      button.className = 'Copy-Button';
      button.type = 'button';
      button.setAttribute('aria-label', '复制代码');

      // 添加点击事件
      button.addEventListener('click', () => {
        // 使用 navigator.clipboard API 复制代码文本
        // .innerText 会获取文本内容，自动忽略掉所有的 HTML
        navigator.clipboard.writeText(codeText.innerText).then(() => {
          button.innerHTML = copiedIconSVG
          setTimeout(() => {
            button.innerHTML = copyIconSVG
          }, 2000)
        })
        .catch(err => {
          console.error('F**k copy', err)
        })
      })

      // 将按钮添加到<pre>元素中
      block.appendChild(button);
    });
  });
}

// 组件挂载时执行
onMounted(addCopyButtons);

// 监听文章数据变化，当切换文章时重新执行
watch(page, addCopyButtons);

const scrollTopButton = ref<HTMLElement | null>(null)

onMounted(() => {
  if (scrollTopButton.value) {
    const headroom = new Headroom(scrollTopButton.value, {
    })
    headroom.init()
  }
})

function scrollToTop() {
  // 平滑滚动到页面顶部
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
</script>

<style scoped>
.prose :deep(h1:first-of-type) {
    display: none;
}

/* 移除紧跟在被隐藏的 H1 后面的元素的上边距，消除多余的空白 */
.prose :deep(h1:first-of-type + *) {
    margin-top: 0;
}

/* 为行内代码块（`code`）添加背景色和内边距，形成“色块”效果。 */
/* 使用 :not(pre) > code 选择器，确保样式只应用于行内代码， */
/* 而不会影响到 <pre> 标签包裹的多行代码块。 */
.prose :deep(:not(pre) > code) {
  background-color: #fbcfe8; /* Tailwind's bg-pink-200 */
  color: #831843;            /* Tailwind's text-pink-900 */
  font-weight: 400;
  padding: 0.125rem 0.375rem;
  border-radius: 0.375rem;
}


/* 移除 Tailwind Typography (`prose`) 插件为行内代码块自动添加的前后反引号。 */
.prose :deep(:not(pre) > code::before),
.prose :deep(:not(pre) > code::after) {
  content: '';
}


/* 为<pre>代码块容器设置样式 */
.prose :deep(pre) {
  position: relative;
  background-color: #e5e7eb; /* gray-200 */
  padding: 1.5rem; /* 对应 prose-pre:py-6 prose-pre:px-6 */
}

/* 保留代码原有换行，让长行在代码区域内横向滚动。 */
.prose :deep(pre > code) {
  display: block;
  overflow-x: auto;
  overflow-wrap: normal;
  overscroll-behavior-x: contain;
}
.prose :deep(table) {
  display: block;
  overflow-x: auto;
}

/* 复制按钮的样式,默认透明，鼠标悬停显示 */
.prose :deep(.Copy-Button) {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.5rem; /* 调整内边距以适应图标 */
  border-radius: 0.375rem;
  background-color: #e5e7eb;
  color: #4b5563;
  border: 1px solid #d1d5db;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s ease-in-out, background-color 0.2s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
}


/* SVG图标大小 */
.prose :deep(.Copy-Button svg) {
  width: 1rem;
  height: 1rem;
}



/* 当鼠标悬停在<pre>代码块上时，显示复制按钮 */
.prose :deep(pre:hover .Copy-Button),
.prose :deep(.Copy-Button:focus-visible) {
  opacity: 1;
}


/* 在窄屏和触屏为复制按钮留出独立的一行。 */
@media (width < 64rem), (hover: none) {
  .prose :deep(pre) { padding: 3rem 0.875rem 0.875rem; }
  .prose :deep(.Copy-Button) {
    top: 0.125rem;
    right: 0.25rem;
    min-width: 2.75rem;
    min-height: 2.75rem;
    opacity: 1;
  }
}

/* 改变背景色 */
.prose :deep(.Copy-Button:hover) {
  background-color: #d1d5db; 
}

/* 为标题和段落添加相对定位，以便伪元素可以定位 */
.prose :deep(h1),
.prose :deep(h2),
.prose :deep(h3) {
  position: relative;
}

/* 定义所有竖条的通用样式 */
.prose :deep(h1::before),
.prose :deep(h2::before),
.prose :deep(h3::before) {
  content: '';
  position: absolute;
  top: 0;
  width: 4px;
  height: 100%;
  border-radius: 2px;
  /* 默认/移动端位置 */
  left: -0.875rem;
}

/* lg及以上 (1024px) */
@media (min-width: 1024px) {
  .prose :deep(h1::before),
  .prose :deep(h2::before),
  .prose :deep(h3::before) {
    left: -1.25rem; /* 匹配 lg:px-16 */
  }
}

.prose :deep(h1::before) {
  background-color: #ec4899;
}

.prose :deep(h2::before) {
  background-color: #3b82f6;
}

.prose :deep(h3::before) {
  background-color: #22c55e;
}

/* 按钮是否显示 */
.headroom--unpinned {
  opacity: 1;
}

.headroom--pinned:not(:focus-visible) {
  opacity: 0;
  pointer-events: none;
}
</style>
