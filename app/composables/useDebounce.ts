import type { Ref } from 'vue'

/**
 * Возвращает «отложенное» значение, которое обновляется только спустя `delay` мс
 * после последнего изменения исходного реактивного значения. Используется для
 * поиска: запрос уходит не на каждый введённый символ, а после паузы ввода.
 */
export function useDebounce<T>(value: Ref<T>, delay = 300): Readonly<Ref<T>> {
  const debounced = ref(value.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(value, (v) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = v
    }, delay)
  })

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer)
  })

  return debounced
}