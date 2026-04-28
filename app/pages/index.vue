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

    </header>

    <section class="space-y-12">
      <StatsCards />
      <AppProductTable @edit="openEditModal" />
    </section>

    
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