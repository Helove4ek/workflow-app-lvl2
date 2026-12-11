import { requests, users } from '../../data/db'
import type { ApiRequest } from '../../../app/types/api'

interface ApiAssignInput {
  assigneeUserId: string | null
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const request = requests.find((r) => r.id === id)
  if (!request) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  const body = await readBody<Partial<ApiAssignInput>>(event)

  // Валидация: либо null (снять исполнителя), либо существующий пользователь
  const assigneeUserId = body?.assigneeUserId ?? null
  if (assigneeUserId !== null && !users.some((u) => u.id === assigneeUserId)) {
    throw createError({ statusCode: 400, statusMessage: 'Исполнитель не найден', data: { code: 'VALIDATION' } })
  }

  const previous = request.assigneeUserId
  request.assigneeUserId = assigneeUserId

  const now = new Date()
  const prevName = previous ? users.find((u) => u.id === previous)?.name ?? 'Исполнитель' : 'Не назначен'
  const nextName = assigneeUserId ? users.find((u) => u.id === assigneeUserId)?.name ?? 'Исполнитель' : 'Не назначен'

  // Если заявка была «Новой» и назначен исполнитель — переводим в «Назначена».
  const wasAssigned = request.assigneeUserId !== null
  if (request.status === 'new' && wasAssigned) {
    request.status = 'assigned'
  }

  request.timeline.push({
    id: `t-${now.getTime()}`,
    createdAt: now.toISOString(),
    text: `Оператор назначил исполнителя: ${prevName} › ${nextName}`
  })

  return request as ApiRequest
})