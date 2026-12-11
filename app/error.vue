<script setup lang="ts">
const { nav: $nav } = useNav()
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
useSeoMeta({ title: 'Ошибка — WorkFlow' })

const is404 = computed(() => props.error.statusCode === 404)
</script>

<template>
  <div class="error page container">
    <div class="error-icon">{{ is404 ? '404' : error.statusCode }}</div>
    <h1 class="error-title">{{ is404 ? 'Страница не найдена' : 'Что-то пошло не так' }}</h1>
    <p class="error-text">
      {{ is404 ? 'Проверьте адрес или вернитесь к заявкам.' : 'Сервис временно недоступен. Попробуйте ещё раз.' }}
    </p>
    <AppButton variant="primary" size="md" @click="$nav('/requests')">Вернуться к заявкам</AppButton>
    <AppButton variant="ghost" size="md" class="retry" @click="clearError({ redirect: '/' })">На главную</AppButton>
  </div>
</template>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  text-align: center;
  gap: var(--space-3);
}
.error-icon {
  font-size: 32px;
  font-weight: 700;
  color: var(--accent-purple);
}
.error-title {
  font-size: 28px;
  color: var(--text-white);
}
.error-text {
  color: var(--text-secondary);
  font-size: 14px;
  max-width: 400px;
}
.retry { margin-top: var(--space-2); }
</style>