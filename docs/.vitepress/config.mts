import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/banorte-bootcamp/',
  title: "Leading with AI – Banorte",
  description: "Taller práctico para líderes de Banorte sobre decisiones asistidas por IA",
  lang: 'es-ES',
  themeConfig: {
    logo: '/logo.avif',
    siteTitle: false,
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Taller', link: '/taller/' },
    ],

    sidebar: {
      '/taller/': [
        {
          text: 'Leading with AI – Banorte',
          items: [
            { text: 'Introducción y agenda', link: '/taller/' },
            { text: 'Bloque 1 · AI Literacy para líderes', link: '/taller/bloque-1-ai-literacy' },
            { text: 'Bloque 2 · Del dato a la pregunta', link: '/taller/bloque-2-dato-pregunta' },
            { text: 'Bloque 3 · Problema e hipótesis', link: '/taller/bloque-3-problema-hipotesis' },
            { text: 'Bloque 4 · Análisis asistido por IA', link: '/taller/bloque-4-analisis-ia' },
            { text: 'Bloque 5 · Crea tu propio agente', link: '/taller/bloque-5-crea-tu-propio-agente' },
            { text: 'Cierre · Pitch final', link: '/taller/cierre-presentacion' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: 'En esta página'
    },

    socialLinks: [],

    footer: {
      message: 'Diseñado para uso educativo.',
      copyright: 'Copyright © 2026 Leading with AI – Banorte'
    }
  }
})
