import type { ApiRequest, ApiCustomer, ApiCategory, ApiUser, ApiCreateCommentInput, ApiRequestsResponse } from '~/types/api'
import { fallbackRequests, fallbackCustomers, fallbackCategories, fallbackUsers } from '~/data/apiFallback'

// Единая точка доступа к данным уровня 2. На сервере/dev обращается к реальному
// API (/api/*). На статическом хостинге (GitHub Pages), где сервер не выполняется,
// автоматически переключается на локальные данные-фолбэк — компоненты при этом не
// меняются, они работают с теми же API-моделями через единый слой маппинга.

let apiAvailable = true

function isOfflineHost(): boolean {
  // На GitHub Pages (подкаталог <user>.github.io/<repo>/) серверного API нет.
  // Считаем API недоступным, когда приложение развёрнуто не на localhost.
  if (import.meta.server) return false
  const isLocal = typeof location !== 'undefined' && (
    location.hostname === 'localhost' || location.hostname === '127.0.0.1'
  )
  return !isLocal
}

export function apiFallbackActive(): boolean {
  return !apiAvailable
}

// Запросы к справочникам: API или локальные данные.
export async function fetchCustomers(): Promise<ApiCustomer[]> {
  if (!apiAvailable || isOfflineHost()) return fallbackCustomers
  try {
    return await $fetch<ApiCustomer[]>('/api/customers')
  } catch {
    apiAvailable = false
    return fallbackCustomers
  }
}

export async function fetchCategories(): Promise<ApiCategory[]> {
  if (!apiAvailable || isOfflineHost()) return fallbackCategories
  try {
    return await $fetch<ApiCategory[]>('/api/categories')
  } catch {
    apiAvailable = false
    return fallbackCategories
  }
}

export async function fetchUsers(): Promise<ApiUser[]> {
  if (!apiAvailable || isOfflineHost()) return fallbackUsers
  try {
    return await $fetch<ApiUser[]>('/api/users')
  } catch {
    apiAvailable = false
    return fallbackUsers
  }
}

const priorityWeight = { critical: 3, high: 2, normal: 1, low: 0 } as const

function filterAndSort(
  all: ApiRequest[],
  params: {
    search?: string
    status?: string
    priority?: string
    customer?: string
    assignee?: string
    sort?: string
    page?: number
    perPage?: number
  }
): ApiRequestsResponse {
  let result = [...all]
  const search = (params.search ?? '').trim().toLowerCase()
  if (search) {
    result = result.filter((r) =>
      `${r.number} ${r.title} ${r.customerId} ${r.categoryId}`.toLowerCase().includes(search)
    )
  }
  if (params.status && params.status !== 'all') result = result.filter((r) => r.status === params.status)
  if (params.priority && params.priority !== 'all') result = result.filter((r) => r.priority === params.priority)
  if (params.customer && params.customer !== 'all') result = result.filter((r) => r.customerId === params.customer)
  if (params.assignee === 'none') result = result.filter((r) => !r.assigneeUserId)
  else if (params.assignee && params.assignee !== 'all') result = result.filter((r) => r.assigneeUserId === params.assignee)

  const num = (r: ApiRequest) => parseInt(r.number.replace('#', ''), 10)
  const sort = params.sort ?? 'newest'
  if (sort === 'oldest') result.sort((a, b) => num(a) - num(b))
  else if (sort === 'priority') result.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority])
  else result.sort((a, b) => num(b) - num(a))

  const perPage = (params.perPage ?? 12) > 0 ? params.perPage! : 12
  const page = Math.max(1, params.page ?? 1)
  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: result.slice(start, start + perPage),
    total,
    page: safePage,
    perPage,
    totalPages
  }
}

// Запрос списка заявок: запрос из API или локальная фильтрация/пагинация.
export async function fetchRequests(params: {
  search?: string
  status?: string
  priority?: string
  customer?: string
  assignee?: string
  sort?: string
  page?: number
  perPage?: number
}): Promise<ApiRequestsResponse> {
  if (!apiAvailable || isOfflineHost()) {
    // Имитация задержки сети для правдоподобного skeleton/loading
    await new Promise((r) => setTimeout(r, 250))
    return filterAndSort(fallbackRequests, params)
  }
  try {
    const q = new URLSearchParams()
    if (params.search) q.set('search', params.search)
    if (params.status && params.status !== 'all') q.set('status', params.status)
    if (params.priority && params.priority !== 'all') q.set('priority', params.priority)
    if (params.customer && params.customer !== 'all') q.set('customer', params.customer)
    if (params.assignee && params.assignee !== 'all') q.set('assignee', params.assignee)
    if (params.sort && params.sort !== 'newest') q.set('sort', params.sort)
    q.set('page', String(params.page ?? 1))
    q.set('perPage', String(params.perPage ?? 12))
    return await $fetch<ApiRequestsResponse>(`/api/requests?${q.toString()}`)
  } catch {
    apiAvailable = false
    return filterAndSort(fallbackRequests, params)
  }
}

// Одна заявка.
export async function fetchRequestById(id: string): Promise<ApiRequest> {
  if (!apiAvailable || isOfflineHost()) {
    await new Promise((r) => setTimeout(r, 200))
    const found = fallbackRequests.find((r) => r.id === id)
    if (!found) throw createClientError(404, 'Заявка не найдена')
    return found
  }
  try {
    return await $fetch<ApiRequest>(`/api/requests/${id}`)
  } catch (e) {
    apiAvailable = false
    const found = fallbackRequests.find((r) => r.id === id)
    if (!found) throw createClientError(404, 'Заявка не найдена')
    return found
  }
}

// Создание заявки.
export async function createRequest(input: {
  title: string
  customerId: string
  categoryId: string
  priority: ApiRequest['priority']
  description: string
}): Promise<ApiRequest> {
  if (!apiAvailable || isOfflineHost()) {
    const maxNum = fallbackRequests.reduce((m, r) => Math.max(m, parseInt(r.number.replace('#', ''), 10) || 0), 0)
    const next = `${maxNum + 1}`
    const now = new Date().toISOString()
    const created: ApiRequest = {
      id: `r${next}`, number: `#${next}`, title: input.title,
      status: 'new', priority: input.priority, customerId: input.customerId,
      categoryId: input.categoryId, assigneeUserId: null,
      createdAt: now, dueAt: null, description: input.description,
      comments: [],
      timeline: [{ id: `t-${Date.now()}`, createdAt: now, text: 'Оператор создал заявку' }]
    }
    fallbackRequests.unshift(created)
    return created
  }
  try {
    return await $fetch<ApiRequest>('/api/requests', { method: 'POST', body: input })
  } catch (e) {
    apiAvailable = false
    return createRequest(input)
  }
}

// Добавление комментария.
export async function createComment(requestId: string, text: string): Promise<ApiComment> {
  if (!apiAvailable || isOfflineHost()) {
    const request = fallbackRequests.find((r) => r.id === requestId)
    if (!request) throw createClientError(404, 'Заявка не найдена')
    const now = new Date().toISOString()
    const comment: ApiComment = { id: `c-${Date.now()}`, authorId: 'user-operator', createdAt: now, text }
    request.comments.push(comment)
    request.timeline.push({ id: `t-${Date.now()}`, createdAt: now, text: 'Оператор добавил комментарий' })
    return comment
  }
  try {
    return await $fetch<ApiComment>(`/api/requests/${requestId}/comments`, {
      method: 'POST',
      body: { text } satisfies ApiCreateCommentInput
    })
  } catch (e) {
    apiAvailable = false
    return createComment(requestId, text)
  }
}

function createClientError(statusCode: number, message: string): Error & { statusCode: number } {
  const e = new Error(message) as Error & { statusCode: number }
  e.statusCode = statusCode
  return e
}

// Обновление заявки: исполнитель и/или приоритет (PATCH /api/requests/:id).
export async function patchRequest(
  requestId: string,
  changes: { assigneeUserId?: string | null; priority?: ApiRequest['priority'] }
): Promise<ApiRequest> {
  const hasAssignee = Object.prototype.hasOwnProperty.call(changes, 'assigneeUserId')
  const hasPriority = Object.prototype.hasOwnProperty.call(changes, 'priority')

  if (!apiAvailable || isOfflineHost()) {
    const request = fallbackRequests.find((r) => r.id === requestId)
    if (!request) throw createClientError(404, 'Заявка не найдена')

    const now = new Date().toISOString()

    if (hasAssignee) {
      const assigneeUserId = changes.assigneeUserId ?? null
      if (assigneeUserId !== null && !fallbackUsers.some((u) => u.id === assigneeUserId)) {
        throw createClientError(400, 'Исполнитель не найден')
      }
      const prev = request.assigneeUserId
      request.assigneeUserId = assigneeUserId
      const prevName = prev ? fallbackUsers.find((u) => u.id === prev)?.name ?? 'Исполнитель' : 'Не назначен'
      const nextName = assigneeUserId ? fallbackUsers.find((u) => u.id === assigneeUserId)?.name ?? 'Исполнитель' : 'Не назначен'
      if (request.status === 'new' && assigneeUserId !== null) {
        request.status = 'assigned'
      }
      request.timeline.push({
        id: `t-${Date.now()}`,
        createdAt: now,
        text: `Оператор назначил исполнителя: ${prevName} › ${nextName}`
      })
    }

    if (hasPriority) {
      request.priority = changes.priority!
    }

    return request
  }
  try {
    return await $fetch<ApiRequest>(`/api/requests/${requestId}`, {
      method: 'PATCH',
      body: changes
    })
  } catch (e) {
    apiAvailable = false
    return patchRequest(requestId, changes)
  }
}

// Назначение исполнителя на заявку (удобная обёртка).
export async function assignAssignee(requestId: string, assigneeUserId: string | null): Promise<ApiRequest> {
  return patchRequest(requestId, { assigneeUserId })
}

export interface ApiComment {
  id: string
  authorId: string
  createdAt: string
  text: string
}