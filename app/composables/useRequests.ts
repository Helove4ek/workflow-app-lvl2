import type { ApiRequest } from '~/types/api'
import type { MappingContext } from '~/utils/apiMappers'
import { emptyFilters, type RequestFilters } from '~/utils/filters'
import { mapRequests } from '~/utils/apiMappers'
import {
  apiFallbackActive,
  fetchRequests,
  fetchCustomers,
  fetchCategories,
  fetchUsers,
  createRequest
} from '~/services/apiClient'
import type { ApiRequestsResponse } from '~/services/apiClient'

export const REQUEST_PER_PAGE = 12

/** Загрузка справочников (клиенты, категории, исполнители) — единожды. */
export function useReferenceData() {
  const customers = ref<MappingContext['customers']>([])
  const categories = ref<MappingContext['categories']>([])
  const users = ref<MappingContext['users']>([])

  const pending = ref(true)
  const errorValue = ref<unknown>(null)
  const loaded = ref(false)

  async function load() {
    pending.value = true
    errorValue.value = null
    try {
      const [c, cat, u] = await Promise.all([fetchCustomers(), fetchCategories(), fetchUsers()])
      customers.value = c
      categories.value = cat
      users.value = u
      loaded.value = true
    } catch (e) {
      errorValue.value = e
    } finally {
      pending.value = false
    }
  }

  load()

  const context = computed<MappingContext>(() => ({
    customers: customers.value,
    categories: categories.value,
    users: users.value
  }))

  const customerOptions = computed(() => [
    { value: 'all', label: 'Все клиенты' },
    ...context.value.customers.map((c) => ({ value: c.id, label: c.name }))
  ])

  const assigneeOptions = computed(() => [
    { value: 'all', label: 'Все заявки' },
    { value: 'none', label: 'Без исполнителя' },
    ...context.value.users
      .filter((u) => u.role !== 'Оператор')
      .map((u) => ({ value: u.id, label: u.name }))
  ])

  async function refresh() {
    await load()
  }

  return {
    context,
    pending,
    error: errorValue,
    customerOptions,
    assigneeOptions,
    refresh,
    loaded
  }
}

/** Главный композабл: список заявок + фильтры/поиск/сортировка/пагинация. */
export function useRequests() {
  const reference = useReferenceData()

  const route = useRoute()

  const filters = ref<RequestFilters>({ ...emptyFilters, ...filtersFromRoute(route) })
  const page = ref(positiveIntFromRoute(route))

  const data = ref<ApiRequestsResponse | null>(null)
  const pending = ref(true)
  const error = ref<unknown>(null)

  // Поиск с debounce: в запрос уходит отложенное значение.
  const searchComputed = computed(() => filters.value.search)
  const debouncedSearch = useDebounce(searchComputed, 350)

  // Объединённый ключ: при изменении любого параметра перезапрашиваем данные.
  const signature = computed(() => [
    debouncedSearch.value,
    filters.value.status,
    filters.value.priority,
    filters.value.client,
    filters.value.assignment,
    filters.value.sort,
    page.value
  ].join('|'))

  async function load() {
    pending.value = true
    error.value = null
    try {
      data.value = await fetchRequests({
        search: debouncedSearch.value,
        status: filters.value.status,
        priority: filters.value.priority,
        customer: filters.value.client,
        assignee: filters.value.assignment,
        sort: filters.value.sort,
        page: page.value,
        perPage: REQUEST_PER_PAGE
      })
    } catch (e) {
      error.value = e
    } finally {
      pending.value = false
    }
  }

  watch(signature, () => load(), { immediate: true })

  const apiItems = computed<ApiRequest[]>(() => data.value?.items ?? [])
  const total = computed(() => data.value?.total ?? 0)
  const totalPages = computed(() => Math.max(1, data.value?.totalPages ?? 1))
  const isEmpty = computed(() => !pending.value && !error.value && apiItems.value.length === 0)

  const requests = computed(() => mapRequests(apiItems.value, reference.context.value))

  function setFilters(next: Partial<RequestFilters>) {
    filters.value = { ...filters.value, ...next }
  }

  function setPage(p: number) {
    page.value = Number.isFinite(p) && p > 0 ? Math.floor(p) : 1
  }

  // Любое изменение фильтров возвращает на первую страницу.
  watch(() => JSON.stringify(filters.value), () => {
    page.value = 1
  })

  async function create(dataForm: { title: string, customerId: string, categoryId: string, priority: ApiRequest['priority'], description: string }): Promise<ApiRequest> {
    const created = await createRequest(dataForm)
    await load()
    return created
  }

  return {
    requests,
    total,
    totalPages,
    pending,
    error,
    isEmpty,
    filters,
    page,
    setFilters,
    setPage,
    refresh: load,
    create,
    context: reference.context,
    referencePending: reference.pending,
    referenceError: reference.error,
    customerOptions: reference.customerOptions,
    assigneeOptions: reference.assigneeOptions,
    refreshReferences: reference.refresh,
    isFallback: apiFallbackActive
  }
}

/** Читаем начальные фильтры из query-строки (восстановление по прямой ссылке). */
function filtersFromRoute(route: ReturnType<typeof useRoute>): Partial<RequestFilters> {
  const q = route.query
  const f: Partial<RequestFilters> = {}
  if (typeof q.search === 'string' && q.search) f.search = q.search
  if (typeof q.status === 'string' && q.status) f.status = q.status as RequestFilters['status']
  if (typeof q.priority === 'string' && q.priority) f.priority = q.priority as RequestFilters['priority']
  if (typeof q.customer === 'string' && q.customer) f.client = q.customer
  if (typeof q.assignee === 'string' && q.assignee) f.assignment = q.assignee
  if (typeof q.sort === 'string' && q.sort) f.sort = q.sort as RequestFilters['sort']
  return f
}

function positiveIntFromRoute(route: ReturnType<typeof useRoute>): number {
  const raw = Number(route.query.page)
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 1
}