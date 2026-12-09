// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  // ssr: false,
  srcDir: 'app/',
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },

  site: {
    url: 'https://kippu.kippupass.life',
    name: 'KIPPU-BLOG',
    description: 'Welcome to my personal blog!',
    defaultLocale: 'zh', // 默认语言
  },

  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxt/content',
    '@nuxtjs/seo',
  ],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  components: [
    '~/components',
    {
      path: '~/components/views',
      pathPrefix: false,
    },
    {
      path: '~/components/banner',
      pathPrefix: false,
    },
    {
      path: '~/components/paginator',
      pathPrefix: false,
    },
    {
      path: '~/components/skeletons',
      pathPrefix: false,
    },
    {
      path: '~/layouts',
      pathPrefix: false,
    }
  ],
  content: {
    experimental: { sqliteConnector: 'native' },
    // 废弃的 v2 配置
    // sources: {
    //   blog: {
    //     driver: 'fs',
    //     prefix: '/blog', // 访问路径前缀
    //     base: '/blog' // 文件存储路径
    //   },
    //   songs: {
    //     driver: 'fs',
    //     prefix: '/songs',
    //     base: '/songs'
    //   }
    // }
  },
  hooks: {
    // Markdown 解析后调用
    'content:file:afterParse'(ctx) {
      const { file, content } = ctx
      // 只对 .md 文件生效
      if (file.extension === '.md') {
        const wordsPerMinute = 180
        const text = typeof file.body === 'string' ? file.body : ''
        const wordCount = text.split(/\s+/).length
        // 向内容对象挂载一个字段
        content.readingTime = Math.ceil(wordCount / wordsPerMinute)
      }
    }
  },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/jpg', href: '/egucool.jpg' }
      ]
    },
    // 先淡出旧页面，再显示新页面
    pageTransition: {
      name: 'page', mode: 'out-in',
      enterActiveClass: 'transition-all duration-500 ease-[ease]',
      leaveActiveClass: 'transition-all duration-500 ease-[ease]',
      enterFromClass: 'opacity-0 blur-[1rem]',
      leaveToClass: 'opacity-0 blur-[1rem]',
    }
  },
})
