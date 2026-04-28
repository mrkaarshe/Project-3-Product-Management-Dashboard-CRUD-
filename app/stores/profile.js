import { defineStore } from 'pinia'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    user: useCookie('profile').value || null,
    isLoading: false
  }),

  actions: {
    async updateProfile(formData) {
      this.isLoading = true
      const config = useRuntimeConfig()
      const token = useCookie('auth_token').value
      const profileCookie = useCookie('profile', { maxAge: 60 * 60 * 24 * 7 }) // 7 days

      try {
        const res = await $fetch('auth/user/profile', {
          method: 'PUT',
          baseURL: config.public.apiBase,
          headers: { Authorization: `Bearer ${token}` },
          body: formData
        })

        if (res) {
          this.user = res
        
          profileCookie.value = res
          
          useToast().showToast("Profile updated!", "success")
        }
      } catch (err) {
        useToast().showToast("Update failed", "error")
      } finally {
        this.isLoading = false
      }
    },

    logout() {
      useCookie('auth_token').value = null
      useCookie('profile').value = null
      this.user = null
      navigateTo('/login')
    }
  }
})