<template>
  <div class="min-h-screen space-y-10 animate-in fade-in duration-700">
    
    <header class="space-y-2">
      <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-500">
        <Settings class="w-3.5 h-3.5" />
        <span>System</span>
        <span class="text-zinc-300 dark:text-zinc-800">/</span>
        <span class="text-zinc-900 dark:text-zinc-100">Preferences</span>
      </div>
      <h1 class="text-4xl font-black tracking-tighter text-zinc-900 dark:text-white">Settings</h1>
      <p class="text-sm text-zinc-500 font-medium max-w-lg">
        Customize your workspace environment, manage security, and update your profile information.
      </p>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div class="lg:col-span-2 space-y-8">
        
        <section class="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl p-8 shadow-sm">
          <div class="flex items-center gap-4 mb-8">
            <div class="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl text-indigo-600">
              <Palette :size="22" />
            </div>
            <div>
              <h2 class="text-lg font-black tracking-tight">Theme Appearance</h2>
              <p class="text-xs text-zinc-500 font-medium">Customize how the interface looks on your device.</p>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-4">
            <button @click="$colorMode.preference = 'light'" 
              :class="$colorMode.preference === 'light' ? 'ring-2 ring-indigo-600 border-transparent bg-white shadow-lg' : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30'"
              class="group flex flex-col items-center gap-3 p-6 border rounded-2xl transition-all active:scale-95">
              <Sun :size="24" :class="$colorMode.preference === 'light' ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-900'" class="transition-colors" />
              <span class="text-xs font-bold uppercase tracking-widest">Light</span>
            </button>

            <button @click="$colorMode.preference = 'dark'" 
              :class="$colorMode.preference === 'dark' ? 'ring-2 ring-indigo-600 border-transparent bg-zinc-900 shadow-lg' : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30'"
              class="group flex flex-col items-center gap-3 p-6 border rounded-2xl transition-all active:scale-95">
              <Moon :size="24" :class="$colorMode.preference === 'dark' ? 'text-indigo-400' : 'text-zinc-400 group-hover:text-white'" class="transition-colors" />
              <span class="text-xs font-bold uppercase tracking-widest">Dark</span>
            </button>

            <button @click="$colorMode.preference = 'system'" 
              :class="$colorMode.preference === 'system' ? 'ring-2 ring-indigo-600 border-transparent bg-white dark:bg-zinc-900 shadow-lg' : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30'"
              class="group flex flex-col items-center gap-3 p-6 border rounded-2xl transition-all active:scale-95">
              <Monitor :size="24" :class="$colorMode.preference === 'system' ? 'text-indigo-500' : 'text-zinc-400 group-hover:text-indigo-500'" class="transition-colors" />
              <span class="text-xs font-bold uppercase tracking-widest">System</span>
            </button>
          </div>
        </section>

        <section class="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl p-8 shadow-sm">
          <div class="flex items-center gap-4 mb-8">
            <div class="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl text-zinc-600 dark:text-zinc-400">
              <User :size="22" />
            </div>
            <div>
              <h2 class="text-lg font-black tracking-tight">Public Profile</h2>
              <p class="text-xs text-zinc-500 font-medium">Update your personal details and account role.</p>
            </div>
          </div>

          <form @submit.prevent="handleSave" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-zinc-400">Full Name</label>
                <input required v-model="form.name" type="text" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:border-indigo-500 outline-none transition-all" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email Address</label>
                <input required v-model="form.email" type="email" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:border-indigo-500 outline-none transition-all" />
              </div>
              <div class="space-y-2 md:col-span-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-zinc-400">Professional Role</label>
                <input required v-model="form.role" type="text" class="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:border-indigo-500 outline-none transition-all" />
              </div>
            </div>
            
            <button type="submit" :disabled="store.loading" class="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-8 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg disabled:opacity-50">
              {{ store.loading ? 'Saving...' : 'Save Changes' }}
            </button>
          </form>
        </section>
      </div>

      <div class="space-y-8">
        <section class="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl p-8 shadow-sm">
          <div class="flex items-center gap-4 mb-8">
            <div class="p-3 bg-rose-50 dark:bg-rose-500/10 rounded-2xl text-rose-600">
              <LogOut :size="22" />
            </div>
            <div>
              <h2 class="text-lg font-black tracking-tight text-rose-600">Session</h2>
              <p class="text-xs text-zinc-500 font-medium">Logout from your current session.</p>
            </div>
          </div>
          <button @click="handleLogout" class="w-full flex items-center justify-center gap-3 px-4 py-3 bg-rose-50 dark:bg-rose-500/10 text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-xl transition-all text-sm font-bold">
            Logout Account
          </button>
        </section>
      </div>

    </div>
  </div>
</template>

<script setup>
import { Palette, Sun, Moon, Monitor, Settings, User, LogOut } from 'lucide-vue-next'
import { useProfileStore } from '@/stores/profile'

const store = useProfileStore()
const colorMode = useColorMode()

onMounted(() => {
  store.loadProfile()
})

const form = reactive({
  name: store.user.name,
  email: store.user.email,
  role: store.user.role
})

watch(() => store.user, (newUser) => {
  form.name = newUser.name
  form.email = newUser.email
  form.role = newUser.role
}, { deep: true })

const handleSave = async () => {
  await store.updateProfile({ ...form })
}

const handleLogout = () => {
  store.clearProfile()
}


</script>