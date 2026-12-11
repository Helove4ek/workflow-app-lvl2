<script setup lang="ts">
import type { TicketRequest } from '~/utils/types'
import { clientLabels } from '~/utils/types'

defineProps<{ requests: TicketRequest[] }>()
defineEmits<{ (e: 'open', id: string): void }>()
</script>

<template>
  <div class="request-table-wrap">
    <table class="request-table">
      <thead>
        <tr>
          <th class="col-num">Номер</th>
          <th class="col-title">Заявка</th>
          <th class="col-client">Клиент</th>
          <th class="col-assignee">Исполнитель</th>
          <th class="col-status">Статус</th>
          <th class="col-priority">Приоритет</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in requests" :key="r.id" class="row" @click="$emit('open', r.id)" :tabindex="0"
          @keydown.enter="$emit('open', r.id)" role="link" :aria-label="`Открыть заявку ${r.title}`">
          <td class="col-num">{{ r.number }}</td>
          <td class="col-title cell-title">{{ r.title }}</td>
          <td class="col-client">{{ r.client }}</td>
          <td class="col-assignee" :class="{ 'assignee-none': r.assignee === 'none' }">{{ r.assigneeName }}</td>
          <td class="col-status"><AppStatusBadge :value="r.status" /></td>
          <td class="col-priority"><AppPriorityBadge :value="r.priority" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.request-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}
.request-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
}
thead th {
  text-align: left;
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--header, #2f2a6a);
  white-space: nowrap;
}
tbody tr {
  border-top: 1px solid var(--border);
  cursor: pointer;
  transition: background 0.12s ease;
}
tbody tr:hover { background: rgba(255,255,255,0.04); }
tbody tr:focus-visible {
  outline: 2px solid var(--accent-purple);
  outline-offset: -2px;
}
td {
  padding: 13px 16px;
  font-size: 13px;
  color: var(--text-primary);
  vertical-align: middle;
}
td.col-num, td.col-status, td.col-priority { white-space: nowrap; }
.col-title { text-align: left; }
.cell-title {
  font-weight: 500;
}
.col-num { color: var(--text-secondary); font-size: 12px; }
.assignee-none { color: var(--text-muted); }
@media (max-width: 768px) {
  thead th, td { padding: 11px 12px; }
}
</style>