<template>
  <main 
  class="
  bg-canvas py-4 lg:py-6">
    <!-- 页面容器 -->
    <div class="mx-auto w-[calc(100%-1.5rem)] max-w-[66rem] sm:w-9/10 lg:w-7/10">
      <div class="paper-panel overflow-hidden">
        <header class="relative isolate flex min-h-52 flex-col justify-end overflow-hidden bg-ink sm:min-h-64 lg:min-h-80">
          <img :src="page?.image || '/img/egudown.png'" alt="" class="absolute inset-0 -z-20 size-full object-cover">
          <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 to-black/5"></div>
          <div class="mx-auto flex w-full max-w-[55rem] flex-col gap-3 px-5 py-6 sm:px-10 sm:py-8 lg:px-12 lg:py-10">
            <!-- 文章标题 -->
            <h1 class="text-2xl leading-tight font-bold text-balance wrap-anywhere text-white sm:text-3xl lg:text-[40px]">{{ page?.title }}</h1>
            <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 lg:gap-6">
              <!-- 发布日期 -->
              <div class="flex items-center gap-1.5 lg:gap-2">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 24 24"
                class="w-4 shrink-0 text-sky sm:w-5">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" fill="currentColor">
                  </path>
                </svg>
                <span class="text-sm text-white sm:text-base">
                  发布日期：{{ page?.date }}</span>
              </div>
              <!-- 阅读时长 -->
              <div class="flex items-center gap-1.5 lg:gap-2">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 24 24"
                class="w-4 shrink-0 text-sky sm:w-5">
                <path d="M22 5.72l-4.6-3.86l-1.29 1.53l4.6 3.86L22 5.72zM7.88 3.39L6.6 1.86L2 5.71l1.29 1.53l4.59-3.85zM12.5 8H11v6l4.75 2.85l.75-1.23l-4-2.37V8zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9a9 9 0 0 0 0-18zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7s7 3.13 7 7s-3.13 7-7 7z" fill="currentColor">
                </path></svg>
                <span class="text-sm text-white sm:text-base">
                  阅读时长：{{  page?.readingTime }} 分钟</span>
              </div>
            </div>
          </div>
        </header>
        <!-- markdown -->
        <div class="mx-auto max-w-[55rem] px-5 py-7 sm:px-10 sm:py-9 lg:px-12 lg:py-12">
          <article v-if="page"
          class="prose prose-blog max-w-none wrap-anywhere
            [&_h1:first-of-type]:hidden [&_h1:first-of-type+*]:mt-0
            prose-a:no-underline [&_:is(p,li,td,dd,blockquote)_a]:underline [&_:is(p,li,td,dd,blockquote)_a]:underline-offset-[.2em]
            prose-a:focus-visible:outline-2 prose-a:focus-visible:outline-offset-2 prose-a:focus-visible:outline-action-ink
            prose-pre:relative prose-pre:rounded-(--paper-radius) prose-pre:bg-action-wash
            prose-pre:p-3.5 prose-pre:pt-12 desktop-hover:prose-pre:p-6
            [&_pre>code]:block [&_pre>code]:overflow-x-auto [&_pre>code]:overscroll-x-contain [&_pre>code]:wrap-normal
            prose-table:block prose-table:overflow-x-auto">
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
        paper-button size-12 rounded-[calc(var(--panel-radius)*2)] p-0
        [&.headroom--pinned:not(:focus-visible)]:pointer-events-none [&.headroom--pinned:not(:focus-visible)]:opacity-0"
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
      block.classList.add('group/code');
      button.className = `Copy-Button paper-focus absolute top-0.5 right-1 flex min-h-11 min-w-11 cursor-pointer items-center justify-center
        rounded-[min(.375rem,var(--paper-radius))] border border-rule bg-paper p-2 text-muted-ink
        transition-[opacity,background-color] duration-200 ease-in-out hover:bg-sky [&_svg]:size-4
        desktop-hover:top-3 desktop-hover:right-3 desktop-hover:min-h-0 desktop-hover:min-w-0 desktop-hover:opacity-0
        desktop-hover:group-hover/code:opacity-100 desktop-hover:focus-visible:opacity-100`;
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
