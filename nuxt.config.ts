// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: [
    '~/assets/css/variables.css',
    '~/assets/css/main.css',
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'uk' },
      title: 'КаргоУА — Вантажні перевезення по Україні',
      meta: [
        {
          name: 'description',
          content: 'КаргоУА — надійні вантажні перевезення по Україні та за кордон. Збірні та повні вантажі, рефрижератори, негабарит, експрес-доставка.',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@300;400;500;600&display=swap',
        },
      ],
    },
  },
})
