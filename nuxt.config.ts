import { defineNuxtConfig } from 'nuxt/config'

const description =
  'Kanban Labs is a small development studio from Estonia. Consultation, technical review and development, with great UX and a simple web.'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Kanban Labs',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'theme-color', content: '#f7f3ea' },
        { property: 'og:title', content: 'Kanban Labs' },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/martian-mono-latin.woff2', crossorigin: '' }
      ]
    }
  }
})
