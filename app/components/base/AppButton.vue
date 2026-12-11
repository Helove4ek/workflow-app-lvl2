<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
  type?: 'button' | 'submit'
  disabled?: boolean
  block?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  block: false
})

const emit = defineEmits<{ (e: 'click', ev: MouseEvent): void }>()
</script>

<template>
  <button
    :type="type"
    class="btn"
    :class="[`btn-${variant}`, `btn-${size}`, { block }]"
    :disabled="disabled"
    v-bind="$attrs"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 4px;
  font-weight: 500;
  line-height: 1;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease, filter 0.15s ease;
}
.btn-sm { padding: 8px 14px; font-size: 13px; }
.btn-md { padding: 12px 20px; font-size: 14px; }
.btn.block { width: 100%; }

.btn-primary { background: linear-gradient(90deg, #635bff, #c548ab); color: #ffffff; border: none; }
.btn-primary:hover:not(:disabled) { filter: brightness(1.08); }
.btn-primary:active:not(:disabled) { transform: translateY(1px); }
.btn-primary:disabled { background: #2f2a6a; color: #8e88a8; border: none; }

.btn-secondary { background: #23204d; color: #e8e7ec; border-color: #615b94; }
.btn-secondary:hover:not(:disabled) { background: #24214d; }
.btn-secondary:disabled { background: #2f2a6a; color: #8e88a8; border-color: #615b94; }

.btn-ghost { background: transparent; color: #b9b3d4; border-color: #413e74; }
.btn-ghost:hover:not(:disabled) { background: rgba(255,255,255,0.06); color: #ffffff; }
.btn-ghost:disabled { color: #8e88a8; border-color: #383661; }

.btn-danger { background: transparent; color: #ff80a3; border-color: #ff80a3; }
.btn-danger:hover:not(:disabled) { background: rgba(255,128,163,0.12); }

.btn:focus-visible {
  outline: 2px solid #635bff;
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 1;
  cursor: not-allowed;
}
</style>