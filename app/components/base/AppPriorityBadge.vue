<script setup lang="ts">
import { priorityLabels, type RequestPriority } from '~/utils/types'

defineProps<{ value: RequestPriority }>()
</script>

<template>
  <span class="prio-badge" :class="`prio-${value}`">
    <span class="prio-icon" aria-hidden="true">
      <!-- Высокий: двойной шеврон вверх -->
      <svg v-if="value === 'high'" width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path d="M8 3 3 8l1.4 1.4L8 5.8l3.6 3.6L13 8 8 3Z" fill="currentColor"/>
        <path d="M8 7 3 12l1.4 1.4L8 9.8l3.6 3.6L13 12 8 7Z" fill="currentColor" fill-opacity="0.45"/>
      </svg>
      <!-- Критический: треугольник с восклицательным знаком -->
      <svg v-else-if="value === 'critical'" width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path d="M8 1.5 15 14H1L8 1.5Z" fill="currentColor"/>
        <path d="M8.6 6h-1.2v4h1.2V6ZM8 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z" fill="#171436"/>
      </svg>
      <!-- Обычный: две горизонтальные черты -->
      <svg v-else-if="value === 'normal'" width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path d="M3 5h10v2H3V5Zm0 4h10v2H3V9Z" fill="currentColor"/>
      </svg>
      <!-- Низкий: одиночный шеврон вниз -->
      <svg v-else width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path d="m8 13 5-5-1.4-1.4L8 10.2 4.4 6.6 3 8l5 5Z" fill="currentColor"/>
      </svg>
    </span>
    {{ priorityLabels[value] }}
  </span>
</template>

<style scoped>
.prio-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  white-space: nowrap;
}
.prio-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
}
.prio-low { color: var(--text-secondary); }
.prio-low .prio-icon { color: var(--text-muted); }

.prio-normal { color: var(--text-secondary); }
.prio-normal .prio-icon { color: var(--prio-normal); }

.prio-high { color: var(--text-primary); }
.prio-high .prio-icon { color: var(--prio-high); }

.prio-critical { color: var(--text-primary); }
.prio-critical .prio-icon { color: var(--prio-critical); }
</style>