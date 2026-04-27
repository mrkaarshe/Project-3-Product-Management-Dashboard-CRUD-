<template>
  <div class="p-0 space-y-10 animate-in fade-in duration-700 slide-in-from-top-2">
    <header class="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div class="space-y-2">
        <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-500">
          <Layout class="w-3.5 h-3.5" />
          <span>Dashboard / Inventory</span>
        </div>
        <h1 class="text-4xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">Product Hub</h1>
        <p class="text-sm text-zinc-500 font-medium italic">Manage and track your full inventory database.</p>
      </div>
      <button @click="openAddModal" class="h-12 px-8 bg-indigo-600 text-white rounded-2xl text-sm font-black flex items-center gap-2 shadow-xl shadow-indigo-500/20 active:scale-95 transition">
        <Plus class="w-4 h-4" /> Add Product
      </button>
    </header>

    <section class="space-y-12">
      <StatsCards />
      <AppProductTable @edit="openEditModal" />
    </section>

    <Transition name="modal">
      <div v-if="isModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm">
        <div class="relative w-full max-w-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[32px] p-8 shadow-2xl animate-in zoom-in-95">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-black tracking-tight">{{ isEditing ? 'Edit Product' : 'Add New' }}</h2>
            <button @click="isModalOpen = false" class="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"><X class="w-5 h-5"/></button>
          </div>
          
          <form @submit.prevent="handleSave" class="space-y-5">
            <div class="flex items-center gap-4 p-4 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/30">
              <div class="h-16 w-16 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-700">
                <img v-if="imagePreview" :src="imagePreview" class="h-full w-full object-cover" />
                <ImagePlus v-else class="w-5 h-5 text-zinc-400" />
              </div>
              <label class="text-[10px] font-black uppercase text-indigo-500 cursor-pointer hover:text-indigo-600 transition">
                Change Product Image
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
                <input v-model="form.price" type="number" step="0.01" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition font-mono" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Stock</label>
                <input v-model="form.stock" type="number" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition font-mono" required />
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-1">Category</label>
              <input v-model="form.category" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm outline-none focus:border-indigo-500 transition" required />
            </div>

            <button type="submit" class="w-full h-14 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-500/20 active:scale-95 transition" :disabled="store.isLoading">
              {{ store.isLoading ? 'Processing...' : 'Save Product Data' }}
            </button>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { Layout, Plus, X, ImagePlus } from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const store = useProductStore()
const isModalOpen = ref(false)
const isEditing = ref(false)
const editingId = ref(null)

const form = ref({ name: '', price: 0, stock: 0, category: '', description: '' })
const selectedFile = ref(null)
const imagePreview = ref(null)

const openAddModal = () => {
  isEditing.value = false
  form.value = { name: '', price: 0, stock: 0, category: '', description: '' }
  imagePreview.value = null
  isModalOpen.value = true
}

const openEditModal = (item) => {
  isEditing.value = true
  editingId.value = item._id
  form.value = { ...item }
  imagePreview.value = item.image
  isModalOpen.value = true
}

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

const handleSave = async () => {
  const fd = new FormData()
  Object.keys(form.value).forEach(key => fd.append(key, form.value[key]))
  if (selectedFile.value) fd.append('image', selectedFile.value)

  const res = isEditing.value 
    ? await store.updateProduct(editingId.value, fd)
    : await store.addProduct(fd)

  if (res.success) isModalOpen.value = false
}
</script>