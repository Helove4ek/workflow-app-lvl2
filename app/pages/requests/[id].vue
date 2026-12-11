<script setup lang="ts">
import { describeApiError, errorTitle } from '~/utils/errors'
import { useRequestDetail } from '~/composables/useRequestDetail'
import { priorityLabels } from '~/utils/types'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Карточка заявки — WorkFlow' })

const route = useRoute()
const id = String(route.params.id)

const detail = useRequestDetail(id)

const isLoading = computed(() => detail.isLoading.value)
const errorInfo = computed(() =>
  detail.loadError.value ? describeApiError(detail.loadError.value) : null
)

// Опции исполнителей и приоритетов для инлайн-селектов в панели параметров.
const assigneeOptions = computed(() => [
  { value: 'none', label: 'Не назначен' },
  ...(detail.context.value.users.filter((u) => u.role !== 'Оператор').map((u) => ({ value: u.id, label: u.name })))
])

const priorityOptionList = (Object.keys(priorityLabels) as (keyof typeof priorityLabels)[]).map((k) => ({
  value: k,
  label: priorityLabels[k]
}))

// Состояния сохранения инлайн-полей.
const savingFields = ref<{ assignee?: boolean; priority?: boolean }>({})

function isSaving(field: 'assignee' | 'priority'): boolean {
  return !!savingFields.value[field]
}

async function changeAssignee(value: string) {
  const req = detail.request.value
  if (!req || isSaving('assignee') || value === req.assignee) return
  savingFields.value = { ...savingFields.value, assignee: true }
  const newValue = value === 'none' ? null : value
  const ok = await detail.assign(newValue)
  savingFields.value = { ...savingFields.value, assignee: false }
  if (!ok) {
    // возвращаем выпадающий список к фактическому значению (ошибка)
  }
}

async function changePriority(value: string) {
  const req = detail.request.value
  if (!req || isSaving('priority') || value === req.priority) return
  savingFields.value = { ...savingFields.value, priority: true }
  const ok = await detail.changePriority(value as (typeof priorityLabels)[keyof typeof priorityLabels])
  savingFields.value = { ...savingFields.value, priority: false }
  void ok
}

async function handleAddComment(text: string) {
  const ok = await detail.addComment(text)
  return ok
}

function backToRequests() {
  navigateTo('/requests')
}
</script>

<template>
  <div class="page container">
    <AppErrorState
      v-if="errorInfo"
      :title="errorTitle(detail.loadError.value)"
      :message="errorInfo.message"
      @retry="detail.refresh()"
    />

    <template v-else-if="isLoading">
      <div class="detail-loading">
        <AppLoader label="Загружаем заявку…" />
      </div>
    </template>

    <template v-else-if="detail.request.value">
      <NuxtLink to="/requests" class="back-link">← К списку заявок</NuxtLink>

      <header class="detail-head">
        <h1 class="detail-title">{{ detail.request.value.title }}</h1>
        <div class="detail-meta">
          {{ detail.request.value.number }} · Создана {{ detail.request.value.createdAt }}
        </div>
        <div class="detail-badges">
          <AppStatusBadge :value="detail.request.value.status" />
          <AppPriorityBadge :value="detail.request.value.priority" />
        </div>
      </header>

      <div class="detail-grid">
        <div class="detail-main">
          <section class="panel">
            <h2 class="panel-title">Описание проблемы</h2>
            <p class="panel-text">{{ detail.request.value.description }}</p>
          </section>

          <section class="panel">
            <h2 class="panel-title">Комментарии · {{ detail.request.value.commentsCount }}</h2>
            <RequestComments :comments="detail.request.value.comments" @add="handleAddComment" />
          </section>

          <section class="panel">
            <h2 class="panel-title">История заявки</h2>
            <RequestTimeline :timeline="detail.request.value.timeline" />
          </section>
        </div>

        <aside class="detail-side">
          <section class="panel side-panel">
            <h2 class="panel-title">Параметры</h2>
            <dl class="params">
              <div class="param">
                <dt>Клиент</dt>
                <dd>{{ detail.request.value.client }}</dd>
              </div>
              <div class="param">
                <dt>Категория</dt>
                <dd>{{ detail.request.value.category }}</dd>
              </div>
              <div class="param">
                <dt>Исполнитель</dt>
                <dd class="param-value">
                  <select
                    class="param-select"
                    :value="detail.request.value.assignee"
                    :disabled="isSaving('assignee')"
                    @change="changeAssignee(($event.target as HTMLSelectElement).value)"
                  >
                    <option v-for="o in assigneeOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
                  </select>
                </dd>
              </div>
              <div class="param">
                <dt>Приоритет</dt>
                <dd class="param-value">
                  <select
                    class="param-select"
                    :value="detail.request.value.priority"
                    :disabled="isSaving('priority')"
                    @change="changePriority(($event.target as HTMLSelectElement).value)"
                  >
                    <option v-for="o in priorityOptionList" :key="o.value" :value="o.value">{{ o.label }}</option>
                  </select>
                </dd>
              </div>
              <div class="param">
                <dt>Срок решения</dt>
                <dd>{{ detail.request.value.dueLabel }}</dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </template>

    <div v-else class="notfound">
      <AppEmptyState title="Заявка не найдена" description="Проверьте адрес или вернитесь к заявкам." icon="404">
        <AppButton variant="secondary" size="sm" @click="backToRequests">К списку заявок</AppButton>
      </AppEmptyState>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: var(--space-3);
  font-size: 14px;
  color: var(--text-secondary);
}
.back-link:hover { color: var(--text-white); }
.detail-loading { padding: var(--space-7) 0; }
.detail-head { margin-bottom: var(--space-5); }
.detail-title { font-size: 28px; color: var(--text-white); }
.detail-meta { margin-top: 4px; font-size: 14px; color: var(--text-secondary); }
.detail-badges {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
}
.detail-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  align-items: start;
}
.detail-main { display: flex; flex-direction: column; gap: var(--space-4); }
.panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}
.panel-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-white);
  margin-bottom: var(--space-4);
}
.panel-text {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
  max-width: 640px;
}
.detail-side { display: flex; flex-direction: column; }
.side-panel { align-self: flex-start; width: 100%; }
.params { margin: 0; padding: 0; display: flex; flex-direction: column; }
.param {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}
.param:last-child { border-bottom: none; }
.param dt { color: var(--text-secondary); font-size: 12px; flex-shrink: 0; }
.param dd { margin: 0; text-align: right; min-width: 0; }
.param-value { min-width: 0; flex: 1; display: flex; justify-content: flex-end; }
.param-select {
  max-width: 220px;
  width: 100%;
  padding: 8px 10px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-weight: 500;
  font-size: 13px;
  cursor: pointer;
  text-align: right;
}
.param-select:hover:not(:disabled) { border-color: var(--border-hover); }
.param-select:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.param-select:disabled { opacity: 0.6; cursor: wait; }

@media (min-width: 768px) {
  .detail-grid { grid-template-columns: 1fr; }
}
@media (min-width: 1100px) {
  .detail-grid { grid-template-columns: 1fr 340px; }
  .detail-side { position: sticky; top: calc(var(--header-h) + 16px); }
}
</style>