import { defineStore } from 'pinia'
import { useToast } from '@/composables/useToast'

export const useProductStore = defineStore('product', {
  state: () => ({
    // 1. Page State (Xogta Table-ka)
    items: [],
    total: 0,
    currentPage: 1,
    isLoading: false,

    // 2. Global Inventory Stats (Xogta Dashboard-ka)
    summary: {
      totalValuation: 0,
      totalProducts: 0,
      outOfStock: 0,
      avgPrice: 0
    }
  }),

  actions: {
    /**
     * QAYBTA PAGES: Kaliya waxay soo celisaa 10-ka shay ee table-ka
     */
    async fetchPage(page = 1, search = '', category = '') {
      this.isLoading = true
      this.currentPage = page
      try {
        const res = await $fetch(`http://localhost:4000/api/products`, {
          headers: {
            Authorization: `Bearer ${useCookie('auth_token').value}`
          },
          params: { page, search, category, limit: 10 }
        })
        this.items = res.data
        this.total = res.total
      } catch (err) {
        console.error("Page Fetch Error:", err)
      } finally {
        this.isLoading = false
      }
    },

    async fetchGlobalStats() {
      try {
        const res = await $fetch(`http://localhost:4000/api/products/stats-summary`,{
          headers:{
            Authorization: `Bearer ${useCookie('auth_token').value}`
          }
        })
        this.summary = res
      } catch (err) {
        console.error("Stats Fetch Error:", err)
      }
    },

    /**
     * REFRESH EVERYTHING: Waxaa la wacaa markii CRUD dhaco
     */
    async refreshDashboard() {
      await Promise.all([
        this.fetchPage(this.currentPage),
        this.fetchGlobalStats()
      ])
    },

    // --- CREATE ---
    async addProduct(formData) {
      const { showToast } = useToast()
      try {
        await $fetch('http://localhost:4000/api/products', { 
          method: 'POST', 
          body: formData,
          headers: {
            Authorization: `Bearer ${useCookie('auth_token').value}`
          }
        })
        await this.refreshDashboard()
        showToast('Product added successfully!', 'success')
        return { success: true }
      } catch (err) {
        showToast('Failed to add product.', 'error')
        return { success: false }
      }
    },

    // --- UPDATE (Kii dhimnaa) ---
    async updateProduct(id, formData) {
      const { showToast } = useToast()
      try {
        await $fetch(`http://localhost:4000/api/products/${id}`, { 
          method: 'PUT', 
          body: formData,
          headers: {
            Authorization: `Bearer ${useCookie('auth_token').value}`
          }
        })
        // Markaad wax update gareyso, waxaa dhici karta inuu Price ama Stock isbeddelo
        // Sidaa darteed, refreshDashboard ayaa u fiican si Stats-ku u noqoto mid dhab ah
        await this.refreshDashboard()
        showToast('Product updated successfully!', 'success')
        return { success: true }
      } catch (err) {
        showToast('Failed to update product.', 'error')
        return { success: false }
      }
    },

    // --- DELETE ---
    async deleteProduct(id) {
      const { showToast } = useToast()
      try {
        await $fetch(`http://localhost:4000/api/products/${id}`, { 
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${useCookie('auth_token').value}`
          }
        })
        await this.refreshDashboard()
        showToast('Product deleted successfully.', 'success')
        return { success: true }
      } catch (err) {
        showToast('Delete failed.', 'error')
        return { success: false }
      }
    }
  }
})