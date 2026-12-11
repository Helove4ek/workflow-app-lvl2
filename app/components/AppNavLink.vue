<script setup lang="ts">
const props = defineProps<{
  to: string
  label: string
}>()

const route = useRoute()
const isActive = computed(() => route.path === props.to)

const emit = defineEmits<{ (e: 'navigate'): void }>()
</script>

<template>
  <NuxtLink :to="to" class="nav-link" :class="{ active: isActive }" @click="emit('navigate')">
    {{ label }}
  </NuxtLink>
</template>

<style scoped>
.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.15s ease, color 0.15s ease;
}
.nav-link:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-white);
}
.nav-link.active {
  color: var(--text-white);
  background: rgba(255, 255, 255, 0.08);
}
</style>