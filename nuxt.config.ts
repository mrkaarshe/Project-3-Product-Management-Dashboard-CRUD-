export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/color-mode',
    '@pinia/nuxt'
  ],

  colorMode: {
    classSuffix: ''
  },

  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:4000/api'
    }
  },
  nitro: {
    routeRules: {
      '/api/**': { 
        proxy: 'http://localhost:4000/api/**' 
      }
    }
  }
})