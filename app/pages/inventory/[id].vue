<template>
  <div class="min-h-screen bg-white dark:bg-zinc-950 p-1 lg:p-10">
    <div v-if="store.isLoading" class="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <Loader2 class="w-12 h-12 animate-spin text-indigo-600" />
      <p class="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Fetching Product Data...</p>
    </div>

    <div v-else-if="!product" class="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in zoom-in-95">
      <div class="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-full">
        <PackageSearch class="w-16 h-16 text-zinc-300" />
      </div>
      <div class="space-y-2">
        <h2 class="text-2xl font-black tracking-tighter">Product Not Found</h2>
        <p class="text-zinc-500 max-w-xs mx-auto text-sm">The product you are looking for might have been deleted or the link is incorrect.</p>
      </div>
      <NuxtLink to="/" class="h-11 px-8 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
        <ArrowLeft class="w-4 h-4" /> Back to Dashboard
      </NuxtLink>
    </div>

    <div v-else class="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-indigo-500 transition">
          <ArrowLeft class="w-4 h-4 p-1 rounded-full bg-zinc-100 dark:bg-zinc-800 group-hover:bg-indigo-500 group-hover:text-white transition" /> 
          Back to Dashboard
        </NuxtLink>
        
        <div class="flex gap-3">
          <button @click="openEdit" class="h-11 px-6 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition shadow-xl shadow-indigo-500/20 flex items-center gap-2">
            <Pencil class="w-3.5 h-3.5" /> Edit Product
          </button>
          <button @click="showDeleteConfirm = true" class="h-11 px-4 bg-rose-50 dark:bg-rose-500/10 text-rose-600 rounded-2xl hover:bg-rose-600 hover:text-white transition">
            <Trash2 class="w-4 h-4" />
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white dark:bg-zinc-900/40 p-8 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm backdrop-blur-xl">
        
        <div class="lg:col-span-5 aspect-square rounded-[32px] overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl shadow-indigo-500/5 bg-zinc-50 dark:bg-zinc-900">
          <img :src="product.image" class="w-full h-full object-cover hover:scale-110 transition duration-1000" />
        </div>

        <div class="lg:col-span-7 space-y-8 py-4 flex flex-col justify-center">
          <div class="space-y-4">
            <span class="inline-block px-4 py-1.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              {{ product.category }}
            </span>
            <h1 class="text-3xl md:text-6xl uppercase font-black tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none">{{ product.name }}</h1>
            <p class="text-5xl font-black font-mono text-indigo-600 tracking-tighter">${{ product.price?.toLocaleString() }}</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-6 rounded-[32px] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700 space-y-1">
              <p class="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Available Stock</p>
              <div class="flex items-end gap-2">
                <p class="text-3xl font-black tabular-nums">{{ product.stock }}</p>
                <p class="text-xs font-bold text-zinc-500 mb-1">Units</p>
              </div>
            </div>
            <div class="p-6 rounded-[32px] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700 space-y-1">
              <p class="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Added On</p>
              <p class="text-xl font-black tracking-tighter">{{ new Date(product.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) }}</p>
            </div>
          </div>

          <div class="space-y-3">
            <h3 class="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Full Description</h3>
            <p class="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed text-lg italic">
              "{{ product.description || 'No detailed description provided for this item yet.' }}"
            </p>
          </div>
        </div>
      </div>
    </div>


        <Transition name="model">
      <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm">
        <div class="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-full max-w-xl rounded-2xl shadow-2xl p-8 space-y-6 animate-in zoom-in-95 duration-300">
          <div class="flex justify-between items-center border-b pb-4">
            <h2 class="text-xl font-bold tracking-tight">Edit Product</h2>
            <button @click="isModalOpen = false" class="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md"><X class="w-5 h-5"/></button>
          </div>
          
          <form @submit.prevent="handleUpdate" class="space-y-5">
            <div class="flex items-center gap-6 p-4 border rounded-xl bg-zinc-50/50 dark:bg-zinc-900/50 border-dashed">
               <div class="h-24 w-24 rounded-2xl overflow-hidden border-2 border-white dark:border-zinc-700 shadow-xl">
                <img :src="imagePreview || product.image" class="h-full w-full object-cover" />
              </div>
              <div class="space-y-1">
                <label class="text-[11px] font-bold uppercase text-zinc-400 block tracking-widest underline cursor-pointer">
                  Change Product Image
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
              {{ store.isLoading ? 'Processing...' : 'Save Changes' }}
            </button>
          </form>
        </div>
      </div>
    </Transition>

    <div v-if="showDeleteConfirm" class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
      <div class="bg-white dark:bg-zinc-900 p-10 rounded-[40px] max-w-sm w-full text-center space-y-8 animate-in zoom-in-95">
        <div class="h-24 w-24 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-[32px] flex items-center justify-center mx-auto rotate-12">
          <Trash2 class="w-10 h-10" />
        </div>
        <div class="space-y-2">
          <h3 class="text-2xl font-black tracking-tighter">Are you sure?</h3>
          <p class="text-sm text-zinc-500 leading-relaxed">This will permanently delete <span class="font-bold text-zinc-900 dark:text-zinc-100">"{{ product?.name }}"</span> from your inventory.</p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <button @click="handleDelete" class="h-12 bg-rose-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-700 transition">Delete</button>
          <button @click="showDeleteConfirm = false" class="h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-zinc-200 transition">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft, Pencil, Trash2, X, Loader2, PackageSearch } from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

// MUHIIM: Waxaan u beddelay logic-ga inuu si toos ah API-ga u waco haddii store-ka xogtiisa la waayo
const product = computed(() => store.items.find(p => p._id === route.params.id))

onMounted(async () => {
  if (!product.value) {
    // Haddii qofku si toos ah u soo galo link-ga, soo rami xogta
    await store.fetchPage(1) 
  }
})

const isModalOpen = ref(false)
const showDeleteConfirm = ref(false)

const form = ref({ name: '', price: '', category: '', stock: '', description: '' })
const selectedFile = ref(null)
const imagePreview = ref(null)

const openEdit = () => {
  form.value = { ...product.value }
  isModalOpen.value = true
}

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

const handleUpdate = async () => {
  const fd = new FormData()
  Object.keys(form.value).forEach(key => fd.append(key, form.value[key]))
  if (selectedFile.value) fd.append('image', selectedFile.value)

  const res = await store.updateProduct(product.value._id, fd)
  if (res) {
    isModalOpen.value = false
    // Refresh the specific data or redirect
    router.push('/')
  }
}

const handleDelete = async () => {
  const res = await store.deleteProduct(product.value._id)
  if (res) {
    showDeleteConfirm.value = false
    router.push('/')
  }
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.95); }

/* Custom selection color */
::selection {
  background: #4f46e5;
  color: white;
}
</style>