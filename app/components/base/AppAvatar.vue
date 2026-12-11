<script setup lang="ts">
withDefaults(defineProps<{
  name: string
  color?: string
  size?: 'xs' | 'sm' | 'md'
}>(), { size: 'md', color: '#302b69' })
</script>

<template>
  <span
    class="avatar"
    :class="`avatar-${size}`"
    :style="{ backgroundColor: color }"
    :aria-label="name"
    role="img"
    :title="name"
  >
    {{ name }}
  </span>
</template>

<style scoped>
.avatar {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: var(--text-white);
  font-weight: 600;
  user-select: none;
}
.avatar-xs {
  width: 22px;
  height: 22px;
  font-size: 9px;
}
.avatar-sm {
  width: 28px;
  height: 28px;
  font-size: 11px;
}
.avatar-md {
  width: 36px;
  height: 36px;
  font-size: 12px;
}
</style>