export function useNav() {
  function nav(path: string): void {
    const router = useRouter()
    router.push(path)
  }
  return { nav }
}