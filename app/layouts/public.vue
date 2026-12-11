<script setup lang="ts">
const { nav: $nav } = useNav()
import { useAuth } from '~/composables/useAuth'

const { isAuthenticated } = useAuth()
</script>

<template>
  <div class="public-layout">
    <header class="pub-header">
      <div class="header-inner container">
        <AppLogo size="sm" />
        <nav class="pub-nav" aria-label="Основная навигация">
          <a href="/" class="pub-link">Главная</a>
          <a href="#" class="pub-link">Статьи</a>
          <a href="#" class="pub-link">Помощь</a>
          <a href="#" class="pub-link">FAQ</a>
        </nav>
        <AppButton v-if="isAuthenticated" variant="secondary" size="sm" @click="$nav('/dashboard')">
          Перейти в приложение
        </AppButton>
        <AppButton v-else variant="secondary" size="sm" @click="$nav('/login')">Войти</AppButton>
      </div>
    </header>
    <main class="pub-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.public-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
}
.pub-header {
  display: flex;
  align-items: center;
  height: 72px;
  border-bottom: 1px solid var(--border);
}
.header-inner {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  width: 100%;
}
.pub-nav {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-left: auto;
}
.pub-link {
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 400;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
}
.pub-link:hover { color: var(--text-white); background: rgba(255,255,255,0.06); }
.pub-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>