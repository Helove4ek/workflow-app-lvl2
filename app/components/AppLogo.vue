<script setup lang="ts">
defineProps<{ size?: 'sm' | 'md' }>()
</script>

<template>
  <NuxtLink to="/" class="logo" :class="`logo-${size ?? 'md'}`" aria-label="Перейти на главную">
    <span class="logo-text">WorkFlow</span>
  </NuxtLink>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  color: var(--text-primary);
  font-weight: 600;
  letter-spacing: 0.01em;
  border-radius: var(--radius-sm);
}
.logo-md { font-size: 20px; }
.logo-sm { font-size: 18px; }
.logo:hover { color: var(--text-white); }
.logo-text { white-space: nowrap; }
</style>