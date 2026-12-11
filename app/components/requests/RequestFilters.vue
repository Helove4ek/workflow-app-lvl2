<script setup lang="ts">
import type { RequestFilters } from '~/utils/filters'
import { statusOptionList, priorityOptionList, sortOptionList } from '~/utils/filters'

defineProps<{
  customerOptions: { value: string; label: string }[]
  assigneeOptions: { value: string; label: string }[]
  disabled?: boolean
}>()

const filters = defineModel<RequestFilters>({ required: true })
</script>

<template>
  <div class="filters" role="search" aria-label="Фильтры заявок">
    <div class="field">
      <label class="label" for="search-all">Поиск</label>
      <input
        id="search-all"
        v-model="filters.search"
        type="search"
        class="input"
        placeholder="Номер или название заявки"
        :disabled="disabled"
      />
    </div>
    <div class="field">
      <AppFilterSelect id="f-status" v-model="filters.status" label="Статус" :options="statusOptionList" placeholder="Все статусы" :disabled="disabled" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-priority" v-model="filters.priority" label="Приоритет" :options="priorityOptionList" placeholder="Все приоритеты" :disabled="disabled" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-customer" v-model="filters.client" label="Клиент" :options="customerOptions" placeholder="Все клиенты" :disabled="disabled" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-assignee" v-model="filters.assignment" label="Назначение" :options="assigneeOptions" placeholder="Все заявки" :disabled="disabled" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-sort" v-model="filters.sort" label="Сортировка" :options="sortOptionList" placeholder="Сначала новые" :disabled="disabled" />
    </div>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  align-items: end;
  margin-bottom: var(--space-4);
}
.field { min-width: 0; }
.label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 5px;
}
.input {
  width: 100%;
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
  transition: border-color 0.15s ease;
}
.input::placeholder { color: var(--text-muted); }
.input:hover:not(:disabled) { border-color: var(--border-hover); }
.input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.input:disabled { opacity: 0.6; cursor: not-allowed; }

@media (min-width: 640px) {
  .filters { grid-template-columns: 2fr 1fr 1fr; }
}
@media (min-width: 1100px) {
  .filters { grid-template-columns: 1.8fr 1fr 1fr 1fr 1fr 1.2fr; }
}
</style>