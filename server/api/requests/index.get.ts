import { requests } from '../../data/db'
import type { ApiRequestsResponse } from '../../../app/types/api'

const priorityWeight = { critical: 3, high: 2, normal: 1, low: 0 } as const

function toNum(value: string): number {
  const n = parseInt(value, 10)
  return Number.isFinite(n) ? n : 0
}

export default defineEventHandler<ApiRequestsResponse>((event) => {
  const q = getQuery(event)

  // Параметры пагинации
  const page = Math.max(1, toNum(String(q.page ?? '1')))
  const perPageRaw = toNum(String(q.perPage ?? '12'))
  const perPage = perPageRaw > 0 ? perPageRaw : 12

  // Фильтры (значение 'all' означает «все», поэтому валидируем на лету)
  const search = String(q.search ?? '').trim().toLowerCase()
  const status = String(q.status ?? 'all')
  const priority = String(q.priority ?? 'all')
  const customerId = String(q.customer ?? '')
  const assignee = String(q.assignee ?? '') // 'none' | userId | ''
  const sort = String(q.sort ?? 'newest')

  let result = [...requests]

  if (search) {
    result = result.filter((r) =>
      `${r.number} ${r.title} ${r.customerId} ${r.categoryId}`.toLowerCase().includes(search)
    )
  }
  if (status !== 'all') result = result.filter((r) => r.status === status)
  if (priority !== 'all') result = result.filter((r) => r.priority === priority)
  if (customerId && customerId !== 'all') result = result.filter((r) => r.customerId === customerId)
  if (assignee === 'none') result = result.filter((r) => r.assigneeUserId === null)
  else if (assignee && assignee !== 'all') result = result.filter((r) => r.assigneeUserId === assignee)

  // Сортировка
  if (sort === 'oldest') result.sort((a, b) => toNum(a.number) - toNum(b.number))
  else if (sort === 'priority') result.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority])
  else result.sort((a, b) => toNum(b.number) - toNum(a.number)) // newest (default)

  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * perPage
  const items = result.slice(start, start + perPage)

  return {
    items,
    total,
    page: safePage,
    perPage,
    totalPages
  }
})