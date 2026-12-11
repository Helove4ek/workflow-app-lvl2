import type { ApiRequest } from '~/types/api'
import type { MappingContext } from '~/utils/apiMappers'
import { mapRequest } from '~/utils/apiMappers'
import { fetchRequestById, createComment, patchRequest } from '~/services/apiClient'

/**
 * Карточка одной заявки: грузит заявку по id из API (или фолбэк-данных на
 * статическом хостинге) и объединяет её со справочниками через единый маппинг.
 */
export function useRequestDetail(id: string) {
  const reference = useReferenceData()

  const data = ref<ApiRequest | null>(null)
  const pending = ref(true)
  const error = ref<unknown>(null)

  async function load() {
    pending.value = true
    error.value = null
    try {
      data.value = await fetchRequestById(id)
    } catch (e) {
      error.value = e
    } finally {
      pending.value = false
    }
  }

  watch(() => id, () => load(), { immediate: true })

  const request = computed(() =>
    data.value ? mapRequest(data.value, reference.context.value) : null
  )

  const isLoading = computed(() => pending.value || reference.pending.value)
  const loadError = computed(() => error.value || reference.error.value)

  // Добавление комментария.
  async function addComment(text: string): Promise<boolean> {
    const current = data.value
    if (!text.trim() || !current) return false
    try {
      const res = await createComment(current.id, text.trim())
      data.value = {
        ...current,
        comments: [...(current.comments ?? []), res],
        timeline: [
          ...(current.timeline ?? []),
          { id: res.id, createdAt: res.createdAt, text: 'Оператор добавил комментарий' }
        ]
      }
      return true
    } catch {
      return false
    }
  }

  // Обновление полей заявки (исполнитель/приоритет).
  async function update(changes: { assigneeUserId?: string | null; priority?: ApiRequest['priority'] }): Promise<boolean> {
    const current = data.value
    if (!current) return false
    try {
      const updated = await patchRequest(current.id, changes)
      // Поверхностная копия: гарантируем смену ссылки, чтобы реактивность Vue
      // заметила обновление даже когда фолбэк мутирует и возвращает тот же объект.
      data.value = { ...updated }
      return true
    } catch {
      return false
    }
  }

  // Назначение исполнителя.
  async function assign(assigneeUserId: string | null): Promise<boolean> {
    return update({ assigneeUserId })
  }

  // Смена приоритета.
  async function changePriority(priority: ApiRequest['priority']): Promise<boolean> {
    return update({ priority })
  }

  return {
    request,
    isLoading,
    loadError,
    refresh: load,
    addComment,
    assign,
    changePriority,
    update,
    context: reference.context
  }
}