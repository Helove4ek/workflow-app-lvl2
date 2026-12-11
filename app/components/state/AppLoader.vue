<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
}>(), { label: 'Загрузка…' })
</script>

<template>
  <div class="loader" role="status" :aria-label="label">
    <span class="spinner" aria-hidden="true"></span>
    <span class="loader-label">{{ label }}</span>
  </div>
</template>

<style scoped>
.loader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: var(--space-7) 0;
  color: var(--text-secondary);
}
.spinner {
  width: 26px;
  height: 26px;
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.loader-label {
  font-size: 14px;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
