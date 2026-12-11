export default defineNuxtRouteMiddleware((to) => {
  // middleware работает только на клиенте: для SSR аутентификация локальна (mock)
  if (import.meta.server) return

  const { isAuthenticated } = useAuth()
  if (!isAuthenticated.value) {
    const router = useRouter()
    if (to.fullPath !== '/login') {
      return router.push('/login')
    }
  }
})