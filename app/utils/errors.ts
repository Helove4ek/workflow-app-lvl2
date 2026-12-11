// Формирование понятного сообщения об ошибке API. Сервер возвращает статусы
// 429 (слишком много запросов) и 500 (внутренняя ошибка) — для них свои тексты.

export interface ApiErrorInfo {
  statusCode: number
  message: string
}

export function describeApiError(error: unknown): ApiErrorInfo {
  const statusCode = getErrorStatus(error)

  switch (statusCode) {
    case 429:
      return {
        statusCode,
        message: 'Слишком много запросов. Подождите немного и повторите.'
      }
    case 500:
      return {
        statusCode,
        message: 'Сервер временно недоступен. Попробуйте ещё раз через пару секунд.'
      }
    case 404:
      return { statusCode, message: 'Заявка не найдена. Она могла быть удалена.' }
    case 0:
      return { statusCode, message: 'Нет соединения с сервером. Проверьте подключение к интернету.' }
    default:
      return { statusCode, message: 'Не удалось загрузить данные. Попробуйте повторить запрос.' }
  }
}

function getErrorStatus(error: unknown): number {
  if (error && typeof error === 'object') {
    const e = error as { statusCode?: unknown; status?: unknown; response?: { status?: unknown } }
    const raw = e.statusCode ?? e.status ?? e.response?.status
    const n = Number(raw)
    return Number.isFinite(n) ? n : 0
  }
  return 0
}

/** Краткая метка для состояний загрузки (заголовок ошибки). */
export function errorTitle(error: unknown): string {
  const s = getErrorStatus(error)
  if (s === 429) return 'Слишком много запросов'
  if (s === 500) return 'Ошибка сервера'
  if (s === 404) return 'Заявка не найдена'
  if (s === 0) return 'Нет соединения'
  return 'Не удалось загрузить данные'
}