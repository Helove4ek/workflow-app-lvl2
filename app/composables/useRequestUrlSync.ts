import type { RequestFilters } from '~/utils/filters'

// Ключи query, которыми владеет этот композабл.
const OWN_KEYS = ['search', 'status', 'priority', 'customer', 'assignee', 'sort', 'page'] as const

/**
 * Синхронизация фильтров и страницы с URL (query-параметры). Любое изменение
 * фильтров отражается в адресной строке, а по прямой ссылке восстанавливается
 * исходное состояние: работает и «поделиться ссылкой», и обновление страницы.
 */
export function useRequestUrlSync(opts: {
  filters: Ref<RequestFilters>
  page: Ref<number>
}) {
  const { filters, page } = opts

  function toQuery(): Record<string, string | number> {
    const q: Record<string, string | number> = {}
    if (filters.value.search.trim()) q['search'] = filters.value.search.trim()
    if (filters.value.status !== 'all') q['status'] = filters.value.status
    if (filters.value.priority !== 'all') q['priority'] = filters.value.priority
    if (filters.value.client !== 'all') q['customer'] = filters.value.client
    if (filters.value.assignment !== 'all') q['assignee'] = filters.value.assignment
    if (filters.value.sort !== 'newest') q['sort'] = filters.value.sort
    if (page.value > 1) q['page'] = page.value
    return q
  }

  function sync() {
    const route = useRoute()
    const router = useRouter()
    const next = toQuery()
    const cur = route.query
    // Изменился ли какой-то из «наших» ключей?
    const changed = (OWN_KEYS as readonly string[]).some((k) =>
      String(next[k] ?? '') !== String(cur[k] ?? '')
    )
    if (changed) {
      router.replace({ query: next })
    }
  }

  watch(() => JSON.stringify(filters.value), sync, { deep: true })
  watch(page, sync)

  return { toQuery, sync }
}