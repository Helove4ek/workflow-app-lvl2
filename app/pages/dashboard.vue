<script setup lang="ts">
import { useRequests } from '~/composables/useRequests'
import { describeApiError, errorTitle } from '~/utils/errors'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Обзор — WorkFlow' })

const requestsApi = useRequests()
// Сбрасываем на страницу 1 и показываем последние N заявок.
requestsApi.setPage(1)
const recent = computed(() => requestsApi.requests.value.slice(0, 6))

// Показатели по статусам считаются из реальных данных API.
const metrics = computed(() => {
  const all = requestsApi.requests.value
  return [
    { key: 'new', label: 'Новые заявки', count: all.filter((r) => r.status === 'new').length, hint: 'Ожидают назначения' },
    { key: 'in_progress', label: 'В работе', count: all.filter((r) => r.status === 'in_progress').length, hint: 'Назначены исполнителям' },
    { key: 'waiting', label: 'Ожидают ответа', count: all.filter((r) => r.status === 'waiting').length, hint: 'Нужна информация' },
    { key: 'solved', label: 'Решены', count: all.filter((r) => r.status === 'solved' || r.status === 'closed').length, hint: 'За эту неделю' }
  ]
})

const errorInfo = computed(() =>
  requestsApi.error.value ? describeApiError(requestsApi.error.value) : null
)
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <h1 class="page-title">Обзор</h1>
      <p class="page-subtitle">Обзор работы поддержки</p>
    </header>

    <AppErrorState
      v-if="errorInfo"
      :title="errorTitle(requestsApi.error.value)"
      :message="errorInfo.message"
      @retry="requestsApi.refresh()"
    />
    <AppSkeletonTable v-else-if="requestsApi.pending.value" :rows="6" />

    <template v-else>
      <section class="metrics" aria-label="Показатели" v-if="metrics.length">
        <div v-for="m in metrics" :key="m.key" class="metric">
          <span class="metric-title">{{ m.label }}</span>
          <span class="metric-count">{{ m.count }}</span>
          <span class="metric-hint">{{ m.hint }}</span>
        </div>
      </section>

      <div class="section-head">
        <h2 class="section-title">Последние заявки</h2>
        <AppButton variant="secondary" size="sm" @click="navigateTo('/requests')">Все заявки</AppButton>
      </div>

      <AppEmptyState
        v-if="requestsApi.isEmpty.value"
        title="Заявок пока нет"
        description="Обращения появятся здесь после создания."
        icon="▣"
      />
      <RequestTable v-else :requests="recent" @open="(id) => navigateTo(`/requests/${id}`)" />
    </template>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-5); }
.page-title { font-size: 28px; color: var(--text-white); }
.page-subtitle { color: var(--text-secondary); font-size: 14px; margin-top: 2px; }
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}
.metric {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.metric-title { font-size: 12px; font-weight: 500; color: var(--text-secondary); }
.metric-count { font-size: 32px; font-weight: 700; color: var(--text-white); line-height: 1; }
.metric-hint { font-size: 12px; color: var(--text-muted); }
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}
.section-title { font-size: 22px; color: var(--text-white); }
</style>