<script setup>
import { 
  LayoutDashboard, ShoppingBag, Users, Settings, 
  Menu, X, ChevronRight, LogOut 
} from 'lucide-vue-next'

import { useUserStore } from '@/stores/userStore'
const userStore = useUserStore()
const route = useRoute()
const handleLogout = async () => {
  await userStore.logout()
  navigateTo('/login')
}
const isOpen = useState('sidebar_toggle', () => false)

const toggleSidebar = () => {
  isOpen.value = !isOpen.value;
};

watch(() => route.path, () => {
  isOpen.value = false;
});
</script>

<template>
  <div>
    <Transition name="fade">
      <div 
        v-if="isOpen" 
        @click="toggleSidebar" 
        class="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
      ></div>
    </Transition>

    <aside 
      :class="[
        'fixed top-0 left-0 h-screen z-50 transition-all duration-300 border-r border-gray-200/50 dark:border-zinc-800/50 shadow-sm',
        'w-64 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <div class="flex items-center gap-3 h-20 px-6 mb-4">
        <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <div class="w-4 h-4 border-2 border-white rotate-45"></div>
        </div>
        <div class="overflow-hidden">
          <h2 class="font-bold text-base tracking-tight text-gray-900 dark:text-white">Uxerflow</h2>
          <p class="text-[10px] font-medium text-indigo-500 uppercase tracking-wider">Management</p>
        </div>
      </div>

      <nav class="px-4 space-y-8">
        <div>
          <p class="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Main Dashboard</p>
          <ul class="space-y-1.5">
            <li>
              <NuxtLink 
                to="/" 
                class="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-all group"
                :class="$route.path === '/' 
                  ? 'bg-white dark:bg-zinc-900 shadow-sm border border-gray-100 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 font-bold' 
                  : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-zinc-900 font-medium'"
              >
                <div class="flex items-center gap-3">
                  <ShoppingBag :size="19" />
                  <span>Products</span>
                </div>
                <ChevronRight v-if="$route.path === '/'" :size="14" />
                
              </NuxtLink>
            </li>

            <li>
              <NuxtLink 
                to="/settings" 
                class="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-all group"
                :class="$route.path === '/settings' 
                  ? 'bg-white dark:bg-zinc-900 shadow-sm border border-gray-100 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 font-bold' 
                  : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-zinc-900 font-medium'"
              >
                <div class="flex items-center gap-3">
                  <Settings :size="19" />
                  <span>Settings</span>
                </div>
                <ChevronRight v-if="$route.path === '/settings'" :size="14" />
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>

      <div class="absolute bottom-6 w-full px-4">
        <button @click="handleLogout" class="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50/50 dark:hover:bg-red-500/10 rounded-xl transition-colors text-sm font-semibold">
          <LogOut :size="19" />
          <span>Logout</span>
        </button>
      </div>
    </aside>

    <button 
      @click="toggleSidebar" 
      class="lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform active:scale-90"
    >
      <Menu v-if="!isOpen" :size="24" />
      <X v-else :size="24" />
    </button>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>