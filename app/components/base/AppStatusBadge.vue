<script setup lang="ts">
import { statusLabels, type RequestStatus } from '~/utils/types'

defineProps<{ value: RequestStatus }>()
</script>

<template>
  <span class="status-badge" :class="`status-${value}`">
    <span class="dot" aria-hidden="true"></span>
    {{ statusLabels[value] }}
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  background: var(--badge);
  color: var(--text-secondary);
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.status-new { background: var(--badge); color: var(--prio-normal); }
.status-new .dot { background: var(--prio-normal); }

.status-assigned { background: var(--badge-alt); color: var(--accent-blue); }
.status-assigned .dot { background: var(--accent-blue); }

.status-waiting { background: var(--badge-alt); color: var(--prio-high); }
.status-waiting .dot { background: var(--prio-high); }

.status-in_progress { background: var(--badge-alt); color: var(--prio-critical); }
.status-in_progress .dot { background: var(--prio-critical); }

.status-solved { background: var(--badge-alt); color: var(--accent-blue); }
.status-solved .dot { background: var(--accent-blue); }

.status-closed { background: var(--badge); color: var(--text-muted); }
.status-closed .dot { background: var(--text-muted); }
</style>