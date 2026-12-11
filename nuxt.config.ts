export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [],
  app: {
    head: {
      title: 'WorkFlow — заявки',
      htmlAttrs: { lang: 'ru' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    },
    // GitHub Pages размещает приложение в подкаталоге <user>.github.io/<repo>/
    // baseURL задаётся явно; при локальной разработке остаётся '/'
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    // Уникальный каталог сборки: обходит кэш 404 GitHub Pages на старом _nuxt/
    buildAssetsDir: '/_wf/'
  },
  css: ['~/assets/css/main.css'],
  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],
  // Чистый SPA — идеально для static-хостинга GitHub Pages.
  // hash-mode для навигации на подкаталоге (GitHub Pages не отдаёт deep-links)
  ssr: false,
  router: {
    options: {
      hashMode: true
    }
  },
  typescript: {
    strict: true,
    typeCheck: false
  }
})