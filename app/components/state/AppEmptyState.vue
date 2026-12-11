<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
  icon?: string
}>(), {
  title: 'Ничего не найдено',
  description: 'Попробуйте изменить параметры фильтрации или поиска.',
  icon: '🔍'
})
</script>

<template>
  <div class="empty" role="status">
    <div class="empty-icon" aria-hidden="true">{{ icon }}</div>
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-desc">{{ description }}</p>
    <div class="empty-actions">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--space-7) var(--space-4);
  color: var(--text-secondary);
}
.empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  margin-bottom: var(--space-4);
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  font-size: 26px;
}
.empty-title {
  font-size: 17px;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}
.empty-desc {
  font-size: 14px;
  max-width: 380px;
  line-height: 1.5;
}
.empty-actions {
  margin-top: var(--space-5);
}
</style>