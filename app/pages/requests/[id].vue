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

const assigneeOptions = computed(() => [
  { value: 'none', label: 'Не назначен' },
  ...(detail.context.value.users.filter((u) => u.role !== 'Оператор').map((u) => ({ value: u.id, label: u.name })))
])

const assigneeModalOpen = ref(false)
const selectedAssignee = ref('none')
const assignSaving = ref(false)
const assignError = ref('')

function openAssign() {
  const req = detail.request.value
  if (!req) return
  selectedAssignee.value = req.assignee
  assignError.value = ''
  assigneeModalOpen.value = true
}

async function saveAssign() {
  const req = detail.request.value
  if (!req || assignSaving.value) return
  assignSaving.value = true
  assignError.value = ''
  try {
    const ok = await detail.assign(selectedAssignee.value === 'none' ? null : selectedAssignee.value)
    if (ok) {
      assigneeModalOpen.value = false
    } else {
      assignError.value = 'Не удалось сохранить исполнителя. Попробуйте ещё раз.'
    }
  } finally {
    assignSaving.value = false
  }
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
                <dd>{{ detail.request.value.assigneeName }}</dd>
              </div>
              <div class="param">
                <dt>Приоритет</dt>
                <dd>{{ priorityLabels[detail.request.value.priority] }}</dd>
              </div>
              <div class="param">
                <dt>Срок решения</dt>
                <dd>{{ detail.request.value.dueLabel }}</dd>
              </div>
            </dl>
            <AppButton variant="primary" size="md" block class="assign-btn" @click="openAssign">
              Назначить исполнителя
            </AppButton>
          </section>
        </aside>
      </div>
    </template>

    <div v-else class="notfound">
      <AppEmptyState title="Заявка не найдена" description="Проверьте адрес или вернитесь к заявкам." icon="404">
        <AppButton variant="secondary" size="sm" @click="backToRequests">К списку заявок</AppButton>
      </AppEmptyState>
    </div>

    <!-- Модалка назначения (вынесена из условного блока, чтобы не перемонтироваться
         при обновлении request и корректно реагировать на open=false) -->
    <AppModal v-model:open="assigneeModalOpen" title="Назначить исполнителя">
      <div class="form-group">
        <label class="field-label" for="assignee-select">Исполнитель</label>
        <select id="assignee-select" v-model="selectedAssignee" class="form-select" :disabled="assignSaving">
          <option v-for="o in assigneeOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
        <p v-if="assignError" class="assign-error" role="alert">{{ assignError }}</p>
      </div>
      <template #footer>
        <AppButton variant="ghost" size="md" @click="assigneeModalOpen = false" :disabled="assignSaving">Отмена</AppButton>
        <AppButton variant="primary" size="md" :disabled="assignSaving" @click="saveAssign">
          {{ assignSaving ? 'Сохранение…' : 'Сохранить' }}
        </AppButton>
      </template>
    </AppModal>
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
  align-items: baseline;
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}
.param:last-child { border-bottom: none; }
.param dt { color: var(--text-secondary); font-size: 12px; }
.param dd { margin: 0; text-align: right; }
.assign-btn { margin-top: var(--space-4); }
.form-group { display: flex; flex-direction: column; gap: var(--space-2); }
.field-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.form-select {
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
}
.form-select:focus { border-color: var(--accent-purple); outline: 1px solid var(--accent-purple); }
.assign-error { color: var(--danger); font-size: 13px; }

@media (min-width: 768px) {
  .detail-grid { grid-template-columns: 1fr; }
}
@media (min-width: 1100px) {
  .detail-grid { grid-template-columns: 1fr 340px; }
  .detail-side { position: sticky; top: calc(var(--header-h) + 16px); }
}
</style>