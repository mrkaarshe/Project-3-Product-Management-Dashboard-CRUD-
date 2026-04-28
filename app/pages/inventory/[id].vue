<template>
  <div v-if="product" class="max-w-7xl  space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
    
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

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white dark:bg-zinc-900/40 p-8 rounded-xl border border-zinc-100 dark:border-zinc-800 shadow-sm backdrop-blur-xl">
      
      <div class="lg:col-span-4 aspect-square rounded-[32px] overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl shadow-indigo-500/5">
        <img :src="product.image" class="w-full h-full object-cover hover:scale-110 transition duration-1000" />
      </div>

      <div class="lg:col-span-5 space-y-8 flex flex-col justify-start">
        <div class="space-y-3">
          <span class="inline-block px-4 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
            {{ product.category }}
          </span>
          <h1 class="text-5xl uppercase font-black tracking-tighter text-zinc-900 dark:text-zinc-50">{{ product.name }}</h1>
          <p class="text-4xl font-black font-mono text-indigo-600 tracking-tighter">${{ product.price?.toLocaleString() }}</p>
        </div>

        <div class="grid grid-cols-1 gap-4">
          <div class="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700 space-y-2">
            <p class="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Available Stock</p>
            <p class="text-2xl font-black tabular-nums">{{ product.stock }} <span class="text-xs text-zinc-500">Units</span></p>
          </div>
          <div class="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700 space-y-2">
            <p class="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Entry Date</p>
            <p class="text-sm font-black uppercase tracking-tighter">{{ new Date(product.createdAt).toLocaleDateString() }}</p>
          </div>
        </div>

        <div class="space-y-3">
          <h3 class="text-[10px] font-black uppercase tracking-widest text-zinc-400">Description</h3>
          <p class="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
            {{ product.description || 'No detailed description provided yet.' }}
          </p>
        </div>
      </div>
    </div>

    <Transition name="modal">
      <div v-if="isModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md">
        <div class="relative w-full max-w-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[40px] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
          <div class="flex justify-between items-center mb-8">
            <h2 class="text-3xl font-black tracking-tighter">Edit Product Details</h2>
            <button @click="isModalOpen = false" class="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl hover:rotate-90 transition duration-300"><X class="w-5 h-5"/></button>
          </div>

          <form @submit.prevent="handleUpdate" class="grid grid-cols-2 gap-6">
            <div class="col-span-2 flex items-center gap-6 p-4 border-2 border-dashed border-zinc-100 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/30">
              <div class="h-24 w-24 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
                <img :src="imagePreview || product.image" class="h-full w-full object-cover" />
              </div>
              <div class="space-y-1">
                <label class="block text-[10px] font-black uppercase text-indigo-500 cursor-pointer">
                  Upload New Image
                  <input type="file" @change="onFileChange" class="hidden" accept="image/*" />
                </label>
                <p class="text-[10px] text-zinc-400 font-medium italic">High-res PNG or JPG recommended.</p>
              </div>
            </div>

            <div class="col-span-2 space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 ml-1">Product Name</label>
              <input v-model="form.name" type="text" class="w-full h-12 px-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" />
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 ml-1">Price ($)</label>
              <input v-model="form.price" type="number" class="w-full h-12 px-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" />
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 ml-1">Category</label>
              <input v-model="form.category" type="text" class="w-full h-12 px-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" />
            </div>

            <div class="col-span-2 space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 ml-1">Full Description</label>
              <textarea v-model="form.description" rows="3" class="w-full p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition resize-none"></textarea>
            </div>

            <button type="submit" class="col-span-2 h-14 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-500/20 active:scale-95 transition" :disabled="store.isLoading">
              {{ store.isLoading ? 'Updating Product...' : 'Confirm & Update Changes' }}
            </button>
          </form>
        </div>
      </div>
    </Transition>

    <div v-if="showDeleteConfirm" class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
      <div class="bg-white dark:bg-zinc-900 p-8 rounded-[32px] max-w-sm w-full text-center space-y-6 animate-in zoom-in-95">
        <div class="h-20 w-20 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center mx-auto">
          <Trash2 class="w-10 h-10" />
        </div>
        <div class="space-y-2">
          <h3 class="text-xl font-black">Are you sure?</h3>
          <p class="text-sm text-zinc-500">This action cannot be undone. This product will be permanently removed.</p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <button @click="handleDelete" class="h-12 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest">Delete</button>
          <button @click="showDeleteConfirm = false" class="h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-black text-xs uppercase tracking-widest">Cancel</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ArrowLeft, Pencil, Trash2, X } from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

const product = computed(() => store.items.find(p => p._id === route.params.id))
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
  if (res.success) {
    isModalOpen.value = false
    router.push('/')
    
  }
}

const handleDelete = async () => {
  await store.deleteProduct(product.value._id)
  router.push('/')
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.3s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>