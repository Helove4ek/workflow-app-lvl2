<script setup lang="ts">
// Скелетон-строки таблицы: показываются, пока грузятся данные с API.
withDefaults(defineProps<{ rows?: number }>(), { rows: 6 })
</script>

<template>
  <div class="skeleton-list" aria-hidden="true">
    <div v-for="i in rows" :key="i" class="skeleton-row">
      <span class="sk sk-num"></span>
      <span class="sk sk-title"></span>
      <span class="sk sk-client"></span>
      <span class="sk sk-assignee"></span>
      <span class="sk sk-badge"></span>
    </div>
  </div>
</template>

<style scoped>
.skeleton-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface);
}
.skeleton-row {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
}
.skeleton-row:last-child { border-bottom: none; }
.sk {
  display: block;
  height: 12px;
  border-radius: 3px;
  background: linear-gradient(90deg, var(--surface-alt) 25%, rgba(255,255,255,0.06) 50%, var(--surface-alt) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.3s infinite;
}
.sk-num { width: 44px; }
.sk-title { width: 34%; }
.sk-client { width: 18%; }
.sk-assignee { width: 14%; }
.sk-badge { width: 80px; border-radius: 999px; }
@keyframes shimmer {
  to { background-position: -200% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .sk { animation: none; }
}
</style>