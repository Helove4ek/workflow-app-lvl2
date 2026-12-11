import type {
  ApiRequest,
  ApiCustomer,
  ApiUser,
  ApiCategory
} from '~/types/api'
import { statusLabels, priorityLabels, type TicketRequest } from '~/utils/types'

// ЕДИНСТВЕННЫЙ слой преобразования данных API -> UI. Компоненты НЕ знают о сырых
// полях API и не маппят ничего сами: они получают уже готовую модель TicketRequest.
// Загрузчики справочников (клиент/категория/исполнитель) выполнены здесь же.

// Месяцы в родительном падеже: «2 октября», «5 ноября»
const MONTHS = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']

/** 2026-10-05T09:14:00+07:00 -> "5 октября, 09:14" */
function formatFull(iso?: string | null): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  const day = d.getDate()
  const month = MONTHS[d.getMonth()]
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${day} ${month}, ${hh}:${mm}`
}

/** ISO -> относительный подпись срока "Сегодня, 15:00" / "Завтра, 10:00" / "5 октября, 16:00" */
function formatDue(iso?: string | null): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  const today = new Date()
  const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diffDays = Math.round((startOfDay(d) - startOfDay(today)) / 86400000)
  if (diffDays === 0) return `Сегодня, ${hh}:${mm}`
  if (diffDays === 1) return `Завтра, ${hh}:${mm}`
  if (diffDays === -1) return `Вчера, ${hh}:${mm}`
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${hh}:${mm}`
}

/** ISO -> "09:14" (для комментариев и истории) */
function formatTime(iso?: string | null): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export interface MappingContext {
  customers: ApiCustomer[]
  categories: ApiCategory[]
  users: ApiUser[]
}

function customerName(ctx: MappingContext, id: string): string {
  return ctx.customers.find((c) => c.id === id)?.name ?? '—'
}

function categoryName(ctx: MappingContext, id: string): string {
  return ctx.categories.find((c) => c.id === id)?.name ?? '—'
}

function assigneeName(ctx: MappingContext, userId: string | null): string {
  if (!userId) return 'Не назначен'
  return ctx.users.find((u) => u.id === userId)?.name ?? 'Не назначен'
}

export function mapRequest(api: ApiRequest, ctx: MappingContext): TicketRequest {
  return {
    id: api.id,
    number: api.number,
    title: api.title,
    status: api.status,
    priority: api.priority,
    client: customerName(ctx, api.customerId),
    assignee: api.assigneeUserId === null ? 'none' : api.assigneeUserId,
    assigneeName: assigneeName(ctx, api.assigneeUserId),
    createdAt: formatFull(api.createdAt),
    category: categoryName(ctx, api.categoryId),
    description: api.description,
    dueLabel: formatDue(api.dueAt),
    commentsCount: api.comments.length,
    comments: api.comments.map((c) => ({
      id: c.id,
      author: ctx.users.find((u) => u.id === c.authorId)?.name ?? 'Оператор',
      time: formatTime(c.createdAt),
      text: c.text
    })),
    timeline: api.timeline.map((t) => ({
      id: t.id,
      time: formatTime(t.createdAt),
      text: t.text
    }))
  }
}

export function mapRequests(items: ApiRequest[], ctx: MappingContext): TicketRequest[] {
  return items.map((r) => mapRequest(r, ctx))
}

// Метки для выпадающих списков — строятся здесь же, чтобы компоненты не дублировали.
export function statusLabel(status: TicketRequest['status']): string {
  return statusLabels[status]
}

export function priorityLabel(priority: TicketRequest['priority']): string {
  return priorityLabels[priority]
}