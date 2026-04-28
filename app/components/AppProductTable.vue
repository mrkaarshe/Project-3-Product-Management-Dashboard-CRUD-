<script setup>
import { 
  Search, ChevronLeft, ChevronRight, Eye, Plus, 
  ImagePlus, X, Filter, ArrowUpDown, Loader2
} from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const store = useProductStore()

// State management
const page = ref(1)
const search = ref('')
const selectedCategory = ref('')
const sortBy = ref('-createdAt')
const isModalOpen = ref(false)


const form = ref({ name: '', price: 0, stock: 0, category: '', description: '' })
const selectedFile = ref(null)
const imagePreview = ref(null)

// API Data Loader
const load = () => {
  store.fetchPage(page.value, search.value, selectedCategory.value)
}

// Watchers for reactivity
watch([page, search, selectedCategory], load)
onMounted(load)

// Functions
const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

const openAddModal = () => {
  form.value = { name: '', price: 0, stock: 0, category: '', description: '' }
  imagePreview.value = null
  selectedFile.value = null
  isModalOpen.value = true
}

const handleSave = async () => {
  const fd = new FormData()
  Object.keys(form.value).forEach(key => fd.append(key, form.value[key]))
  if (selectedFile.value) fd.append('image', selectedFile.value)
  const res = await store.addProduct(fd)
isModalOpen.value = false
    load()
}

const formatDate = (date) => new Date(date).toLocaleDateString('en-GB')
</script>

<template>
  <div class="p-2 space-y-2 bg-white dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-50 font-sans">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-6">
      <div class="space-y-1">
        <h1 class="text-2xl font-bold tracking-tight">Inventory Management</h1>
        <p class="text-zinc-500 text-sm">Control your products, stock levels and categories.</p>
      </div>
      <button 
        @click="openAddModal" 
        class="h-10 px-4 bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 rounded-md text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
      >
        <Plus class="w-4 h-4" /> Add Product
      </button>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3 flex-1 min-w-[300px]">
        <div class="relative w-full max-w-sm">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input 
            v-model="search"
            placeholder="Search products..." 
            class="h-10 w-full pl-10 pr-4 rounded-md border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all outline-none"
          />
        </div>

        <select 
          v-model="selectedCategory"
          class="h-10 px-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm outline-none focus:border-zinc-400"
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Food">Food</option>
        </select>
      </div>
    </div>

    <div class="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm relative overflow-hidden">
      <div v-if="store.isLoading" class="absolute inset-0 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-[2px] z-10 flex items-center justify-center">
        <Loader2 class="w-8 h-8 animate-spin text-zinc-500" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-zinc-50/50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800">
            <tr class="text-zinc-500 font-medium">
              <th class="h-12 px-4 text-left">Product & Description</th>
              <th class="h-12 px-4 text-left">Category</th>
              <th class="h-12 px-4 text-left">Price</th>
              <th class="h-12 px-4 text-left">Stock</th>
              <th class="h-12 px-4 text-left">Created</th>
              <th class="h-12 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-100 dark:divide-zinc-900">
            <tr v-for="item in store.items" :key="item._id" class="hover:bg-zinc-50/30 dark:hover:bg-zinc-900/30 transition-colors">
              <td class="p-4 flex items-center gap-4 max-w-xs">
                <img :src="item.image" class="h-10 w-10 rounded border object-cover bg-zinc-50" />
                <div class="flex flex-col truncate">
                  <span class="font-semibold text-zinc-900 dark:text-zinc-100">{{ item.name }}</span>
                  <span class="text-[11px] text-zinc-400 truncate">{{ item.description || 'No description' }}</span>
                </div>
              </td>
              <td class="p-4 uppercase text-[10px] font-bold tracking-widest text-zinc-500">{{ item.category }}</td>
              <td class="p-4 font-medium text-zinc-900 dark:text-zinc-100">${{ item.price.toFixed(2) }}</td>
              <td class="p-4">
                <div class="flex items-center gap-2">
                  <div :class="item.stock > 5 ? 'bg-emerald-500' : 'bg-rose-500'" class="h-1.5 w-1.5 rounded-full shadow-sm"></div>
                  <span class="text-xs font-medium">{{ item.stock }} units</span>
                </div>
              </td>
              <td class="p-4 text-xs text-zinc-400">{{ formatDate(item.createdAt) }}</td>
              <td class="p-4 text-right">
                <NuxtLink 
                  :to="`/inventory/${item._id}`" 
                  class="inline-flex items-center gap-2 h-8 px-3 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-[11px] font-bold transition-all"
                >
                  <Eye class="w-3.5 h-3.5" /> DETAIL
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex items-center justify-between px-2">
      <span class="text-xs text-zinc-500">Total products: <b>{{ store.total }}</b></span>
      <div class="flex items-center gap-4">
        <button @click="page--" :disabled="page === 1" class="h-8 w-8 flex items-center justify-center rounded border border-zinc-200 dark:border-zinc-800 disabled:opacity-20 hover:bg-zinc-50"><ChevronLeft class="w-4 h-4"/></button>
        <span class="text-[11px] font-black uppercase tracking-widest">Page {{ page }}</span>
        <button @click="page++" :disabled="page * 10 >= store.total" class="h-8 w-8 flex items-center justify-center rounded border border-zinc-200 dark:border-zinc-800 disabled:opacity-20 hover:bg-zinc-50"><ChevronRight class="w-4 h-4"/></button>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm">
        <div class="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-full max-w-xl rounded-2xl shadow-2xl p-8 space-y-6 animate-in zoom-in-95 duration-300">
          <div class="flex justify-between items-center border-b pb-4">
            <h2 class="text-xl font-bold tracking-tight">Create New Product</h2>
            <button @click="isModalOpen = false" class="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md"><X class="w-5 h-5"/></button>
          </div>
          
          <form @submit.prevent="handleSave" class="space-y-5">
            <div class="flex items-center gap-6 p-4 border rounded-xl bg-zinc-50/50 dark:bg-zinc-900/50 border-dashed">
              <div class="h-20 w-20 rounded-lg bg-white dark:bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-200">
                <img v-if="imagePreview" :src="imagePreview" class="h-full w-full object-cover" />
                <ImagePlus v-else class="w-6 h-6 text-zinc-300" />
              </div>
              <div class="space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-400 block tracking-widest underline cursor-pointer">
                  Select Product Image
                  <input type="file" @change="onFileChange" class="hidden" accept="image/*" />
                </label>
                <p class="text-[10px] text-zinc-400 italic">Recommended: 800x800px JPG/PNG</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="col-span-2 space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-500 ml-1">Product Name</label>
                <input v-model="form.name" class="w-full h-11 px-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-zinc-900 dark:focus:border-zinc-100" required />
              </div>
              <div class="space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-500 ml-1">Price ($)</label>
                <input v-model="form.price" type="number" step="0.01" class="w-full h-11 px-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none" required />
              </div>
              <div class="space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-500 ml-1">Current Stock</label>
                <input v-model="form.stock" type="number" class="w-full h-11 px-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none" required />
              </div>
              <div class="col-span-2 space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-500 ml-1">Category</label>
                <select v-model="form.category" class="w-full h-11 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm outline-none focus:border-zinc-400" required>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Food">Food</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>
              <div class="col-span-2 space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-500 ml-1">Description</label>
                <textarea v-model="form.description" rows="3" class="w-full p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none resize-none"></textarea>
              </div>
            </div>

            <button 
              type="submit" 
              class="w-full h-12 bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 rounded-lg font-bold text-sm shadow-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
              :disabled="store.isLoading"
            >
              {{ store.isLoading ? 'Uploading...' : 'Save Product Data' }}
            </button>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>