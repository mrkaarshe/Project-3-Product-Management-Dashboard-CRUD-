import { LogOut } from 'lucide-vue-next'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    loading: false,
    error: null
  }),

  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null
      
      try {
        const res = await $fetch('http://localhost:4000/api/auth/login', {
          method: 'POST',
          body: credentials
        })

        if (res.success) {
          const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 7, path: '/' })
          token.value = res.token
          const profile = useCookie('profile', { maxAge: 60 * 60 * 24 * 7, path: '/' })
          profile.value = res.user
          this.user = res.user
          return navigateTo('/')
        }
      } catch (err) {
        this.error = err.data?.message || 'Email ama Password waa khalad.'
      } finally {
        this.loading = false
      }
    },

    loadUser() {
      const profile = useCookie('profile').value
      if (profile) {
        this.user = profile
      }
    },

    // logout
    LogOutt(){
      const profile = useCookie("profile")
      const token = useCookie("auth_token")
      profile.value = null;
      token.value = null;
      this.user = null
    }
  }
})