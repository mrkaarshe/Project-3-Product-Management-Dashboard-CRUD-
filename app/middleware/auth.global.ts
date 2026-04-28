export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('auth_token')
console.log('Middleware is checking:', to.path, 'Token exists:', !!token.value)
  // 1. Haddii uusan Token haysan oo uu rabo bog kasta oo aan Login ahayn
  if (!token.value && to.path !== '/login') {
    return navigateTo('/login')
  }

  // 2. Haddii uu Token haysto oo uu rabo inuu galo Login
  if (token.value && to.path === '/login') {
    return navigateTo('/')
  }
})