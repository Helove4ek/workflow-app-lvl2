<script setup lang="ts">
import { describeApiError, errorTitle } from '~/utils/errors'
import { REQUEST_PER_PAGE, useRequests } from '~/composables/useRequests'
import { useRequestUrlSync } from '~/composables/useRequestUrlSync'
import { priorityOptionList } from '~/utils/filters'
import type { TicketRequest } from '~/utils/types'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Заявки — WorkFlow' })

const requestsApi = useRequests()
const { filters, page } = requestsApi

// Синхронизация с URL: фильтры и страница отражаются в адресной строке.
useRequestUrlSync({ filters, page })

// При изменении параметров фильтра сбрасываем страницу на первую.
watch(() => JSON.stringify(filters.value), () => {
  if (page.value !== 1) page.value = 1
})

// ---- Состояния ----
const pending = computed(() => requestsApi.pending.value)
const errorInfo = computed(() =>
  requestsApi.error.value ? describeApiError(requestsApi.error.value) : null
)
const isEmpty = computed(() => requestsApi.isEmpty.value)
const referencePending = computed(() => requestsApi.referencePending.value)

// ---- Пагинация ----
const totalPages = computed(() => requestsApi.totalPages.value)
const totalCount = computed(() => requestsApi.total.value)
const pageStart = computed(() =>
  totalCount.value === 0 ? 0 : (requestsApi.page.value - 1) * REQUEST_PER_PAGE + 1
)
const pageEnd = computed(() =>
  Math.min(requestsApi.page.value * REQUEST_PER_PAGE, totalCount.value)
)

// ---- Создание заявки ----
const createOpen = ref(false)
const createForm = ref({
  title: '',
  customerId: '',
  categoryId: '',
  priority: 'normal' as TicketRequest['priority'],
  description: ''
})
const createError = ref('')
const createSaving = ref(false)
const categories = computed(() => requestsApi.context.value.categories)
const customers = computed(() => requestsApi.context.value.customers)

function openCreate() {
  createForm.value = {
    title: '',
    customerId: customers.value[0]?.id ?? '',
    categoryId: categories.value[0]?.id ?? '',
    priority: 'normal',
    description: ''
  }
  createError.value = ''
  createOpen.value = true
}

async function saveCreate() {
  if (!createForm.value.title.trim() || createSaving.value) return
  createSaving.value = true
  createError.value = ''
  try {
    const created = await requestsApi.create({
      title: createForm.value.title,
      customerId: createForm.value.customerId,
      categoryId: createForm.value.categoryId,
      priority: createForm.value.priority,
      description: createForm.value.description
    })
    createOpen.value = false
    navigateTo(`/requests/${created.id}`)
  } catch (e) {
    createError.value = describeApiError(e).message
  } finally {
    createSaving.value = false
  }
}

function open(id: string) {
  navigateTo(`/requests/${id}`)
}
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <h1 class="page-title">Заявки</h1>
      <p class="page-subtitle">Все обращения в одном месте</p>
    </header>

    <div class="create-row">
      <AppButton variant="primary" size="md" @click="openCreate" :disabled="referencePending">
        Создать заявку
      </AppButton>
    </div>

    <RequestFilters
      v-model="filters"
      :customer-options="requestsApi.customerOptions.value"
      :assignee-options="requestsApi.assigneeOptions.value"
      :disabled="pending"
    />

    <p v-if="pending && totalCount > 0" class="refreshing-note" role="status">
      Обновляем данные…
    </p>

    <!-- Error: временная ошибка сервера -->
    <AppErrorState
      v-if="errorInfo"
      :title="errorTitle(requestsApi.error.value)"
      :message="errorInfo.message"
      @retry="requestsApi.refresh()"
    />

    <!-- Loading (skeleton) -->
    <AppSkeletonTable v-else-if="pending" :rows="6" />

    <!-- Empty state -->
    <AppEmptyState
      v-else-if="isEmpty"
      title="Заявок не найдено"
      description="Попробуйте изменить параметры поиска или фильтры."
      icon="▣"
    >
      <AppButton variant="secondary" size="md" @click="requestsApi.setFilters({ search: '', status: 'all', priority: 'all', client: 'all', assignment: 'all', sort: 'newest' })">
        Сбросить фильтры
      </AppButton>
    </AppEmptyState>

    <!-- List -->
    <template v-else>
      <RequestTable :requests="requestsApi.requests.value" @open="open" />

      <div v-if="totalPages > 1" class="pagination">
        <span class="pagination-info">
          Показано {{ pageStart }}–{{ pageEnd }} из {{ totalCount }}
        </span>
        <div class="pagination-btns">
          <AppButton variant="secondary" size="sm" :disabled="requestsApi.page.value <= 1" @click="requestsApi.setPage(requestsApi.page.value - 1)">
            Назад
          </AppButton>
          <button
            v-for="p in totalPages"
            :key="p"
            class="page-num"
            :class="{ active: p === requestsApi.page.value }"
            @click="requestsApi.setPage(p)"
          >
            {{ p }}
          </button>
          <AppButton variant="secondary" size="sm" :disabled="requestsApi.page.value >= totalPages" @click="requestsApi.setPage(requestsApi.page.value + 1)">
            Далее
          </AppButton>
        </div>
      </div>
    </template>

    <!-- Модалка создания -->
    <AppModal v-model:open="createOpen" title="Создать заявку">
      <div class="create-form">
        <div class="c-field">
          <label class="c-label" for="c-title">Название заявки</label>
          <input id="c-title" v-model="createForm.title" type="text" class="c-input" placeholder="Краткое описание проблемы" />
        </div>
        <div class="c-grid">
          <div class="c-field">
            <label class="c-label" for="c-client">Клиент</label>
            <select id="c-client" v-model="createForm.customerId" class="c-input">
              <option v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>
          <div class="c-field">
            <label class="c-label" for="c-category">Категория</label>
            <select id="c-category" v-model="createForm.categoryId" class="c-input">
              <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>
        </div>
        <div class="c-field">
          <label class="c-label" for="c-priority">Приоритет</label>
          <select id="c-priority" v-model="createForm.priority" class="c-input">
            <option v-for="o in priorityOptionList.filter(p => p.value !== 'all')" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
        </div>
        <div class="c-field">
          <label class="c-label" for="c-desc">Описание</label>
          <textarea id="c-desc" v-model="createForm.description" rows="3" class="c-input c-textarea" placeholder="Опишите проблему подробнее"></textarea>
        </div>
        <p v-if="createError" class="create-error" role="alert">{{ createError }}</p>
      </div>
      <template #footer>
        <AppButton variant="ghost" size="md" @click="createOpen = false">Отмена</AppButton>
        <AppButton variant="primary" size="md" :disabled="!createForm.title.trim() || createSaving" @click="saveCreate">
          {{ createSaving ? 'Создание…' : 'Создать' }}
        </AppButton>
      </template>
    </AppModal>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-5); }
.page-title { font-size: 28px; color: var(--text-white); }
.page-subtitle { color: var(--text-secondary); font-size: 14px; margin-top: 2px; }
.create-row { margin-bottom: var(--space-4); }
.refreshing-note {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: var(--space-3);
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-4);
  flex-wrap: wrap;
}
.pagination-info { font-size: 13px; color: var(--text-muted); }
.pagination-btns { display: flex; align-items: center; gap: 6px; }
.page-num {
  min-width: 34px; height: 34px; padding: 0 6px;
  border: 1px solid var(--border-strong); border-radius: var(--radius-md);
  background: var(--surface); color: var(--text-secondary); font-size: 13px; font-weight: 500; cursor: pointer;
}
.page-num:hover { background: var(--surface-alt); color: var(--text-white); }
.page-num.active { background: var(--primary); color: var(--text-white); border-color: var(--primary); }

.create-form { display: flex; flex-direction: column; gap: var(--space-4); }
.c-field { display: flex; flex-direction: column; gap: 5px; }
.c-grid { display: grid; grid-template-columns: 1fr; gap: var(--space-4); }
@media (min-width: 480px) { .c-grid { grid-template-columns: 1fr 1fr; } }
.c-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.c-input {
  padding: 10px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
}
.c-input::placeholder { color: var(--text-muted); }
.c-input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.c-textarea { resize: vertical; min-height: 64px; }
.create-error { color: var(--danger); font-size: 13px; }
</style>