<script setup lang="ts">
import type { TicketRequest } from '~/utils/types'

defineProps<{ timeline: TicketRequest['timeline'] }>()
</script>

<template>
  <ol class="history">
    <li v-for="e in timeline" :key="e.id" class="history-item">
      <span class="history-time">{{ e.time }}</span>
      <span class="history-text">{{ e.text }}</span>
    </li>
  </ol>
</template>

<style scoped>
.history {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.history-item {
  display: flex;
  gap: var(--space-3);
  font-size: 12px;
}
.history-time {
  color: var(--text-muted);
  white-space: nowrap;
  min-width: 40px;
}
.history-text {
  color: var(--text-secondary);
}
</style>