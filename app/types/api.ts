// Модели API Уровня 2. Отвечают 1:1 тому, что возвращают серверные обработчики /api/*.
// Никаких `any` в ответах API — все поля типизированы.

export type ApiRequestStatus =
  | 'new'
  | 'assigned'
  | 'waiting'
  | 'in_progress'
  | 'solved'
  | 'closed'

export type ApiRequestPriority = 'low' | 'normal' | 'high' | 'critical'

/** Комментарий, приходящий с API. */
export interface ApiComment {
  id: string
  authorId: string
  createdAt: string // ISO 8601
  text: string
}

/** Событие истории (timeline), приходящее с API. */
export interface ApiTimelineEvent {
  id: string
  createdAt: string // ISO 8601
  text: string
}

/** Заявка, как её отдаёт GET /api/requests. Ссылается на сущности по id. */
export interface ApiRequest {
  id: string
  number: string
  title: string
  status: ApiRequestStatus
  priority: ApiRequestPriority
  customerId: string
  assigneeUserId: string | null
  categoryId: string
  createdAt: string // ISO 8601
  dueAt: string | null // ISO 8601
  description: string
  comments: ApiComment[]
  timeline: ApiTimelineEvent[]
}

/** Клиент, приходящий с GET /api/customers. */
export interface ApiCustomer {
  id: string
  name: string
}

/** Пользователь, приходящий с GET /api/users. */
export interface ApiUser {
  id: string
  name: string
  email: string
  role: string
  avatarColor: string
}

/** Категория, приходящая с GET /api/categories. */
export interface ApiCategory {
  id: string
  name: string
}

/** Обёртка пагинированного ответа GET /api/requests. */
export interface ApiRequestsResponse {
  items: ApiRequest[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

/** Запрос на добавление комментария (POST /api/requests/[id]/comments). */
export interface ApiCreateCommentInput {
  text: string
}

/** Запрос на создание заявки (POST /api/requests). */
export interface ApiCreateRequestInput {
  title: string
  customerId: string
  categoryId: string
  priority: ApiRequestPriority
  description: string
}