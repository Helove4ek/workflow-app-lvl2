import { requests } from '../../data/db'
import type { ApiRequest } from '../../../app/types/api'

export default defineEventHandler<ApiRequest>((event) => {
  const id = getRouterParam(event, 'id')
  const found = requests.find((r) => r.id === id)
  if (!found) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }
  return found
})