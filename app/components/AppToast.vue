<template>
  <div class="fixed inset-0 z-[9999] flex items-end justify-end pointer-events-none p-6 md:p-10">
    <Transition
      enter-active-class="duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]"
      enter-from-class="translate-y-20 opacity-0 scale-90"
      enter-to-class="translate-y-0 opacity-100 scale-100"
      leave-active-class="duration-300 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="visible" class="pointer-events-auto">
        <div 
          class="relative flex items-center gap-4 p-4 pr-8 rounded-2xl border backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] min-w-[320px]"
          :class="type === 'success' 
            ? 'bg-zinc-900/90 border-emerald-500/30 text-white shadow-emerald-500/10' 
            : 'bg-zinc-900/90 border-rose-500/30 text-white shadow-rose-500/10'"
        >
          <div 
            class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-lg"
            :class="type === 'success' ? 'bg-emerald-500 shadow-emerald-500/40' : 'bg-rose-500 shadow-rose-500/40'"
          >
            <svg v-if="type === 'success'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <svg v-else class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>

          <div class="flex flex-col gap-0.5">
            <p class="font-bold text-[15px] tracking-wide uppercase opacity-60">
              {{ type === 'success' ? 'Success' : 'Error' }}
            </p>
            <p class="text-[14px] font-medium text-gray-100 leading-relaxed">
              {{ message }}
            </p>
          </div>

          <div 
            class="absolute -inset-1 blur-xl opacity-20 -z-10"
            :class="type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'"
          ></div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { useToast } from '@/composables/useToast'
const { visible, message, type } = useToast()
</script>