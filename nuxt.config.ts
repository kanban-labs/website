import { defineNuxtConfig } from 'nuxt/config'

const siteUrl = process.env.SITE_URL || 'https://kanban.ee'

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
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:image', content: `${siteUrl}/og.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Kanban Labs: small dev studio from Estonia. Great UX, serving people, keeping the web simple.' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Kanban Labs' },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: `${siteUrl}/og.png` }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/martian-mono-latin.woff2', crossorigin: '' }
      ]
    }
  }
})
