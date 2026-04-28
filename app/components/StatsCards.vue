<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div v-for="stat in statsCards" :key="stat.label" class="relative p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 backdrop-blur-sm shadow-sm flex items-center gap-4 overflow-hidden">
      
      <div v-if="stat.label === 'Out of Stock' && store.summary.outOfStock > 0" class="absolute top-4 right-4 flex h-2 w-2">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
      </div>

      <div :class="[stat.bg, stat.color]" class="h-12 w-12 rounded-2xl flex items-center justify-center">
        <component :is="stat.icon" class="h-6 w-6" />
      </div>
      
      <div class="flex flex-col">
        <span class="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{{ stat.label }}</span>
        <span class="text-xl font-black tabular-nums tracking-tighter">{{ stat.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { DollarSign, Package, AlertTriangle, BarChart3 } from 'lucide-vue-next'
import { useProductStore } from '@/stores/ProductStore.global'

const store = useProductStore()

// onload, fetch the global stats summary
onMounted(() => {
  store.fetchGlobalStats()
})  

const statsCards = computed(() => [
  { label: 'Total Valuation', value: `$${store.summary.totalValuation.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { label: 'Total Products', value: store.summary.totalProducts, icon: Package, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  { label: 'Out of Stock', value: store.summary.outOfStock, icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { label: 'Avg. Price', value: `$${Number(store.summary.avgPrice).toFixed(2)}`, icon: BarChart3, color: 'text-amber-500', bg: 'bg-amber-500/10' }
])
</script>