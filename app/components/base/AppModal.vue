<script setup lang="ts">
const props = withDefaults(defineProps<{
  open: boolean
  title: string
  closeOnEsc?: boolean
  closeOnBackdrop?: boolean
}>(), {
  closeOnEsc: true,
  closeOnBackdrop: true
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'update:open', value: boolean): void
}>()

const dialogRef = ref<HTMLElement | null>(null)
const lastFocused = ref<HTMLElement | null>(null)

function close() {
  emit('close')
  emit('update:open', false)
}

function onWindowKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.closeOnEsc) {
    e.preventDefault()
    close()
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.closeOnEsc) {
    e.preventDefault()
    close()
  } else if (e.key === 'Tab') {
    trapFocus(e)
  }
}

function trapFocus(e: KeyboardEvent) {
  const dialog = dialogRef.value
  if (!dialog) return
const focusables = dialog.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea, select, input, [tabindex]:not([tabindex="-1"])',
  )
  if (focusables.length === 0) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (!first || !last) return
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

function onOpen() {
  lastFocused.value = document.activeElement as HTMLElement
  // фокус на диалог при открытии
  requestAnimationFrame(() => {
    dialogRef.value?.focus()
  })
}

function onClose() {
  lastFocused.value?.focus()
}

watch(() => props.open, (val) => {
  if (val) {
    onOpen()
    window.addEventListener('keydown', onWindowKeydown)
  } else {
    onClose()
    window.removeEventListener('keydown', onWindowKeydown)
  }
})

onBeforeUnmount(() => window.removeEventListener('keydown', onWindowKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="modal-backdrop"
        role="presentation"
        @mousedown.self="closeOnBackdrop && close()"
      >
        <div
          ref="dialogRef"
          class="modal"
          :class="open && 'modal-open'"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          tabindex="-1"
          @keydown="onKeydown"
        >
          <header class="modal-header">
            <h3 class="modal-title">{{ title }}</h3>
            <button type="button" class="modal-close" aria-label="Закрыть окно" @click="close">×</button>
          </header>
          <div class="modal-body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="modal-footer">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: rgba(16, 24, 40, 0.5);
}
.modal {
  width: 100%;
  max-width: 520px;
  max-height: calc(100vh - var(--space-6));
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  outline: none;
  overflow: hidden;
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border);
}
.modal-title {
  font-size: 16px;
}
.modal-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  font-size: 22px;
  line-height: 1;
  transition: background 0.15s ease;
}
.modal-close:hover { background: var(--surface-alt); color: var(--text-primary); }
.modal-body {
  padding: var(--space-5);
  overflow-y: auto;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-top: 1px solid var(--border);
}

.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-active .modal { transform: scale(0.98); transition: transform 0.2s ease; }
.modal-leave-active .modal { transition: transform 0.2s ease; }
.modal-leave-to .modal { transform: scale(0.98); }
</style>
