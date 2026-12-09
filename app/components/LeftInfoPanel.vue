<template>
  <aside class="w-full min-w-0 lg:w-60 lg:shrink-0">
    <div class="
      grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2.5 px-4 pt-4 pb-5
      max-[24rem]:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-4 sm:px-5
      lg:sticky lg:top-[min(0px,calc(100dvh-46rem))] lg:flex lg:flex-col lg:pt-8 lg:pb-4
    ">
      <!-- 头像 -->
      <div class="
        group/portrait aspect-square w-12 overflow-hidden rounded-[50%] border-2 border-gray-300
        shadow-[0_2px_4px_rgb(0_0_0/0.12)] flat:shadow-none max-[24rem]:row-span-2
        motion-safe:transition-[border-radius,box-shadow] motion-safe:duration-600 motion-safe:ease-[ease-in-out]
        sm:w-22 sm:border-4 sm:shadow-[0_7px_14px_-5px_rgb(0_0_0/0.24)] sm:flat:shadow-none lg:w-42
      ">
        <img src="/img/egucool.jpg" alt="切符的头像" class="
          block size-full rounded-full object-cover motion-safe:transition-transform motion-safe:duration-300
          motion-safe:ease-[ease-in-out] motion-safe:group-hover/portrait:[transform:scale(1.1)]
        " />
      </div>
      <!-- 昵称与简介 -->
      <div class="lg:mt-1 lg:grid lg:min-h-18 lg:place-content-center lg:gap-0.5 lg:text-center">
        <span class="text-lg font-bold text-gray-800 sm:text-xl lg:text-2xl">切符</span>
        <p lang="ja" class="text-xs leading-relaxed font-medium text-muted-ink sm:text-base sm:font-extrabold sm:text-gray-600/80">もっと Elegant になりたい</p>
      </div>
      <!-- 联系方式 -->
      <div class="
        flex items-center text-blue-400 max-[24rem]:col-start-2
        lg:min-h-10 lg:w-40 lg:justify-between lg:px-3 lg:text-[color-mix(in_srgb,var(--color-blue-500)_56%,white)]
      ">
        <a
          class="
            paper-focus grid size-11 place-items-center rounded-md hover:text-blue-500 lg:size-10
            motion-safe:transition-[color] motion-safe:duration-300 motion-safe:ease-[ease-in-out]
          "
          href="https://x.com/aKIPPUz"
          aria-label="X（Twitter）"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 512 512"
          enable-background="new 0 0 512 512"
          xml:space="preserve"
          class="size-5 fill-current sm:size-6 lg:size-8">
            <path d="M492,109.5c-17.4,7.7-36,12.9-55.6,15.3c20-12,35.4-31,42.6-53.6c-18.7,11.1-39.4,19.2-61.5,23.5
            C399.8,75.8,374.6,64,346.8,64c-53.5,0-96.8,43.4-96.8,96.9c0,7.6,0.8,15,2.5,22.1c-80.5-4-151.9-42.6-199.6-101.3
            c-8.3,14.3-13.1,31-13.1,48.7c0,33.6,17.2,63.3,43.2,80.7C67,210.7,52,206.3,39,199c0,0.4,0,0.8,0,1.2c0,47,33.4,86.1,77.7,95
            c-8.1,2.2-16.7,3.4-25.5,3.4c-6.2,0-12.3-0.6-18.2-1.8c12.3,38.5,48.1,66.5,90.5,67.3c-33.1,26-74.9,41.5-120.3,41.5
            c-7.8,0-15.5-0.5-23.1-1.4C62.8,432,113.7,448,168.3,448C346.6,448,444,300.3,444,172.2c0-4.2-0.1-8.4-0.3-12.5
            C462.6,146,479,129,492,109.5z">
            </path>
          </svg>
        </a>
        <a
          class="
            paper-focus grid size-11 place-items-center rounded-md hover:text-blue-500 lg:size-10
            motion-safe:transition-[color] motion-safe:duration-300 motion-safe:ease-[ease-in-out]
          "
          href="https://t.me/aKIPPUDESUz"
          aria-label="Telegram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 480 512"
          class="size-5 fill-current sm:size-6 lg:size-8">
            <path d="M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9l-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9l190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284L16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z" fill="currentColor">
            </path>
          </svg>
        </a>
        <a
          class="
            paper-focus grid size-11 place-items-center rounded-md hover:text-blue-500 lg:size-10
            motion-safe:transition-[color] motion-safe:duration-300 motion-safe:ease-[ease-in-out]
          "
          href="https://discord.gg/F22fCZtr"
          aria-label="Discord"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 24 24"
          class="size-5 fill-current sm:size-6 lg:size-8"
          >
            <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64-.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.01.06.02.09.01c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12z" fill="currentColor">
            </path>
          </svg>
        </a>
      </div>

      <!-- 分类 -->
      <nav
        aria-label="主页栏目"
        class="
          col-span-full mt-3 grid grid-cols-3 border-t border-rule
          motion-safe:transition-[border-radius,box-shadow] motion-safe:duration-600 motion-safe:ease-[ease-in-out]
          sm:grid-cols-6 sm:overflow-hidden sm:rounded-xl sm:border-0 sm:shadow-lg
          sm:bg-[linear-gradient(to_bottom_left,var(--color-gray-50),white)] sm:flat:rounded-none sm:flat:shadow-none
          lg:mt-4 lg:w-40 lg:grid-cols-[1fr]
        "
      >
        <button
          v-for="item in categories"
          :key="item.compName"
          type="button"
          :aria-pressed="activeItemName === item.compName"
          class="
            paper-focus flex min-h-11 cursor-pointer items-center justify-center gap-[0.35em]
            rounded-(--paper-radius) text-[0.875rem] font-[550] whitespace-nowrap text-action-ink
            hover:bg-action-wash hover:text-blue-700 focus-visible:-outline-offset-2
            aria-pressed:bg-action-wash aria-pressed:font-bold aria-pressed:text-blue-700
            motion-safe:transition-[transform,background-color,color] motion-safe:duration-300 motion-safe:ease-[ease-in-out]
            lg:min-h-16 lg:justify-start lg:gap-3 lg:px-6 lg:text-[1rem] lg:font-bold lg:text-blue-300
            lg:hover:text-blue-500 lg:aria-pressed:bg-transparent lg:aria-pressed:text-blue-500
            lg:motion-safe:hover:[transform:scale(1.1)] lg:motion-safe:aria-pressed:[transform:scale(1.1)]
          "
          @click="emit('change-class', item.compName)"
        >
          <span class="w-4 flex-none lg:w-5.25" aria-hidden="true" v-html="item.svg"></span>
          <span>{{ item.label }}</span>
        </button>
      </nav>
    </div>
  </aside>
</template>


<script setup lang="ts">
defineProps<{ activeItemName: string }>()
const emit = defineEmits<{ 'change-class': [section: string] }>()

const categories = [
  { label: '文章列表',
    compName: 'ArticlesList', 
    svg: `
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    xmlns:xlink="http://www.w3.org/1999/xlink" 
    viewBox="0 0 24 24">
      <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" fill="currentColor"></path><path d="M14 17H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor">
      </path>
    </svg>` },
  { label: '分类列表', 
    compName: 'CategoryList',
    svg: `
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    xmlns:xlink="http://www.w3.org/1999/xlink" 
    viewBox="0 0 32 32">
      <path d="M14 4h4v4h-4z" fill="currentColor"></path><path d="M4 4h4v4H4z" fill="currentColor"></path><path d="M24 4h4v4h-4z" fill="currentColor"></path><path d="M14 14h4v4h-4z" fill="currentColor"></path><path d="M4 14h4v4H4z" fill="currentColor"></path><path d="M24 14h4v4h-4z" fill="currentColor"></path><path d="M14 24h4v4h-4z" fill="currentColor"></path><path d="M4 24h4v4H4z" fill="currentColor"></path><path d="M24 24h4v4h-4z" fill="currentColor">
      </path>
    </svg>` },
  { label: '歌单推荐',
    compName: 'Playlists', 
    svg: `
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    xmlns:xlink="http://www.w3.org/1999/xlink" 
    viewBox="0 0 24 24">
      <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12zm-7.5-1a2.5 2.5 0 0 0 2.5-2.5V7h3V5h-4v5.51c-.42-.32-.93-.51-1.5-.51a2.5 2.5 0 0 0 0 5zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z" fill="currentColor">
      </path>
    </svg>` },
  { label: '视频推荐',
    compName: 'Videos', 
    svg: `
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    xmlns:xlink="http://www.w3.org/1999/xlink" 
    viewBox="0 0 24 24">
      <path d="M21 3H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5a2 2 0 0 0-2-2zm0 14H3V5h18v12zm-5-6l-7 4V7z" fill="currentColor">
      </path>
    </svg>` },
  { label: '技术分享',
    compName: 'TechShares', 
    svg: `
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    xmlns:xlink="http://www.w3.org/1999/xlink" 
    viewBox="0 0 24 24">
      <path d="M12 11c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2zm6 2c0-3.31-2.69-6-6-6s-6 2.69-6 6c0 2.22 1.21 4.15 3 5.19l1-1.74c-1.19-.7-2-1.97-2-3.45c0-2.21 1.79-4 4-4s4 1.79 4 4c0 1.48-.81 2.75-2 3.45l1 1.74c1.79-1.04 3-2.97 3-5.19zM12 3C6.48 3 2 7.48 2 13c0 3.7 2.01 6.92 4.99 8.65l1-1.73C5.61 18.53 4 15.96 4 13c0-4.42 3.58-8 8-8s8 3.58 8 8c0 2.96-1.61 5.53-4 6.92l1 1.73c2.99-1.73 5-4.95 5-8.65c0-5.52-4.48-10-10-10z" fill="currentColor">
      </path>
    </svg>` },
  { label: '与我相关',
    compName: 'RelatedToMe', 
    svg: `
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    xmlns:xlink="http://www.w3.org/1999/xlink" 
    viewBox="0 0 24 24">
      <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7-.25c.22 0 .41.1.55.25c.12.13.2.31.2.5c0 .41-.34.75-.75.75s-.75-.34-.75-.75c0-.19.08-.37.2-.5c.14-.15.33-.25.55-.25zM19 19H5V5h14v14zM12 6c-1.65 0-3 1.35-3 3s1.35 3 3 3s3-1.35 3-3s-1.35-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1zm-6 6.47V18h12v-1.53c0-2.5-3.97-3.58-6-3.58s-6 1.07-6 3.58zM8.31 16c.69-.56 2.38-1.12 3.69-1.12s3.01.56 3.69 1.12H8.31z" fill="currentColor">
      </path>
    </svg>` },
]

</script>
