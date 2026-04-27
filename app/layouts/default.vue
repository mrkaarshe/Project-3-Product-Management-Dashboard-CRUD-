<template>
  <div >
    <AppNavpar/>
    <div class="min-h-screen bg-gray-100/70 dark:bg-black flex transition-colors duration-500 text-gray-900 dark:text-zinc-100">
      
      <AppSidepar />

      <div class="flex-1 flex flex-col min-w-0 transition-all duration-300 lg:ml-64">
        

        <main class="p-4 mt-[5rem] bg-white dark:bg-zinc-950 rounded-2xl m-3 flex-1 shadow-md">
          <div class="container  mx-auto">
            <slot />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>