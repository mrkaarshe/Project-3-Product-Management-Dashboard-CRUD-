import { defineStore } from 'pinia'
import { useToast } from '~/composables/useToast'
export const useProductStore = defineStore('product', {
  state: () => ({
    items: [],
    total: 0,
    currentPage: 1,
    isLoading: false,
    summary: { 
      totalValuation: 0, 
      totalProducts: 0, 
      outOfStock: 0, 
      avgPrice: 0 
    }
  }),

  actions: {
    // 1. Base API Fetcher
    async apiFetch(url, options = {}) {
      const config = useRuntimeConfig()
      const token = useCookie('auth_token').value

      return await $fetch(url, {
        baseURL: config.public.apiBase,
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          ...options.headers
        },
        ...options
      })
    },

    // 2. Fetch Products Page
    async fetchPage(page = 1, search = '', category = '', sort = '-createdAt') {
      this.isLoading = true
      this.currentPage = page
      try {
        const res = await this.apiFetch('/products/getPage', {
          params: { page, search, category, sort, limit: 10 }
        })
        this.items = res.data
        this.total = res.total
      } catch (err) {
        const { showToast } = useToast()
        showToast('Failed to load product data', 'error')
      } finally {
        this.isLoading = false
      }
    },

    // 3. Add Product (Create)
    async addProduct(formData) {
      const { showToast } = useToast()
      this.isLoading = true
      try {
        const res = await this.apiFetch('/products/create', {
          method: 'POST',
          body: formData
        })
        
        showToast('Product successfully added!', 'success')
        await this.refreshDashboard()
        return res
      } catch (err) {
        const msg = err.data?.message || 'Error occurred while adding the product'
        showToast(msg, 'error')
        throw err
      } finally {
        this.isLoading = false
      }
    },

    // 4. Update Product (Edit)
    async updateProduct(id, formData) {
      const { showToast } = useToast()
      this.isLoading = true
      try {
        const res = await this.apiFetch(`/products/update/${id}`, {
          method: 'PUT',
          body: formData
        })
        showToast('Product updated successfully!', 'success')
        await this.refreshDashboard()
        return res
      } catch (err) {
        showToast('Failed to update product', 'error')
        throw err
      } finally {
        this.isLoading = false
      }
    },

    // 5. Delete Product
    async deleteProduct(id) {
      const { showToast } = useToast()
      try {
        await this.apiFetch(`/products/delete/${id}`, {
          method: 'DELETE'
        })
        showToast('Product has been deleted!', 'success')
        await this.refreshDashboard()
      } catch (err) {
        showToast('Could not delete the product', 'error')
      }
    },

    // 6. Global Stats Summary
    async fetchGlobalStats() {
      try {
        this.summary = await this.apiFetch('/products/stats-summary')
      } catch (err) {
        console.error("Stats fetch failed")
      }
    },

    // 7. Refresh All Data
    async refreshDashboard() {
      await Promise.all([
        this.fetchPage(this.currentPage),
        this.fetchGlobalStats()
      ])
    }
  }
})