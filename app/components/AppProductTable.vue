<script setup>
import { 
  Search, Trash2, Pencil, ChevronLeft, ChevronRight, 
  Eye,
  Plus,
  ImagePlus,
  Filter
} from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const store = useProductStore()
const page = ref(1)
const search = ref('')
const selectedFile = ref(null)
const imagePreview = ref(null)
const isModalOpen = ref(null)
const editingId = ref(null)

const load = () => store.fetchPage(page.value, search.value)
watch([page, search], load)
onMounted(load)

const form = ref({ name: '', price: 0, stock: 0, category: '', description: '' })

const getStockClass = (qty) => {
  if (qty > 10) return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
  if (qty > 0) return 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
  return 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
}

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

const openAddModal = async () => {
  form.value = { name: '', price: 0, stock: 0, category: '', description: ''};
  isModalOpen.value = true;
}
const handleSave = async () => {
  const fd = new FormData()
  Object.keys(form.value).forEach(key => fd.append(key, form.value[key]))
  if (selectedFile.value) fd.append('image', selectedFile.value)

  const res = await store.addProduct(fd);

  if (res.success) isModalOpen.value = false
}




</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row items-center justify-end gap-4 p-2">
    
    <div class="relative group w-full md:w-72 transition-all duration-500 focus-within:md:w-96">
      <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search class="h-4 w-4 text-zinc-400 group-focus-within:text-indigo-500 transition-colors duration-300" />
      </div>
      <input 
        v-model="search" 
        type="text" 
        placeholder="Search products..." 
        class="w-full h-12 pl-11 pr-4 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-sm font-medium outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-300 placeholder:text-zinc-500" 
      />
    </div>

    <div class="flex items-center gap-3 w-full md:w-auto">
      <button class="h-12 w-12 flex items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all active:scale-95">
        <Filter class="w-4 h-4 text-zinc-500" />
      </button>

      <button 
        @click="openAddModal" 
        class="flex-1 md:flex-none h-12 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all active:scale-[0.98] group"
      >
        <Plus class="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
        <span>Add Product</span>
      </button>
    </div>

  </div>
     
    </div>

    <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/50 overflow-hidden shadow-sm relative">
      <div v-if="store.isLoading" class="absolute inset-0 z-10 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-[1px] flex items-center justify-center">
        <div class="h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm min-w-max">
          <thead>
            <tr class="bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-500 font-bold uppercase text-[10px] tracking-widest border-b border-zinc-200 dark:border-zinc-800">
              <th class="h-12 px-6 text-left">Product</th>
              <th class="h-12 px-6 text-left">Category</th>
              <th class="h-12 px-6 text-left">Descripton</th>
              <th class="h-12 px-6 text-left">Price</th>
              <th class="h-12 px-6 text-left">Stock</th>
              <th class="h-12 px-6 text-left">Added On</th>
              <th class="h-12 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-100 dark:divide-zinc-900">
            <tr v-for="item in store.items" :key="item._id" class="group hover:bg-zinc-50/30 dark:hover:bg-zinc-900/30 transition-colors">
              <td class="px-6 py-4 flex items-center gap-3">
                <img :src="item.image" class="h-12 w-12 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800 shadow-sm" />
                <div class="flex flex-col">
                  <span class="font-black text-zinc-900 dark:text-zinc-100">{{ item.name }}</span>
                  <span class="text-[10px] text-zinc-400 font-mono italic">ID: {{ item._id.slice(-6).toUpperCase() }}</span>
                </div>
              </td>
              <td class="px-6 py-4 uppercase font-bold text-[10px] text-zinc-500">{{ item.category }}</td>
              <td class="px-6 py-4 uppercase font-bold text-[10px] text-zinc-500">{{ item.description }}</td>
              <td class="px-6 py-4 font-black text-indigo-600 dark:text-indigo-400">${{ item.price }}</td>
              <td class="px-6 py-4">
                <span :class="getStockClass(item.stock)" class="px-3 py-1 rounded-full text-[10px] font-black uppercase">
                  {{ item.stock }} in stock
                </span>
              </td>
              <td class="px-6 py-4 text-[10px] text-zinc-400 font-mono italic">{{ new Date(item.createdAt).toLocaleDateString() }}</td>
             <td class="px-6 py-4">
              <div class="flex items-center justify-end gap-2">
                <NuxtLink 
                  :to="`/inventory/${item._id}`" 
                  class="p-2.5 text-zinc-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-xl transition"
                >
                  <Eye class="w-4 h-4" />
                </NuxtLink>

    
              </div>
            </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex items-center justify-between px-2">
      <p class="text-[10px] text-zinc-500 font-black uppercase">Total: {{ store.total }} products</p>
      <div class="flex gap-2">
        <button @click="page--" :disabled="page === 1" class="h-9 w-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 disabled:opacity-20"><ChevronLeft class="h-4 w-4"/></button>
        <button @click="page++" :disabled="page * 10 >= store.total" class="h-9 w-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 disabled:opacity-20"><ChevronRight class="h-4 w-4"/></button>
      </div>
    </div>



  <Transition name="modal">
      <div v-if="isModalOpen" class="fixed -top-10 inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm">
        <div class="relative w-full max-w-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[32px] p-8 shadow-2xl animate-in zoom-in-95">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-black tracking-tight">Add New Product</h2>
            <button @click="isModalOpen = false" class="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"><X class="w-5 h-5"/></button>
          </div>
          
          <form  @submit.prevent="handleSave" class="space-y-5">
            <div class="flex items-center gap-4 p-4 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/30">
              <div class="h-16 w-16 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-700">
                <img v-if="imagePreview" :src="imagePreview" class="h-full w-full object-cover" />
                <ImagePlus v-else class="w-5 h-5 text-zinc-400" />
              </div>
              <label class="text-[10px] font-black uppercase text-indigo-500 cursor-pointer hover:text-indigo-600 transition">
                Add Product Image
                <input type="file" @change="onFileChange" class="hidden" accept="image/*" />
              </label>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="col-span-2 space-y-1.5">
                <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Name</label>
                <input v-model="form.name" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Price ($)</label>
                <input v-model="form.price" type="number" step="0.01" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition font-mono" required="" />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Stock</label>
                <input v-model="form.stock"  type="number" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition font-mono" required />
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Category</label>
              <input v-model="form.category" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" required />
            </div>

             <div class="space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Description</label>
              <textarea  v-model="form.description" class="w-full max-h-22 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" required />
            </div>



         <div >
             <button type="submit" class="w-full h-14 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-500/20 active:scale-95 transition" :disabled="store.isLoading">
              {{ store.isLoading ? 'Processing...' : 'Save Product Data' }}
            </button>
         </div>
          </form>
        </div>
      </div>
    </Transition>

        <Transition name="fade">
      <div 
        v-if="isModalOpen" 
        @click="" 
        class="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
      ></div>
    </Transition>
</template>