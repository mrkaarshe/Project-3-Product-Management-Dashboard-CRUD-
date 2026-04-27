<template>
  <div v-if="product" class="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
    
    <div class="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-6">
      <NuxtLink to="/inventory" class="flex items-center gap-2 text-xs font-black uppercase text-zinc-400 hover:text-indigo-500 transition">
        <ArrowLeft class="w-4 h-4" /> Back to Inventory
      </NuxtLink>
      
      <div class="flex gap-3">
        <button @click="isModalOpen = true" class="h-10 px-5 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-black uppercase hover:bg-zinc-50 dark:hover:bg-zinc-900 transition flex items-center gap-2">
          <Pencil class="w-3.5 h-3.5" /> Edit
        </button>
        
        <button v-if="!showDeleteConfirm" @click="showDeleteConfirm = true" class="h-10 px-5 bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 rounded-xl text-xs font-black uppercase hover:bg-rose-100 transition flex items-center gap-2">
          <Trash2 class="w-3.5 h-3.5" /> Delete
        </button>
        
        <div v-else class="flex items-center gap-2 animate-in zoom-in-95">
          <span class="text-[10px] font-black text-rose-500 uppercase mr-2">Confirm Delete?</span>
          <button @click="handleDelete" class="h-10 px-4 bg-rose-600 text-white rounded-xl text-xs font-black">Yes</button>
          <button @click="showDeleteConfirm = false" class="h-10 px-4 bg-zinc-200 dark:bg-zinc-800 rounded-xl text-xs font-black">No</button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div class="aspect-square rounded-[40px] overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl">
        <img :src="product.image" class="w-full h-full object-cover" />
      </div>

      <div class="space-y-8 py-4">
        <div class="space-y-4">
          <span class="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
            {{ product.category }}
          </span>
          <h1 class="text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50 leading-tight">
            {{ product.name }}
          </h1>
          <p class="text-xl font-mono font-black text-indigo-600 dark:text-indigo-400">
            ${{ product.price?.toLocaleString() }}
          </p>
        </div>

        <div class="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 space-y-4">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Stock Level</span>
            <span :class="product.stock > 0 ? 'text-emerald-500' : 'text-rose-500'" class="text-xs font-black uppercase">
              {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
            </span>
          </div>
          <div class="h-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div class="h-full bg-indigo-600 transition-all duration-1000" :style="{ width: Math.min(product.stock, 100) + '%' }"></div>
          </div>
          <p class="text-[10px] font-bold text-zinc-500 italic">Current units: {{ product.stock }}</p>
        </div>

        <div class="space-y-3">
          <h3 class="text-xs font-black uppercase tracking-widest text-zinc-400">Description</h3>
          <p class="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
            {{ product.description || 'No description provided for this product yet. Update the details to include one.' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft, Pencil, Trash2 } from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

const product = computed(() => store.items.find(p => p._id === route.params.id))
const showDeleteConfirm = ref(false)

const handleDelete = async () => {
  await store.deleteProduct(product.value._id)
  router.push('/inventory')
}
</script>