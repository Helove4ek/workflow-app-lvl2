import { statusLabels, priorityLabels, type RequestStatus, type RequestPriority } from './types'

// Статические списки опций, которые НЕ зависят от API (статусы, приоритеты,
// сортировка). Списки клиентов и исполнителей строятся из /api/customers и
// /api/users в композабле useRequests — там же, где единый слой маппинга.

export interface RequestFilters {
  search: string
  status: RequestStatus | 'all'
  priority: RequestPriority | 'all'
  client: string // 'all' | customerId
  assignment: string // 'all' | 'none' | userId
  sort: 'newest' | 'oldest' | 'priority'
}

export const emptyFilters: RequestFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  client: 'all',
  assignment: 'all',
  sort: 'newest'
}

export const statusOptionList: { value: string; label: string }[] = [
  { value: 'all', label: 'Все статусы' },
  ...(Object.keys(statusLabels) as RequestStatus[]).map((k) => ({ value: k, label: statusLabels[k] }))
]

export const priorityOptionList: { value: string; label: string }[] = [
  { value: 'all', label: 'Все приоритеты' },
  ...(Object.keys(priorityLabels) as RequestPriority[]).map((k) => ({ value: k, label: priorityLabels[k] }))
]

export const sortOptionList: { value: string; label: string }[] = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'oldest', label: 'Сначала старые' },
  { value: 'priority', label: 'По приоритету' }
]