<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-3 duration-1000">
    <div v-for="stat in statsCards" :key="stat.label" 
      class="group relative p-6 rounded-[32px] border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-950/50 backdrop-blur-xl shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 flex items-center gap-5 overflow-hidden">
      
      <div :class="stat.bg" class="absolute -right-6 -bottom-6 h-28 w-28 rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-700"></div>

      <div v-if="stat.label === 'Out of Stock' && store.summary?.outOfStockItems > 0" class="absolute top-6 right-6 flex h-2 w-2">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
      </div>

      <div :class="[stat.bg, stat.color]" class="h-14 w-14 rounded-[22px] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner">
        <component :is="stat.icon" class="h-7 w-7" />
      </div>
      
      <div class="flex flex-col space-y-0.5 relative z-10">
        <span class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
          {{ stat.label }}
        </span>
        <div class="flex items-baseline gap-1.5">
          <span class="text-2xl font-black tabular-nums tracking-tighter text-zinc-900 dark:text-white">
            {{ stat.value }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { DollarSign, Package, AlertTriangle, BarChart3 } from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const store = useProductStore()

onMounted(async () => {
  await store.fetchGlobalStats()
})  

const statsCards = computed(() => [
  { 
    label: 'Total Valuation', 
    value: `$${(store.summary?.totalValuation || 0).toLocaleString()}`, 
    icon: DollarSign, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/5' 
  },
  { 
    label: 'Total Products', 
    value: store.summary?.totalProducts || 0, 
    icon: Package, 
    color: 'text-indigo-500', 
    bg: 'bg-indigo-500/10 dark:bg-indigo-500/5' 
  },
  { 
    label: 'Out of Stock', 
    value: store.summary?.outOfStockItems || 0, 
    icon: AlertTriangle, 
    color: 'text-rose-500', 
    bg: 'bg-rose-500/10 dark:bg-rose-500/5' 
  },
  { 
    label: 'Avg. Price', 
    value: `$${Number(store.summary?.averagePrice || 0).toFixed(1)}`, 
    icon: BarChart3, 
    color: 'text-amber-500', 
    bg: 'bg-amber-500/10 dark:bg-amber-500/5' 
  }
])
</script>