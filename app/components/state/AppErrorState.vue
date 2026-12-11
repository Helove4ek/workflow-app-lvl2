<script setup lang="ts">
const props = defineProps<{
  title?: string
  message?: string
}>()

const emit = defineEmits<{ (e: 'retry'): void }>()

const retryLabel = computed(() => props.title ?? 'Не удалось загрузить данные')
const errorMessage = computed(() => props.message ?? 'Что-то пошло не так. Попробуйте повторить запрос.')
</script>

<template>
  <div class="error-state" role="alert">
    <div class="error-icon" aria-hidden="true">⚠️</div>
    <h3 class="error-title">{{ retryLabel }}</h3>
    <p class="error-message">{{ errorMessage }}</p>
    <AppButton variant="primary" @click="emit('retry')">Повторить</AppButton>
  </div>
</template>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--space-7) var(--space-4);
}
.error-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  margin-bottom: var(--space-4);
  border-radius: var(--radius-lg);
  background: rgba(255,128,163,0.14);
  font-size: 26px;
}
.error-title {
  font-size: 17px;
  color: var(--danger);
  margin-bottom: var(--space-2);
}
.error-message {
  font-size: 14px;
  color: var(--text-secondary);
  max-width: 380px;
  margin-bottom: var(--space-5);
}
</style>