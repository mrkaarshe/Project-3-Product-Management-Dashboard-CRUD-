// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules:['@nuxtjs/tailwindcss','@nuxtjs/color-mode','@pinia/nuxt'],
  colorMode: {
    classSuffix: ''
  },
  nitro: {
    devProxy: {
      '/api': {
        target: 'http://localhost:4000/api',
        changeOrigin: true,
      },
    },
  },

})
