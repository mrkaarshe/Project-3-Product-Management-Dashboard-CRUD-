import { defineStore } from 'pinia';

export const useProfileStore = defineStore('profile', {
  state: () => ({
    user: {
      name: '',
      email: '',
      role: ''
    },
    loading: false
  }),

  actions: {
    loadProfile() {
      const profile = useCookie('profile').value
      if (profile) {
        // Hubi in xogta cookie-ga ku jirta ay la mid tahay qaabka state-kaaga
        this.user = {
          name: profile.name || '',
          email: profile.email || '',
          role: profile.role || ''
        }
      }
    },

    async updateProfile(profileData) {
      const { success, error: toastError } = useToast();
      this.loading = true
      
      try {
        const token = useCookie('auth_token').value
        
        const res = await $fetch('http://localhost:4000/api/auth/updateProfile', {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: profileData
        })
        
        // Halkan xogta cusub ee ka timid API-ga ayaan ku shubaynaa state-ka iyo cookie-ga
        this.user = res
        const profileCookie = useCookie('profile', { 
          maxAge: 60 * 60 * 24 * 7,
          path: '/' // Muhiim: si cookie-ga looga helo page walba
        })
        profileCookie.value = res
        
        success("Profile updated successfully!")
      } catch (err) {
        toastError(err.data?.message || "Failed to update profile")
      } finally {
        this.loading = false
      }
    },

    clearProfile() {
      this.user = { name: '', email: '', role: '' }
      
      const profileCookie = useCookie('profile')
      const tokenCookie = useCookie('auth_token')
      
      profileCookie.value = null
      tokenCookie.value = null
      
      navigateTo('/login')
    }
  }
})