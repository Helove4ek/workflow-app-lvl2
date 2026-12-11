import { requests } from '../../../../data/db'

// Входные и выходные типы локальны для сервера — сервер не должен зависеть от
// клиентского каталога app/.
interface ApiCommentOutput {
  id: string
  authorId: string
  createdAt: string
  text: string
}

interface ApiCreateCommentInput {
  text: string
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const request = requests.find((r) => r.id === id)
  if (!request) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  const body = await readBody<Partial<ApiCreateCommentInput>>(event)
  if (!body || typeof body.text !== 'string' || !body.text.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Пустой комментарий', data: { code: 'VALIDATION' } })
  }

  const now = new Date()
  const comment: ApiCommentOutput = {
    id: `c-${now.getTime()}`,
    authorId: 'user-operator',
    createdAt: now.toISOString(),
    text: body.text.trim()
  }

  request.comments.push(comment)
  request.timeline.push({
    id: `t-${now.getTime()}`,
    createdAt: now.toISOString(),
    text: 'Оператор добавил комментарий'
  })

  return comment
})