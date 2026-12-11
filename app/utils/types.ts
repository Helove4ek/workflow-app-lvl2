export type RequestStatus =
  | 'new'          // Новая
  | 'assigned'     // Назначена
  | 'waiting'      // Ожидание
  | 'in_progress'  // В работе
  | 'solved'       // Решена
  | 'closed'       // Закрыта

export type RequestPriority = 'low' | 'normal' | 'high' | 'critical'

export type RequestCategory =
  | 'Доступ и учётные записи'
  | 'Оборудование'
  | 'Программное обеспечение'
  | 'Сеть и связь'
  | 'Другое'

export type RequestAssigneeType = string // 'none' | userId

export interface RequestComment {
  id: string
  author: string
  time: string
  text: string
}

export interface RequestTimelineEvent {
  id: string
  time: string
  text: string
}

export interface TicketRequest {
  id: string
  number: string
  title: string
  status: RequestStatus
  priority: RequestPriority
  client: string
  assignee: RequestAssigneeType
  assigneeName: string
  createdAt: string      // dd MMM, HH:mm  → "5 октября, 09:14"
  category: string
  description: string
  dueLabel: string       // "Сегодня, 13:14"
  commentsCount: number
  comments: RequestComment[]
  timeline: RequestTimelineEvent[]
}

// Статусы макета
export const statusLabels: Record<RequestStatus, string> = {
  new: 'Новая',
  assigned: 'Назначена',
  waiting: 'Ожидание',
  in_progress: 'В работе',
  solved: 'Решена',
  closed: 'Закрыта'
}

// Приоритеты макета
export const priorityLabels: Record<RequestPriority, string> = {
  low: 'Низкий',
  normal: 'Обычный',
  high: 'Высокий',
  critical: 'Критический'
}

// Сортировки макета
export const sortLabels = {
  newest: 'Сначала новые',
  oldest: 'Сначала старые',
  priority: 'По приоритету'
} as const

export type SortKey = keyof typeof sortLabels

// Клиенты макета
export const clientLabels = {
  all: 'Все клиенты',
  vector: 'АО «Вектор»',
  sfera: 'ООО «Сфера»',
  puls: 'ООО «Пульс»'
} as const

export type ClientKey = keyof typeof clientLabels

// Назначение (фильтр)
export const assignmentLabels = {
  all: 'Все заявки',
  none: 'Без исполнителя',
  tolya: 'Толя Крылов',
  oleg: 'Олег Сорокин'
} as const

export type AssignmentKey = keyof typeof assignmentLabels