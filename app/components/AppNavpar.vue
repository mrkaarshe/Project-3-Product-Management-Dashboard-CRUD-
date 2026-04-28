<script setup>
import { Bell, Layout, Search, User, Settings as SettingsIcon } from 'lucide-vue-next'
import { useProfileStore } from '@/stores/profile'

const store = useProfileStore()

// Function loogu talagalay in magaca looga soo saaro xarfaha hore (Hadii sawir jirin)
const getInitials = (name) => {
  if (!name) return '??'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

const isSidebarOpen = useState('sidebar_toggle', () => false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
</script>

<template>
  <nav 
    class="fixed top-0 right-0 z-30 flex items-center justify-between px-6 h-16 backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-gray-200/50 dark:border-zinc-800/50 transition-all duration-300"
    :class="isSidebarOpen ? 'left-0 md:left-64' : 'left-0 lg:left-64'"
  >
    <div class="flex items-center gap-4">
      <button 
        @click="toggleSidebar" 
        class="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors lg:hidden text-zinc-600 dark:text-zinc-400"
      >
        <Layout class="w-5 h-5" />
      </button>
      
      <div class="hidden sm:block">
        <h1 class="text-sm font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
          Uxerflow <span class="text-indigo-600 ml-1">Portal</span>
        </h1>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <div class="hidden lg:flex items-center relative mr-2">
        <Search class="absolute left-3 w-3.5 h-3.5 text-zinc-400" />
        <input 
          type="text" 
          placeholder="Search everything..." 
          class="pl-9 pr-4 py-2 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-transparent focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 text-xs transition-all w-48 focus:w-64 outline-none"
        />
      </div>

      <button class="relative p-2.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl transition-all">
        <Bell :size="19" />
        <span class="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-600 border-2 border-white dark:border-zinc-950 rounded-full"></span>
      </button>

      <div class="h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1"></div>
      
      <NuxtLink to="/settings" class="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl transition-all">
        <SettingsIcon :size="18" />
      </NuxtLink>

      <NuxtLink to="/settings" class="flex items-center gap-3 pl-2 cursor-pointer group relative">
        <div class="text-right hidden sm:block">
          <p class="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-tight group-hover:text-indigo-600 transition-colors">
            {{ store.user?.name || 'Guest User' }}
          </p>
          <p class="text-[9px] uppercase tracking-widest font-black text-indigo-500 dark:text-indigo-400">
            {{ store.user?.role || 'Member' }}
          </p>
        </div>

        <div class="relative">
          <div class="w-10 h-10 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center shadow-lg shadow-indigo-500/10 ring-2 ring-offset-2 ring-transparent group-hover:ring-indigo-500/50 transition-all duration-300">
            <img 
              v-if="store.user?.avatar" 
              :src="store.user.avatar" 
              class="w-full h-full object-cover"
            />
            <img 
              v-else-if="store.user?.name"
              :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${store.user.name}`" 
              class="w-full h-full object-cover bg-indigo-50 dark:bg-indigo-900/20"
            />
            <User v-else :size="18" class="text-zinc-400" />
          </div>
          
          <div class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-[3px] border-white dark:border-zinc-950 rounded-full"></div>
        </div>
      </NuxtLink>
    </div>
  </nav>
</template>