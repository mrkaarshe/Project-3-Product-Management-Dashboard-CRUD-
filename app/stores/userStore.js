import { defineStore } from 'pinia'
import { useToast } from '~/composables/useToast'
export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    loading: false,
    error: null
  }),

  actions: {
    async login(credentials) {
      const { showToast } = useToast()
      this.loading = true
      this.error = null
      const config = useRuntimeConfig()

      try {
        const res = await $fetch('/auth/login', {
          baseURL: config.public.apiBase,
          method: 'POST',
          body: credentials
        })

        if (res.success && res.auth_token?.token) {
          const cookieOptions = { 
            maxAge: 7 * 24 * 60 * 60, 
            path: '/',
            sameSite: 'lax'
          }
          useCookie('auth_token', cookieOptions).value = res.auth_token.token
          useCookie('profile', cookieOptions).value = res.user
          
          this.user = res.user
          
          await nextTick()
           showToast("Loggin success", "success")
          return navigateTo('/')
        }
      } catch (err) {
        this.error = err.data?.message || 'Login failed'
        showToast(msg, 'error')
      } finally {
        this.loading = false
      }
    },

    loadUser() {
      const profile = useCookie('profile').value
      if (profile) this.user = profile
    },

logout() {
  const { showToast } = useToast()
  if (!this.user && !useCookie('auth_token').value) {
    showToast("No active session found", "error")
    return navigateTo('/login')
  }
  const token = useCookie('auth_token')
  const profile = useCookie('profile')
  token.value = null
  profile.value = null
  this.user = null
  this.isAuthenticated = false
  showToast("Logged out successfully", "success")
  return navigateTo('/login')
}
  }
})