<script setup lang="ts">
export interface FilterOption {
  value: string
  label: string
}

const props = withDefaults(defineProps<{
  id: string
  label: string
  modelValue: string
  options: FilterOption[]
  placeholder?: string
  disabled?: boolean
}>(), {
  placeholder: '',
  disabled: false
})

const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const rootRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLUListElement | null>(null)
const open = ref(false)
const activeIndex = ref(-1)

const selectedLabel = computed(() => {
  const found = props.options.find((o) => o.value === props.modelValue)
  return found?.label ?? props.placeholder ?? ''
})

function toggle() {
  if (props.disabled) return
  open.value ? close() : openDropdown()
}

function openDropdown() {
  open.value = true
  const idx = props.options.findIndex((o) => o.value === props.modelValue)
  activeIndex.value = idx >= 0 ? idx : -1
  requestAnimationFrame(() => highlightActive())
}

function close() {
  open.value = false
  activeIndex.value = -1
}

function select(value: string) {
  emit('update:modelValue', value)
  close()
}

function onKeydown(e: KeyboardEvent) {
  if (props.disabled) return
  if (e.key === 'Escape') {
    close()
    rootRef.value?.querySelector('button')?.focus()
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (!open.value) openDropdown()
    else move(1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (!open.value) openDropdown()
    else move(-1)
} else if (e.key === 'Enter' || e.key === ' ') {
    if (open.value && activeIndex.value >= 0) {
      e.preventDefault()
      const opt = props.options[activeIndex.value]
      if (opt) select(opt.value)
    }
  }
}

function move(dir: number) {
  const len = props.options.length
  if (len === 0) return
  activeIndex.value = (activeIndex.value + dir + len) % len
  highlightActive()
}

function highlightActive() {
  const items = listRef.value?.querySelectorAll<HTMLElement>('[role="option"]')
  items?.forEach((el, i) => {
    if (i === activeIndex.value) el.focus()
  })
}

function onClickOutside(e: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    close()
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div ref="rootRef" class="filter-select">
    <label :for="id" class="filter-label">{{ label }}</label>
<button
      :id="id"
      type="button"
      class="filter-trigger"
      :class="{ 'is-disabled': disabled }"
      :aria-haspopup="'listbox'"
      :aria-expanded="open"
      :disabled="disabled"
      @click="toggle"
      @keydown="onKeydown"
    >
      <span class="filter-value" :class="{ placeholder: !selectedLabel || selectedLabel === placeholder }">
{{ selectedLabel || placeholder || 'Все' }}
      </span>
      <span class="filter-chevron" aria-hidden="true">▾</span>
    </button>
    <Transition name="dropdown">
      <ul v-if="open" ref="listRef" class="filter-menu" role="listbox" :aria-label="label" @keydown="onKeydown">
        <li
          v-for="(opt, i) in options"
          :key="opt.value"
          role="option"
          :aria-selected="opt.value === modelValue"
          :tabindex="i === activeIndex ? 0 : -1"
          :class="{ selected: opt.value === modelValue }"
          @click="select(opt.value)"
          @mouseenter="activeIndex = i"
        >
          {{ opt.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.filter-select {
  position: relative;
  min-width: 0;
}
.filter-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 5px;
}
.filter-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  text-align: left;
  font-size: 14px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.filter-trigger:hover { border-color: var(--border-focus); }
.filter-trigger.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.filter-trigger.is-disabled:hover { border-color: var(--border-strong); }
.filter-trigger:focus-visible {
  outline: 2px solid var(--accent-purple);
  outline-offset: 1px;
}
.filter-value.placeholder { color: var(--text-muted); }
.filter-chevron {
  color: var(--text-muted);
  font-size: 12px;
  transition: transform 0.15s ease;
}
.filter-trigger[aria-expanded="true"] .filter-chevron { transform: rotate(180deg); }
.filter-menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  margin: 0;
  padding: 4px;
  list-style: none;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  z-index: 40;
  max-height: 260px;
  overflow-y: auto;
}
.filter-menu li {
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 14px;
  color: var(--text-primary);
}
.filter-menu li:hover,
.filter-menu li[tabindex="0"] { background: var(--surface-alt); }
.filter-menu li.selected {
  background: rgba(143,133,255,0.14);
  color: var(--accent-purple);
  font-weight: 600;
}
.dropdown-enter-active, .dropdown-leave-active { transition: opacity 0.12s ease, transform 0.12s ease; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-4px); }
</style>

