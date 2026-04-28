<template>
  <div class="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4 relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
      <div class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]"></div>
      <div class="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
    </div>

    <div class="w-full max-w-[440px] space-y-8 relative z-10 animate-in fade-in zoom-in duration-700">
      <div class="text-center space-y-3">
        <div class="inline-flex p-4 rounded-[24px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl text-indigo-600 mb-2">
          <LockKeyhole class="w-8 h-8" />
        </div>
        <h1 class="text-4xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none">Portal Login</h1>
      </div>

      <div class="p-10 rounded-[40px] bg-white/70 dark:bg-zinc-900/70 backdrop-blur-2xl border border-white dark:border-zinc-800 shadow-xl">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em] ml-1">Email</label>
            <div class="relative group">
              <Mail class="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-indigo-500 transition-colors" />
              <input v-model="email" type="email" placeholder="name@company.com" class="w-full h-14 pl-12 pr-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white text-sm font-medium outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all" required />
            </div>
          </div>

          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em] ml-1">Password</label>
            <div class="relative group">
              <Lock class="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-indigo-500 transition-colors" />
              <input v-model="password" type="password" placeholder="••••••••" class="w-full h-14 pl-12 pr-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white text-sm font-medium outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all" required />
            </div>
          </div>

          <button type="submit" :disabled="userStore.loading" class="w-full h-14 bg-indigo-600 text-white rounded-[20px] font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-500/25 hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-50">
            <span v-if="!userStore.loading">Sign In</span>
            <span v-else class="flex items-center justify-center gap-2">
              <div class="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Verifying...
            </span>
          </button>
        </form>

        <div v-if="userStore.error" class="mt-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[11px] font-black uppercase tracking-tight text-center">
          {{ userStore.error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { LockKeyhole, Mail, Lock } from 'lucide-vue-next'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const email = ref('')
const password = ref('')

const handleLogin = async () => {
  await userStore.login({
    email: email.value,
    password: password.value
  })
}

definePageMeta({
  layout: 'blank'
})
</script>