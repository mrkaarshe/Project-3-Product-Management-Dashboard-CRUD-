<script setup>
import { 
  Search, Trash2, Pencil, ChevronLeft, ChevronRight 
} from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const store = useProductStore()
const page = ref(1)
const search = ref('')

const load = () => store.fetchPage(page.value, search.value)
watch([page, search], load)
onMounted(load)

const getStockClass = (qty) => {
  if (qty > 10) return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
  if (qty > 0) return 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
  return 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
}

const deletingId = ref(null) 
const confirmDelete = (id) => deletingId.value = id
const cancelDelete = () => deletingId.value = null
const processDelete = async (id) => {
  await store.deleteProduct(id)
  deletingId.value = null
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row justify-between gap-4 items-center">
      <div class="relative flex-1 md:w-64">
        <Search class="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
        <input v-model="search" placeholder="Search products..." class="pl-9 h-10 w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500" />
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
              <th class="h-12 px-6 text-left">Price</th>
              <th class="h-12 px-6 text-left">Stock</th>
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
              <td class="px-6 py-4 font-black text-indigo-600 dark:text-indigo-400">${{ item.price }}</td>
              <td class="px-6 py-4">
                <span :class="getStockClass(item.stock)" class="px-3 py-1 rounded-full text-[10px] font-black uppercase">
                  {{ item.stock }} in stock
                </span>
              </td>
             <td class="px-6 py-4">
              <div class="flex items-center justify-end gap-2">
                <NuxtLink 
                  :to="`/inventory/${item._id}`" 
                  class="p-2.5 text-zinc-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-xl transition"
                >
                  <Eye class="w-4 h-4" />
                </NuxtLink>

                <button @click="$emit('edit', item)" class="p-2.5 text-zinc-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-xl transition">
                  <Pencil class="w-4 h-4" />
                </button>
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
  </div>
</template>