import { defineStore } from 'pinia'

export const useProfileStore = defineStore('profile', {
  // 1. State: Meesha xogta lagu kaydiyo
  state: () => ({
    user: {
      name: '',
      email: '',
      role: ''
    },
    loading: false
  }),

  // 2. Actions: Functions-ka bedelaya xogta
  actions: {
    // Marka ugu horreysa ee bogga la kiciyo, xogta ka soo saar LocalStorage
    initProfile() {
      if (process.client) {
        const saved = localStorage.getItem('profile')
        if (saved) {
          this.user = JSON.parse(saved)
        }
      }
    },

    updateProfile(newData) {
      this.loading = true
      this.user = { ...this.user, ...newData }
      if (process.client) {
        localStorage.setItem('profile', JSON.stringify(this.user))
      }
      
      this.loading = false
    },

    clearProfile() {
    const getUserProfiel = localStorage.getItem('profile')
    if(getUserProfiel){ 
      this.user = { name: '', email: '', role: '' }
      if (process.client) {
        localStorage.removeItem('profile')
      }
    }
    }
  }
})