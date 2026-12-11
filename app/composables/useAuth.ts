import { currentUser } from '~/data/mockRequests'

// useState для гидрации: состояние аутентификации синхронизируется между сервером и клиентом
export function useAuth() {
  const isAuthenticated = useState<boolean>('wf-auth', () => false)

  function login(): void {
    isAuthenticated.value = true
  }

  function logout(): void {
    isAuthenticated.value = false
  }

  return {
    isAuthenticated,
    user: currentUser,
    login,
    logout
  }
}