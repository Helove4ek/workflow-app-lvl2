import { requests } from '../../data/db'
import type { ApiCreateRequestInput, ApiRequest } from '../../../app/types/api'

export default defineEventHandler(async (event) => {
  const body = await readBody<Partial<ApiCreateRequestInput>>(event)

  if (!body || typeof body.title !== 'string' || !body.title.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Поле «title» обязательно', data: { code: 'VALIDATION' } })
  }

  const maxNum = requests.reduce((m, r) => Math.max(m, parseInt(r.number.replace('#', ''), 10) || 0), 0)
  const next = `${maxNum + 1}`
  const now = new Date()

  const nextRequest: ApiRequest = {
    id: `r${next}`,
    number: `#${next}`,
    title: body.title.trim(),
    status: 'new',
    priority: body.priority ?? 'normal',
    customerId: body.customerId ?? 'cust-vector',
    categoryId: body.categoryId ?? 'cat-other',
    assigneeUserId: null,
    createdAt: now.toISOString(),
    dueAt: null,
    description: body.description ?? '',
    comments: [],
    timeline: [{ id: `t-${now.getTime()}`, createdAt: now.toISOString(), text: 'Оператор создал заявку' }]
  }

  requests.unshift(nextRequest)
  return nextRequest
})