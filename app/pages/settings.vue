<template>
  <div class="min-h-screen space-y-10 animate-in fade-in duration-700 pb-20">
    
    <header class="space-y-2">
      <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-500">
        <Settings class="w-3.5 h-3.5" />
        <span>System</span>
        <span class="text-zinc-300 dark:text-zinc-800">/</span>
        <span class="text-zinc-900 dark:text-zinc-100">Preferences</span>
      </div>
      <h1 class="text-4xl font-black tracking-tighter text-zinc-900 dark:text-white">Settings</h1>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div class="lg:col-span-2 space-y-8">
        
        <section class="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-[32px] p-8 shadow-sm">
          <div class="flex items-center gap-4 mb-8">
            <div class="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl text-indigo-600">
              <Palette :size="22" />
            </div>
            <div>
              <h2 class="text-lg font-black tracking-tight">Theme Appearance</h2>
              <p class="text-xs text-zinc-500 font-medium">Customize how the interface looks.</p>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-4">
            <button v-for="mode in ['light', 'dark', 'system']" :key="mode"
              @click="$colorMode.preference = mode" 
              :class="$colorMode.preference === mode ? 'ring-2 ring-indigo-600 border-transparent bg-white dark:bg-zinc-900 shadow-xl' : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30'"
              class="group flex flex-col items-center gap-3 p-6 border rounded-2xl transition-all active:scale-95 capitalize">
              <component :is="mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor" 
                :size="24" :class="$colorMode.preference === mode ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white'" />
              <span class="text-xs font-bold uppercase tracking-widest">{{ mode }}</span>
            </button>
          </div>
        </section>

        <section class="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-[32px] p-8 shadow-sm">
          <form @submit.prevent="handleSave" class="space-y-10">
            
            <div class="flex flex-col md:flex-row items-center gap-8 p-6 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-3xl border border-zinc-100 dark:border-zinc-800">
              <div class="relative group">
                <div class="h-32 w-32 rounded-[40px] overflow-hidden ring-4 ring-white dark:ring-zinc-800 shadow-2xl bg-indigo-50 dark:bg-indigo-900/20">
                  <img :src="imagePreview || store.user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${store.user?.name || 'User'}`" 
                       class="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <label class="absolute -bottom-2 -right-2 p-3 bg-indigo-600 text-white rounded-2xl shadow-xl cursor-pointer hover:bg-indigo-700 active:scale-90 transition-all">
                  <Camera :size="18" />
                  <input type="file" @change="onFileChange" class="hidden" accept="image/*" />
                </label>
              </div>

              <div class="text-center md:text-left space-y-2">
                <h3 class="text-xl font-black tracking-tight">Avatar Image</h3>
                <p class="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Role: {{ store.user?.role || 'Guest' }}</p>
                <div v-if="selectedFile" class="text-[10px] bg-indigo-500/10 text-indigo-500 px-2 py-1 rounded-md font-bold">
                  New image ready to upload
                </div>
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Username / Display Name</label>
              <div class="relative">
                <User class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" :size="18" />
                <input 
                  required 
                  v-model="form.name" 
                  type="text" 
                  class="w-full h-14 pl-12 pr-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                />
              </div>
            </div>

            <div class="flex items-center justify-end border-t border-zinc-100 dark:border-zinc-800 pt-8">
              <button type="submit" :disabled="store.isLoading" class="h-14 w-full md:w-1/3 px-10 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:opacity-90 active:scale-95 transition-all disabled:opacity-50">
                {{ store.isLoading ? 'Updating...' : 'Update Profile' }}
              </button>
            </div>
          </form>
        </section>
      </div>

      <div class="space-y-8">
        <section class="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl p-8 shadow-sm text-center">
          <div class="p-4 bg-rose-50 dark:bg-rose-500/10 rounded-3xl text-rose-600 inline-block mb-4">
            <LogOut :size="24" />
          </div>
          <h2 class="text-lg font-black tracking-tight mb-1 text-zinc-900 dark:text-white">Finish Session</h2>
          <p class="text-xs text-zinc-500 font-medium mb-8">Securely exit your account.</p>
          <button @click="handleLogout" class="w-full py-4 bg-rose-50 dark:bg-rose-500/10 text-rose-600 hover:bg-rose-600 hover:text-white rounded-2xl transition-all text-[10px] font-black uppercase tracking-widest shadow-sm">
            Logout Account
          </button>
        </section>
      </div>

    </div>
  </div>
</template>

<script setup>
import { Palette, Sun, Moon, Monitor, Settings, User, LogOut, Camera } from 'lucide-vue-next'
import { useProfileStore } from '@/stores/profile'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const store = useProfileStore()
const colorMode = useColorMode()

// 1. Initial State from Cookie (ProfileStore provides this)
const form = reactive({
  name: store.user?.name || ''
})

const selectedFile = ref(null)
const imagePreview = ref(null)

// 2. Sync form with Store User
watch(() => store.user, (u) => {
  if (u) form.name = u.name
}, { immediate: true })

// 3. Handle Local Image Preview
const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    imagePreview.value = URL.createObjectURL(file)
  }
}

// 4. Update Profile Logic
const handleSave = async () => {
  const fd = new FormData()
  fd.append('name', form.name)
  if (selectedFile.value) fd.append('avatar', selectedFile.value)

  await store.updateProfile(fd)
  
  // Nadiifi preview kadib markii la save-gareeyo
  selectedFile.value = null
  imagePreview.value = null
}

const handleLogout = () => {
  userStore.logout()
}
</script>